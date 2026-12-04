/* ─────────────────────────────────────────────
   VOUCHER TICKET
   Indonesia only (Lynk checkout). English / Gumroad visitors don't see it.
   Shows the code below as a ticket for 30 minutes, counted from the first
   time this browser opened the site. After that the ticket disappears
   (on every page, also after reloading).

   Make sure the code exists as a discount code in Lynk, otherwise
   buyers can't use it at checkout.
───────────────────────────────────────────── */
(() => {
  const CODE = 'PRST5';
  const MINUTES = 30;
  const KEY = 'hd-voucher-start';

  let start = 0;
  try { start = Number(localStorage.getItem(KEY)) || 0; } catch (e) {}
  if (!start) {
    start = Date.now();
    try { localStorage.setItem(KEY, String(start)); } catch (e) {}
  }
  const ends = start + MINUTES * 60 * 1000;
  const left = () => Math.max(0, ends - Date.now());

  const css = `
  .ticket { position: relative; display: flex; align-items: stretch; margin: 18px 0 4px; border-radius: 16px;
    background: #0d0d0d; color: #fff; overflow: hidden; transition: opacity .5s, transform .5s, max-height .6s, margin .6s; max-height: 200px; }
  .ticket::before, .ticket::after { content: ''; position: absolute; left: calc(100% - 128px); width: 18px; height: 18px;
    border-radius: 50%; background: var(--ticket-hole, #f3f4f3); transform: translateX(-50%); }
  .ticket::before { top: -9px; } .ticket::after { bottom: -9px; }
  .ticket-main { flex: 1; min-width: 0; padding: 14px 18px; }
  .ticket-lbl { font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #9a9a94; }
  .ticket-code { font-size: 26px; font-weight: 800; letter-spacing: .06em; color: #CCFF00; line-height: 1.15; margin-top: 2px; }
  .ticket-note { font-size: 12px; color: #b8b8b2; margin-top: 4px; letter-spacing: -.01em; }
  .ticket-side { width: 128px; flex-shrink: 0; border-left: 2px dashed rgba(255,255,255,.22); display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 8px; padding: 12px 10px; text-align: center; }
  .ticket-btn { border: 0; border-radius: 999px; background: #CCFF00; color: #0d0d0d; font: inherit; font-size: 14px; font-weight: 700;
    padding: 9px 16px; cursor: pointer; transition: transform .2s, background .2s; white-space: nowrap; }
  .ticket-btn:hover { transform: scale(1.05); }
  .ticket-btn.done { background: #fff; }
  .ticket-time { font-size: 11px; color: #9a9a94; line-height: 1.3; }
  .ticket-time b { display: block; font-size: 16px; color: #fff; font-variant-numeric: tabular-nums; letter-spacing: .02em; }
  .ticket.gone { opacity: 0; transform: scale(.96); max-height: 0; margin: 0; }
  @media (max-width: 760px) {
    .ticket::before, .ticket::after { left: calc(100% - 112px); }
    .ticket-side { width: 112px; }
    .ticket-code { font-size: 22px; }
  }`;

  const pad = n => String(n).padStart(2, '0');
  const clock = ms => { const s = Math.ceil(ms / 1000); return pad(Math.floor(s / 60)) + ':' + pad(s % 60); };

  const copy = async text => {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.append(ta); ta.select();
      const ok = document.execCommand('copy'); ta.remove(); return ok;
    } catch (e) { return false; }
  };

  window.Voucher = {
    code: CODE,
    active: () => left() > 0 && !!window.I18N && I18N.lang === 'id',
    /* Fill every <div data-voucher> on the page with a ticket (or nothing once expired). */
    mount(root = document) {
      const slots = root.querySelectorAll('[data-voucher]');
      if (!slots.length || !this.active()) { slots.forEach(s => s.remove()); return; }
      if (!document.getElementById('voucher-css')) {
        const st = document.createElement('style'); st.id = 'voucher-css'; st.textContent = css; document.head.append(st);
      }
      const ID = window.I18N && I18N.lang === 'id';
      const store = window.I18N ? I18N.store() : 'Gumroad';
      const T = {
        lbl: ID ? 'Kode voucher' : 'Voucher code',
        note: ID ? `Pakai saat checkout di ${store}` : `Use it at checkout on ${store}`,
        claim: ID ? 'Klaim' : 'Claim',
        done: ID ? 'Tersalin ✓' : 'Copied ✓',
        fail: ID ? 'Salin manual' : 'Copy manually',
        time: ID ? 'Hilang dalam' : 'Disappears in',
      };
      slots.forEach(slot => {
        slot.innerHTML = `
          <div class="ticket" role="group" aria-label="${T.lbl} ${CODE}">
            <div class="ticket-main">
              <div class="ticket-lbl">${T.lbl}</div>
              <div class="ticket-code">${CODE}</div>
              <div class="ticket-note">${T.note}</div>
            </div>
            <div class="ticket-side">
              <button type="button" class="ticket-btn">${T.claim}</button>
              <div class="ticket-time">${T.time}<b>${clock(left())}</b></div>
            </div>
          </div>`;
        const btn = slot.querySelector('.ticket-btn');
        btn.addEventListener('click', async e => {
          e.preventDefault(); e.stopPropagation();
          const ok = await copy(CODE);
          btn.textContent = ok ? T.done : T.fail;
          btn.classList.toggle('done', ok);
        });
      });
      const timers = [...root.querySelectorAll('.ticket-time b')];
      const tick = setInterval(() => {
        const ms = left();
        timers.forEach(b => { b.textContent = clock(ms); });
        if (ms <= 0) {
          clearInterval(tick);
          root.querySelectorAll('.ticket').forEach(t => t.classList.add('gone'));
          setTimeout(() => root.querySelectorAll('[data-voucher]').forEach(s => s.remove()), 700);
        }
      }, 1000);
    },
  };
})();
