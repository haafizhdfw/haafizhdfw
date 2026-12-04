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

  // one view per page load; "u" marks the first visit of the day on this device
  (window.I18N ? I18N.ready : Promise.resolve()).then(() => {
    let u = 0;
    try { if (localStorage.getItem('hd-seen') !== day) { localStorage.setItem('hd-seen', day); u = 1; } } catch (e) {}
    send({ e: 'view', l: lang(), p: page, u });
  });

  const click = (pack, k) => send({ e: 'click', l: lang(), p: page, pack, k });
  const packByUrl = href => (window.PRODUCTS || []).find(p => Object.values(p.offers).some(o => o.url === href));

  document.addEventListener('click', e => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    if (t.closest('.ticket-btn')) return click('voucher', 'claim');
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
