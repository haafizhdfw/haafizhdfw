/* ─────────────────────────────────────────────
   TRACKING for the dashboard (dashboard.html)
   Counts page views and clicks, split by language (ID / EN):
   • Buy clicks (to Lynk / Gumroad) and Detail clicks, per pack
   • WhatsApp / Email clicks, voucher claims
   Nothing personal is sent. The numbers are shown in the separate
   dashboard project, which reads the same database.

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
  let src = null, first = 0;
  try { src = sessionStorage.getItem('hd-src'); } catch (e) {}
  if (!src) {
    first = 1;
    const utm = (new URLSearchParams(location.search).get('utm_source') || '').toLowerCase().trim();
    let host = '';
    try { host = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : ''; } catch (e) {}
    const own = h => h.replace(/^www\./, '') === location.hostname.replace(/^www\./, '');
    const hit = SOURCES.find(([, re, names]) => (utm && names.includes(utm)) || (!utm && host && re.test(host)));
    src = hit ? hit[0] : (utm || (host && !own(host))) ? 'other' : 'direct';
    try { sessionStorage.setItem('hd-src', src); } catch (e) {}
  }

  // one view per page load; "u" marks the first visit of the day on this device,
  // "f" the first page of a visit (counted once per source)
  (window.I18N ? I18N.ready : Promise.resolve()).then(() => {
    let u = 0;
    try { if (localStorage.getItem('hd-seen') !== day) { localStorage.setItem('hd-seen', day); u = 1; } } catch (e) {}
    send({ e: 'view', l: lang(), p: page, u, s: src, f: first });
  });

  const click = (pack, k) => send({ e: 'click', l: lang(), p: page, pack, k, s: src });
  const packByUrl = href => (window.PRODUCTS || []).find(p => Object.values(p.offers).some(o => o.url === href));

  document.addEventListener('click', e => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    const ticket = t.closest('.ticket-btn');
    if (ticket) {
      // Claim copies the code and goes to Lynk, so it also counts as a buy click for that pack
      click('voucher', 'claim');
      if (ticket.dataset.pack) click(ticket.dataset.pack, 'buy');
      return;
    }
    const a = t.closest('a[href]');
    if (a) {
      const h = a.getAttribute('href') || '';
      const p = packByUrl(h);
      if (p) return click(p.slug, 'buy');
      const m = h.match(/^(?:\.\/|\/)?(darkness|superia)\.html/);
      if (m && m[1] !== page) return click(m[1], 'detail');
      if (/wa\.me|whatsapp/i.test(h)) return click('contact', 'wa');
      if (/^mailto:/i.test(h)) return click('contact', 'email');
      return;
    }
    // clicking the card itself (not a button) opens the pack page
    const card = t.closest('.product[data-slug]');
    if (card && !t.closest('button, .ticket')) click(card.dataset.slug, 'detail');
  }, true);
})();
