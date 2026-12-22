/* ─────────────────────────────────────────────
   LANGUAGE + REGION
   Visitors in Indonesia  → Bahasa Indonesia, Rupiah prices, Lynk links
   Everyone else          → English, USD prices, Polar links

   How the region is picked (first match wins):
   1. The EN / ID switch in the menu (remembered on that device)
   2. Country from the visitor's IP (/api/geo, provided by Vercel)
   3. Device time zone / language (fallback, e.g. when testing locally)

   English text lives in the HTML. Indonesian text lives in DICT below,
   matched by the data-i18n="key" attribute on each element.
───────────────────────────────────────────── */
(() => {
  const html = document.documentElement;
  html.classList.add('i18n-wait');
  const KEY = 'hd-lang';

  const read = (k, s) => { try { return s.getItem(k); } catch (e) { return null; } };
  const write = (k, v, s) => { try { s.setItem(k, v); } catch (e) {} };

  const guess = () => {
    let tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (/^Asia\/(Jakarta|Pontianak|Makassar|Jayapura)$/.test(tz)) return 'id';
    const langs = navigator.languages || [navigator.language || ''];
    return langs.some(l => /^(id|in)\b/i.test(l)) ? 'id' : 'en';
  };

  const detect = async () => {
    const manual = read(KEY, localStorage);
    if (manual === 'id' || manual === 'en') return manual;
    const cached = read(KEY + '-auto', sessionStorage);
    if (cached === 'id' || cached === 'en') return cached;
    let lang = null;
    try {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 1500);
      const r = await fetch('/api/geo', { signal: ctl.signal, cache: 'no-store' });
      clearTimeout(timer);
      if (r.ok) {
        const d = await r.json();
        if (d && d.country) lang = String(d.country).toUpperCase() === 'ID' ? 'id' : 'en';
      }
    } catch (e) {}
    lang = lang || guess();
    write(KEY + '-auto', lang, sessionStorage);
    return lang;
  };

  const DICT = {
    id: {
      'nav.shop': 'Toko',
      'nav.how': 'Cara Pakai',
      'nav.contact': 'Kontak',
      'nav.get': 'Beli Preset',
      'nav.all': 'Semua Preset',
      'hero.buy': 'Beli Preset',
      'hero.tagline': 'Empat pack, satu klik: <em>Darkness</em>, <em>Superia</em>, <em>Sunny Retro</em>, dan <em>Crema</em>. Siap dipakai di Lightroom Mobile &amp; Desktop.',
      'hero.xmp': 'Preset .XMP untuk Lightroom Mobile, Classic &amp; Camera Raw.',
      'shop.num': '01. Toko',
      'shop.title': '4 pack, <em>41</em> preset.',
      'gallery.num': '02. Hasil Edit',
      'gallery.title': 'Gelap sampai creamy,<br><em>pilih mood-mu.</em>',
      'gallery.desc': 'Keempat pack di foto sehari-hari: jalanan, interior, kopi, perjalanan. <b>Klik</b> foto buat lihat lebih besar.',
      'how.num': '03. Cara Pakai',
      'how.title': 'Install dalam <br><em>semenit.</em>',
      'how.m1h': 'Download &amp; unzip',
      'how.m1p': 'Simpan file <code>.zip</code> pack ke HP, lalu extract sampai keluar file <code>.xmp</code>.',
      'how.m2h': 'Buka menu Presets',
      'how.m2p': 'Buka foto mana aja di Lightroom, tap <code>Presets</code>, lalu tap ikon <code>⋯</code> di pojok.',
      'how.m3h': 'Import Presets',
      'how.m3p': 'Pilih <code>Import Presets</code>, cari file <code>.xmp</code> atau <code>.zip</code>-nya, lalu import.',
      'how.m4h': 'Tap &amp; atur',
      'how.m4p': 'Preset muncul di grup pack-nya. Tap satu, lalu atur <code>Amount</code> sesuai foto kamu.',
      'how.d1h': 'Unzip pack',
      'how.d1p': 'Extract file <code>.zip</code> di laptop sampai keluar file <code>.xmp</code>.',
      'how.d2h': 'Masuk Develop',
      'how.d2p': 'Di Lightroom Classic, buka modul <code>Develop</code>. <code>Presets</code> ada di panel kiri.',
      'how.d3h': 'Klik + → Import',
      'how.d3p': 'Klik tanda <code>+</code> di samping Presets, pilih <code>Import Presets</code>, lalu pilih file-nya.',
      'how.d4h': 'Sync ke HP',
      'how.d4p': 'Pakai Lightroom (CC) dengan akun yang sama? Preset ikut ke-sync ke Lightroom Mobile.',
      'contact.num': '04. Beli Preset',
      'contact.sub': 'Pilih pack-nya, checkout di Lynk, dan file preset langsung bisa kamu download. Ada pertanyaan? Chat aja.',
      'contact.wa': 'Tanya via WhatsApp',
      'contact.note': 'Pembayaran dan download file preset diproses di Lynk.',
      'footer': '© 2026 Davian Harris — Preset Lightroom',
    },
  };

  const I18N = window.I18N = {
    lang: 'en',
    /* pick the right language from a { en, id } object (plain strings pass through) */
    t: v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[I18N.lang] ?? v.en) : v,
    /* the offer (price, old price, store link) for this region */
    offer: p => p.offers[I18N.lang] || p.offers.en,
    store: () => (I18N.lang === 'id' ? 'Lynk' : 'Polar'),
    cur: () => (I18N.lang === 'id' ? 'Rp' : '$'),
    num: n => (I18N.lang === 'id' ? Number(n).toLocaleString('id-ID') : String(n)),
    money: n => I18N.cur() + I18N.num(n),
    /* buy button; without a store link yet it's a plain "Coming soon" label */
    buy: (o, cls, icon) => (o.url
      ? `<a class="btn lime ${cls}" href="${o.url}" target="_blank" rel="noopener">${I18N.lang === 'id' ? 'Beli di' : 'Buy on'} ${I18N.store()} <span class="btn-icon">${icon}</span></a>`
      : `<span class="btn soon ${cls}">${I18N.lang === 'id' ? 'Segera hadir' : 'Coming soon'}</span>`),
    set: lang => { write(KEY, lang, localStorage); location.reload(); },
    reveal: () => html.classList.remove('i18n-wait'),
    /* "5 left" ring: gray circle, red 1/4 arc at the top, number in the middle
       (number comes from products.js → slots) */
    stock: p => {
      if (!document.getElementById('stock-css')) {
        const st = document.createElement('style'); st.id = 'stock-css';
        st.textContent = `
        .price-row { display: flex; align-items: center; gap: 22px; }
        .stock { display: inline-flex; flex-direction: column; align-items: center; gap: 4px; flex-shrink: 0; }
        .stock-ring { position: relative; width: 64px; height: 64px; }
        .stock-ring svg { position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-135deg); }
        .stock .trk { fill: none; stroke: #e7e7e2; stroke-width: 4; }
        .stock .arc { fill: none; stroke: #e63329; stroke-width: 4; stroke-linecap: round;
          stroke-dasharray: 31.42 94.25; animation: stockDraw 1.1s cubic-bezier(.2,.8,.2,1) .4s both; }
        .stock-n { position: absolute; inset: 0; display: grid; place-items: center; font-size: 24px; font-weight: 800;
          color: #e63329; letter-spacing: -.04em; font-variant-numeric: tabular-nums; }
        .stock-l { font-size: 12px; font-weight: 500; color: #8a8a85; letter-spacing: -.01em; }
        .stock.out .arc { stroke: #b8b8b2; }
        .stock.out .stock-n { color: #8a8a85; }
        @keyframes stockDraw { from { stroke-dasharray: 0 125.66; } to { stroke-dasharray: 31.42 94.25; } }
        @media (max-width: 760px) { .stock-ring { width: 56px; height: 56px; } .stock-n { font-size: 21px; } .price-row { gap: 16px; } }
        @media (prefers-reduced-motion: reduce) { .stock .arc { animation: none; } }`;
        document.head.append(st);
      }
      const n = Math.max(0, Number(p.slots) || 0), ID = I18N.lang === 'id';
      const label = n > 0 ? (ID ? 'tersisa' : 'left') : (ID ? 'habis' : 'sold out');
      return `<div class="stock${n > 0 ? '' : ' out'}" aria-label="${n} ${label}"><div class="stock-ring"><svg viewBox="0 0 44 44" aria-hidden="true"><circle class="trk" cx="22" cy="22" r="20"/><circle class="arc" cx="22" cy="22" r="20"/></svg><span class="stock-n">${n}</span></div><span class="stock-l">${label}</span></div>`;
    },
    apply: () => {
      const d = DICT[I18N.lang];
      if (d) document.querySelectorAll('[data-i18n]').forEach(el => {
        const v = d[el.dataset.i18n];
        if (v != null) el.innerHTML = v;
      });
      document.querySelectorAll('.lang button').forEach(b => {
        b.classList.toggle('on', b.dataset.lang === I18N.lang);
        b.addEventListener('click', () => { if (b.dataset.lang !== I18N.lang) I18N.set(b.dataset.lang); });
      });
    },
  };

  I18N.ready = detect().then(lang => {
    I18N.lang = lang;
    html.lang = lang;
    return lang;
  });

  // Safety net: never keep the page hidden for long.
  setTimeout(I18N.reveal, 3000);
})();
