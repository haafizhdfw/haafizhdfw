// Vercel serverless function: counts views and clicks for the dashboard.
// The website sends a tiny message here (see track.js). Counts are stored per day
// in an Upstash Redis database (Vercel → Storage / Marketplace → Upstash for Redis).
// No personal data is stored: only the page, language (id/en), what was clicked,
// the country code and the time.
const PAGES = ['home', 'darkness', 'superia'];
const LANGS = ['id', 'en'];
const KINDS = {
  darkness: ['buy', 'detail'],
  superia: ['buy', 'detail'],
  contact: ['wa', 'email'],
  voucher: ['claim'],
};
// where a visit came from (see track.js)
const SOURCES = ['threads', 'instagram', 'tiktok', 'facebook', 'x', 'whatsapp', 'google', 'lynk', 'other', 'direct'];
const BOT =/bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|pingdom|monitor|curl|wget|python|axios/i;
const KEEP_DAYS = 400;

// Find the Upstash connection. Vercel names the variables KV_REST_API_URL / _TOKEN,
// or <PREFIX>_KV_REST_API_URL when a custom prefix was chosen while connecting.
const dbEnv = () => {
  const env = process.env;
  const pairs = [['KV_REST_API_URL', 'KV_REST_API_TOKEN'], ['UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN']];
  Object.keys(env).forEach(k => {
    const m = k.match(/^(.*)(KV_REST_API_URL|REDIS_REST_URL)$/);
    if (m) pairs.push([k, m[1] + m[2].replace('_URL', '_TOKEN')]);
  });
  for (const [u, t] of pairs) if (env[u] && env[t]) return { url: env[u], token: env[t], name: u };
  return null;
};

const redis = async commands => {
  const db = dbEnv();
  if (!db) return { error: 'no-db' };
  const r = await fetch(db.url.replace(/\/$/, '') + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + db.token, 'Content-Type': 'application/json' },
    body: JSON.stringify(commands),
  });
  return r.ok ? r.json() : { error: 'db-' + r.status };
};

// Day in Indonesian time (WIB, UTC+7)
const today = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);

const readBody = req => new Promise(resolve => {
  let s = '';
  req.on('data', c => { s += c; if (s.length > 2000) req.destroy(); });
  req.on('end', () => resolve(s));
  req.on('error', () => resolve(''));
});

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const done = () => { res.statusCode = 204; res.end(); };

  // Health check: open https://<website>/api/track in a browser.
  // Shows whether this project can reach the database (names only, never values).
  if (req.method === 'GET') {
    const db = dbEnv();
    let write = null;
    if (db) { const r = await redis([['PING']]).catch(e => ({ error: String(e.message || e) })); write = r && !r.error && r[0] && r[0].result === 'PONG' ? 'ok' : (r && r.error) || 'failed'; }
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({
      tracking: db && write === 'ok' ? 'OK, views & klik tercatat' : 'TIDAK tercatat',
      database: db ? `ditemukan (${db.name})` : 'tidak ditemukan: sambungkan Upstash ke project website ini lalu Redeploy',
      koneksi: write,
      variabel_upstash: Object.keys(process.env).filter(k => /KV_|REDIS|UPSTASH/i.test(k)).sort(),
    }, null, 2));
  }
  if (req.method !== 'POST') return done();
  if (BOT.test(req.headers['user-agent'] || '')) return done();

  let b = null;
  try { b = req.body; } catch (e) {}
  if (b == null || b === '') b = await readBody(req);
  if (Buffer.isBuffer(b)) b = b.toString();
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
  if (!b || typeof b !== 'object') return done();

  const l = LANGS.includes(b.l) ? b.l : null;
  if (!l) return done();
  const day = 'hd:day:' + today();
  const cmds = [];
  const ev = { t: Date.now(), e: b.e, l };
  const cc = String(req.headers['x-vercel-ip-country'] || '').toUpperCase();
  if (/^[A-Z]{2}$/.test(cc)) ev.cc = cc;

  const src = SOURCES.includes(b.s) ? b.s : null;
  if (src) ev.s = src;

  if (b.e === 'view' && PAGES.includes(b.p)) {
    cmds.push(['HINCRBY', day, `v:${l}:${b.p}`, 1]);
    if (b.u) cmds.push(['HINCRBY', day, `u:${l}`, 1]);
    // r:{lang}:{source} = visits per source (first page of a visit only)
    if (src && b.f) cmds.push(['HINCRBY', day, `r:${l}:${src}`, 1]);
    ev.p = b.p;
  } else if (b.e === 'click' && KINDS[b.pack] && KINDS[b.pack].includes(b.k)) {
    cmds.push(['HINCRBY', day, `c:${l}:${b.pack}:${b.k}`, 1]);
    // rb:{lang}:{source} = buy clicks per source
    if (src && b.k === 'buy') cmds.push(['HINCRBY', day, `rb:${l}:${src}`, 1]);
    ev.pack = b.pack; ev.k = b.k;
    if (PAGES.includes(b.p)) ev.p = b.p;
  } else return done();

  cmds.push(['EXPIRE', day, KEEP_DAYS * 86400]);
  cmds.push(['LPUSH', 'hd:recent', JSON.stringify(ev)]);
  cmds.push(['LTRIM', 'hd:recent', 0, 59]);
  try { await redis(cmds); } catch (e) {}
  done();
};
