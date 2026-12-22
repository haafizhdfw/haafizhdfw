/* ─────────────────────────────────────────────
   TRACKING for the dashboard (dashboard.html)
   Counts page views and clicks, split by language (ID / EN):
   • Buy clicks (to Lynk / Polar) and Detail clicks, per pack
   • WhatsApp / Email clicks, voucher claims
   Nothing personal is sent. The numbers are shown in the separate
   dashboard project, which reads the same database.
   • A random visitor id (localStorage hd-vid) lets the dashboard count unique
     visitors over many days; it is only used for that count.
   • A buy click counts once per pack per visit (tab), so claiming the voucher
     and then pressing Buy is one buy click, not two.
   • Checkout links get utm_medium=<where the visit came from> and the visit's
     utm_campaign, so Lynk / Polar sales show their source in the dashboard.

   Skip your own visits: open the site once on each of your devices with
   ?notrack=1 (e.g. https://haafizhdfw.my.id/?notrack=1). ?notrack=0 undoes it.
───────────────────────────────────────────── */
(() => {
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.protocol === 'file:';

  // ?notrack=1 / ?notrack=0 → remember on this device, then clean the URL
  const q = new URLSearchParams(location.search).get('notrack');
  if (q === '1' || q === '0') {
    try { localStorage.setItem('hd-no-track', q); } catch (e) {}
    try {
      const u = new URL(location.href); u.searchParams.delete('notrack');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}
    const toast = () => {
      const t = document.createElement('div');
      t.textContent = q === '1' ? '✓ Perangkat ini tidak dihitung di dashboard' : '✓ Perangkat ini dihitung lagi di dashboard';
      t.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;background:#0d0d0d;color:#fff;' +
        'font:600 14px Inter,system-ui,sans-serif;padding:12px 18px;border-radius:99px;box-shadow:0 10px 30px rgba(0,0,0,.3);transition:opacity .4s;white-space:nowrap';
      document.body.append(t);
      setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 500); }, 3500);
    };
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', toast) : toast();
  }

  let off = false;
  try { off = localStorage.getItem('hd-no-track') === '1'; } catch (e) {}

  const send = data => {
    if (local || off) return;
    const body = JSON.stringify(data);
    try {
      if (navigator.sendBeacon && navigator.sendBeacon('/api/track', new Blob([body], { type: 'application/json' }))) return;
    } catch (e) {}
    try { fetch('/api/track', { method: 'POST', body, headers: { 'Content-Type': 'application/json' }, keepalive: true }).catch(() => {}); } catch (e) {}
  };

  const lang = () => (window.I18N && I18N.lang === 'id' ? 'id' : 'en');
  const page = document.body.dataset.product || 'home';
  const day = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);

  // Where this visit came from (Threads, Instagram, …), worked out on the first page of the visit.
  // Links with ?utm_source=threads (or ig, tiktok, wa …) are the most reliable, because
  // apps often hide where a visitor came from.
  const SOURCES = [
    ['threads', /(^|\.)threads\.(net|com)$/, ['threads', 'th']],
    ['instagram', /(^|\.)instagram\.com$/, ['instagram', 'ig']],
    ['tiktok', /(^|\.)tiktok\.com$/, ['tiktok', 'tt']],
    ['facebook', /(^|\.)(facebook\.com|fb\.com|fb\.me)$/, ['facebook', 'fb']],
    ['x', /(^|\.)(x\.com|twitter\.com|t\.co)$/, ['x', 'twitter']],
    ['whatsapp', /(^|\.)(whatsapp\.com|wa\.me)$/, ['whatsapp', 'wa']],
    ['google', /(^|\.)google\./, ['google']],
    ['lynk', /(^|\.)lynk\.id$/, ['lynk']],
  ];
  let src = null, first = 0, camp = '';
  try { src = sessionStorage.getItem('hd-src'); camp = sessionStorage.getItem('hd-camp') || ''; } catch (e) {}
  if (!src) {
    first = 1;
    const params = new URLSearchParams(location.search);
    const utm = (params.get('utm_source') || '').toLowerCase().trim();
    camp = (params.get('utm_campaign') || '').trim().slice(0, 40);
    try { sessionStorage.setItem('hd-camp', camp); } catch (e) {}
    let host = '';
    try { host = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : ''; } catch (e) {}
    const own = h => h.replace(/^www\./, '') === location.hostname.replace(/^www\./, '');
    const hit = SOURCES.find(([, re, names]) => (utm && names.includes(utm)) || (!utm && host && re.test(host)));
    src = hit ? hit[0] : (utm || (host && !own(host))) ? 'other' : 'direct';
    try { sessionStorage.setItem('hd-src', src); } catch (e) {}
  }

  // random id of this browser, only for counting unique visitors over many days
  let vid = '';
  try {
    vid = localStorage.getItem('hd-vid') || '';
    if (!/^[a-f0-9-]{8,40}$/.test(vid)) {
      vid = crypto.randomUUID ? crypto.randomUUID() : Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      localStorage.setItem('hd-vid', vid);
    }
  } catch (e) { vid = ''; }

  // one view per page load; "u" marks the first visit of the day on this device,
  // "f" the first page of a visit (counted once per source)
  (window.I18N ? I18N.ready : Promise.resolve()).then(() => {
    let u = 0;
    try { if (localStorage.getItem('hd-seen') !== day) { localStorage.setItem('hd-seen', day); u = 1; } } catch (e) {}
    send({ e: 'view', l: lang(), p: page, u, s: src, f: first, v: vid || undefined });
  });

  const click = (pack, k) => send({ e: 'click', l: lang(), p: page, pack, k, s: src });
  // a buy click counts once per pack per visit (tab)
  const buyOnce = pack => {
    const k = 'hd-buy-' + pack;
    try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); } catch (e) {}
    click(pack, 'buy');
  };
  // checkout link + where this visit came from (utm_medium) and its campaign (utm_campaign);
  // utm_source=website and utm_content=<pack> stay as they are (the dashboard relies on them)
  const checkout = url => {
    try {
      const u = new URL(url, location.href);
      if (u.searchParams.get('utm_source') !== 'website') return url;
      if (!u.searchParams.get('utm_medium')) u.searchParams.set('utm_medium', src || 'direct');
      if (camp && !u.searchParams.get('utm_campaign')) u.searchParams.set('utm_campaign', camp);
      return u.toString();
    } catch (e) { return url; }
  };
  window.HDcheckout = checkout;
  // the link's original href (before checkout() added the source) identifies the pack
  const packByUrl = href => (window.ALL_PACKS || window.PRODUCTS || []).find(p => Object.values(p.offers).some(o => o.url === href));

  document.addEventListener('click', e => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    const ticket = t.closest('.ticket-btn');
    if (ticket) {
      // Claim copies the code and goes to Lynk, so it also counts as a buy click for that pack
      click('voucher', 'claim');
      if (ticket.dataset.pack) buyOnce(ticket.dataset.pack);
      return;
    }
    const a = t.closest('a[href]');
    if (a) {
      const h = a.dataset.hdHref || a.getAttribute('href') || '';
      const p = packByUrl(h);
      if (p) {
        // runs before the browser follows the link, so the new href is the one that opens
        if (!a.dataset.hdHref) { a.dataset.hdHref = h; a.setAttribute('href', checkout(h)); }
        return buyOnce(p.slug);
      }
      const m = h.match(/^(?:\.\/|\/)?(darkness|superia|sunny-retro|crema)\.html/);
      if (m && m[1] !== page) return click(m[1], 'detail');
      if (/wa\.me|whatsapp/i.test(h)) return click('contact', 'wa');
      if (/^mailto:/i.test(h)) return click('contact', 'email');
      return;
    }
    // clicking the card itself (not a button) opens the pack page
    const card = t.closest('.product[data-slug]:not(.bundle)');
    if (card && !t.closest('button, .ticket')) click(card.dataset.slug, 'detail');
  }, true);
})();
