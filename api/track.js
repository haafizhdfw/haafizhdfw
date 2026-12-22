// Vercel serverless function: counts views and clicks for the dashboard.
// The website sends a tiny message here (see track.js). Counts are stored per day
// in an Upstash Redis database (Vercel → Storage / Marketplace → Upstash for Redis).
// No personal data is stored: only the page, language (id/en), what was clicked,
// the country code, the time, and a random visitor id (made up in the browser) that only
// goes into a HyperLogLog counter for unique visitors (hd:hll:<day>:<lang>), never stored as is.
//
// Protection: events from other websites (Origin / Referer of another host) are ignored,
// and one IP can send at most 60 events per minute (hd:rl:<ip>:<minute>).
const PAGES = ['home', 'darkness', 'superia', 'sunny-retro', 'crema'];
const LANGS = ['id', 'en'];
const KINDS = {
  darkness: ['buy', 'detail'],
  superia: ['buy', 'detail'],
  'sunny-retro': ['buy', 'detail'],
  crema: ['buy', 'detail'],
  bundle: ['buy'],
  contact: ['wa', 'email'],
  voucher: ['claim'],
};
// where a visit came from (see track.js)
const SOURCES = ['threads', 'instagram', 'tiktok', 'facebook', 'x', 'whatsapp', 'google', 'lynk', 'other', 'direct'];
const BOT =/bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|pingdom|monitor|curl|wget|python|axios/i;
const KEEP_DAYS = 400;
const PER_MINUTE = 60;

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

// true when the request comes from a page of this website (or carries no Origin / Referer at all)
const host = h => String(h || '').toLowerCase().replace(/:\d+$/, '').replace(/^www\./, '');
const ownSite = req => {
  const from = req.headers.origin || req.headers.referer || '';
  if (!from) return true;
  try { return host(new URL(from).host) === host(req.headers['x-forwarded-host'] || req.headers.host); } catch (e) { return false; }
};
const ipOf = req => String(req.headers['x-real-ip'] || String(req.headers['x-forwarded-for'] || '').split(',')[0] || 'unknown').trim().slice(0, 64);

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
  // Only says whether the database is connected (no names, no database call).
  if (req.method === 'GET') {
    const db = dbEnv();
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({
      tracking: db ? 'OK, database tersambung' : 'TIDAK tercatat: sambungkan Upstash ke project website ini lalu Redeploy',
    }, null, 2));
  }
  if (req.method !== 'POST') return done();
  if (BOT.test(req.headers['user-agent'] || '')) return done();
  if (!ownSite(req)) return done();

  let b = null;
  try { b = req.body; } catch (e) {}
  if (b == null || b === '') b = await readBody(req);
  if (Buffer.isBuffer(b)) b = b.toString();
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
  if (!b || typeof b !== 'object') return done();

  const l = LANGS.includes(b.l) ? b.l : null;
  if (!l) return done();
  // at most PER_MINUTE events per IP per minute
  const rl = 'hd:rl:' + ipOf(req) + ':' + Math.floor(Date.now() / 60000);
  try {
    const o = await redis([['INCR', rl], ['EXPIRE', rl, 120]]);
    if (o && !o.error && Number(o[0] && o[0].result) > PER_MINUTE) return done();
  } catch (e) {}

  const date = today();
  const day = 'hd:day:' + date;
  const cmds = [];
  const ev = { t: Date.now(), e: b.e, l };
  const cc = String(req.headers['x-vercel-ip-country'] || '').toUpperCase();
  if (/^[A-Z]{2}$/.test(cc)) ev.cc = cc;

  const src = SOURCES.includes(b.s) ? b.s : null;
  if (src) ev.s = src;

  if (b.e === 'view' && PAGES.includes(b.p)) {
    cmds.push(['HINCRBY', day, `v:${l}:${b.p}`, 1]);
    if (b.u) cmds.push(['HINCRBY', day, `u:${l}`, 1]);
    // r:{lang}:{source} = visits per source, g:{country} = visits per country (first page of a visit only)
    if (src && b.f) cmds.push(['HINCRBY', day, `r:${l}:${src}`, 1]);
    if (ev.cc && b.f) cmds.push(['HINCRBY', day, `g:${ev.cc}`, 1]);
    // unique visitors over any number of days: random id from the browser → HyperLogLog
    if (typeof b.v === 'string' && /^[a-f0-9-]{8,40}$/.test(b.v)) {
      const hll = `hd:hll:${date}:${l}`;
      cmds.push(['PFADD', hll, b.v], ['EXPIRE', hll, KEEP_DAYS * 86400]);
    }
    ev.p = b.p;
  } else if (b.e === 'click' && KINDS[b.pack] && KINDS[b.pack].includes(b.k)) {
    cmds.push(['HINCRBY', day, `c:${l}:${b.pack}:${b.k}`, 1]);
    // rb:{lang}:{source} = buy clicks per source
    if (src && b.k === 'buy') cmds.push(['HINCRBY', day, `rb:${l}:${src}`, 1]);
    // gb:{country} = buy clicks per country
    if (ev.cc && b.k === 'buy') cmds.push(['HINCRBY', day, `gb:${ev.cc}`, 1]);
    ev.pack = b.pack; ev.k = b.k;
    if (PAGES.includes(b.p)) ev.p = b.p;
  } else return done();

  cmds.push(['EXPIRE', day, KEEP_DAYS * 86400]);
  cmds.push(['LPUSH', 'hd:recent', JSON.stringify(ev)]);
  cmds.push(['LTRIM', 'hd:recent', 0, 59]);
  try { await redis(cmds); } catch (e) {}
  done();
};
