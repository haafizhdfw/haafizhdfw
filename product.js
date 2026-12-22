/* ─────────────────────────────────────────────
   PRODUCT PAGE: renders darkness / superia / sunny-retro / crema .html from products.js
   <body data-product="darkness"> picks which pack to show.
   Language, prices and store links follow the visitor's region (see i18n.js).
───────────────────────────────────────────── */
I18N.ready.then(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { t, offer, money, cur, num, store } = I18N;
  const ID = I18N.lang === 'id';
  const tr = (en, id) => (ID ? id : en);
  I18N.apply();

  const slug = document.body.dataset.product;
  const P = window.PRODUCTS.find(p => p.slug === slug);
  const other = window.PRODUCTS[(window.PRODUCTS.indexOf(P) + 1) % window.PRODUCTS.length]; // next pack in the list
  const O = offer(P), OO = offer(other);
  const off = o => Math.round((1 - o.price / o.old) * 100);
  const pad = n => String(n).padStart(2, '0');
  const arrow = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11 11 3M5 3h6v6"/></svg>';
  const back = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 7H2M6 3 2 7l4 4"/></svg>';
  const knob = '<div class="ba-line"><div class="ba-knob"><svg viewBox="0 0 20 20" fill="none" stroke="#0d0d0d" stroke-width="2"><path d="M7 5 2 10l5 5M13 5l5 5-5 5"/></svg></div></div>';
  const WA = 'https://wa.me/6289683643694';
  const nPresets = n => `${n} ${tr('presets', 'preset')}`;
  const packName = p => tr(`${p.name} Presets`, `Preset ${p.name}`);

  document.title = `${packName(P)} — harris.® presets`;

  let sec = 0;
  const secNum = label => `<div class="sec-num">${pad(++sec)}. ${label}</div>`;

  /* ── HERO ── */
  const hero = `
  <section class="p-hero in" id="top">
    <a class="crumb crumb-m" href="index.html#shop">${back} ${tr('All presets', 'Semua preset')}</a>
    <div>
      <a class="crumb rise" href="index.html#shop">${back} ${tr('All presets', 'Semua preset')}</a>
      <div class="p-kicker rise" style="animation-delay:.05s">${tr('Lightroom Preset Pack', 'Paket Preset Lightroom')}</div>
      <h1 class="p-title">${P.name.split(' ').map((w, n, all) => `<i class="w">${[...w].map((c, k) => `<span style="animation-delay:${.1 + (all.slice(0, n).join('').length + k) * .05}s">${c}</span>`).join('')}</i>`).join(' ')}<span class="dot" style="animation-delay:${.1 + P.name.length * .05}s">.</span></h1>
      <p class="p-sub rise" style="animation-delay:.35s">${t(P.tagline)}</p>
      <p class="p-lead rise" style="animation-delay:.45s">${t(P.long)}</p>
      <p class="p-lead-short rise" style="animation-delay:.45s">${t(P.desc)}</p>
      <div class="chips rise" style="animation-delay:.55s">
        <span class="chip"><i></i>${nPresets(P.presets.length)}</span>
        <span class="chip"><i></i>.XMP</span>
        <span class="chip"><i></i>Mobile &amp; Desktop</span>
        <span class="chip chip-amount"><i></i>${tr('Amount slider', 'Slider Amount')}</span>
      </div>
      <div class="p-buy rise" style="animation-delay:.65s">
        <div class="price-row">
          <div>
            <span class="price-old">${money(O.old)}</span>
            <div class="price-now"><small>${cur()}</small><span data-count="${O.price}" data-from="${O.old}">${num(O.price)}</span></div>
          </div>
          ${O.url ? I18N.stock(P) : ''}
        </div>
        <div class="p-actions">
          ${I18N.buy(O, 'big', arrow)}
          ${P.ba.length ? `<a class="btn ghost big" href="#compare">${tr('Before / After', 'Sebelum / Sesudah')} <span class="btn-icon">${arrow}</span></a>` : ''}
        </div>
      </div>
      ${O.url ? '<div data-voucher class="rise" style="animation-delay:.75s;max-width:520px"></div>' : ''}
    </div>
    <div class="p-media">
      <div class="sticker"><div>-${off(O)}%<small>PROMO</small></div></div>
      <div class="cover">
        ${P.cells.map(c => `<div class="cell">${c.map((s, k) => `<img src="img/t/${s}.jpg" alt="" class="${k ? '' : 'on'}" decoding="async">`).join('')}</div>`).join('')}
        <div class="cover-title" style="--n:${Math.max(8, P.name.length)}">
          <small>${tr('Lightroom Presets', 'Preset Lightroom')}</small>
          <b>${[...P.name.toUpperCase()].map((c, k) => `<span style="animation-delay:${.5 + k * .06}s">${c === ' ' ? '&nbsp;' : c}</span>`).join('')}</b>
          <em>${nPresets(P.presets.length)} • Mobile &amp; Desktop</em>
        </div>
      </div>
    </div>
  </section>`;

  /* ── MARQUEE ── */
  const stats = [[P.presets.length, tr('Presets', 'Preset')], [money(O.price), tr('Promo Price', 'Harga Promo')], ['-' + off(O) + '%', tr('Off', 'Diskon')], ['.XMP', 'Format'], ['Mobile', 'Desktop'], [tr('1-Click', '1 Klik'), tr('Apply', 'Langsung Jadi')]];
  const statHTML = stats.map(([n, l]) => `<span class="stat-bullet"></span><span class="stat-item"><span class="stat-n">${n}</span><span class="stat-slash">/</span><span class="stat-l">${l}</span></span>`).join('');
  const marquee = `<div class="stats-bar"><div class="marquee">${statHTML + statHTML}</div></div>`;

  /* ── BEFORE / AFTER ── */
  const first = P.ba[0];
  const compare = P.ba.length ? `
  <section class="sec" id="compare">
    <div class="sec-head rv">
      <div>${secNum(tr('Before / After', 'Sebelum / Sesudah'))}<h2 class="sec-title">${tr('Slide to see<br>the <em>difference.</em>', 'Geser buat lihat<br><em>bedanya.</em>')}</h2></div>
      <p class="sec-desc">${tr(`Left is the original photo, right is <b>one click of ${P.name}</b>. Drag the white line to compare.`, `Kiri foto asli, kanan setelah <b>satu klik ${P.name}</b>. Geser garis putihnya buat bandingin.`)}</p>
    </div>
    <div class="compare">
      <div class="cmp-main rv">
        <div class="ba" data-ba>
          <img src="img/${first.img}-after.jpg" loading="lazy" decoding="async" alt="${tr(`${P.name} preset, after`, `Setelah preset ${P.name}`)}">
          <img class="ba-before" src="img/${first.img}-before.jpg" loading="lazy" decoding="async" alt="${tr('Original photo, before', 'Foto asli, sebelum')}">
          <span class="ba-tag l">${tr('Before', 'Sebelum')}</span><span class="ba-tag r">${tr('After', 'Sesudah')} · ${P.name}</span>${knob}
        </div>
        <div class="cmp-caption"><span id="cmpLabel">${t(first.label)}</span><span id="cmpCount">01 / ${pad(P.ba.length)}</span></div>
      </div>
      <div class="cmp-side rv">
        <p class="cmp-hint">${tr('Same photo, before and after. <b>Pick an example</b> below to switch the comparison.', 'Foto yang sama, sebelum dan sesudah. <b>Pilih contoh</b> di bawah buat ganti perbandingan.')}</p>
        <div class="cmp-thumbs">
          ${P.ba.map((b, k) => `<button type="button" class="${k ? '' : 'on'}" data-k="${k}"><div class="t-img"><img src="img/t/${b.img}-after.jpg" loading="lazy" decoding="async" alt=""></div><span class="t-lbl"><small>${pad(k + 1)}</small>${t(b.label)}</span></button>`).join('')}
        </div>
      </div>
    </div>
  </section>` : '';

  /* ── WHAT'S INSIDE ── */
  const inside = `
  <section class="sec" id="inside">
    <div class="sec-head rv">
      <div>${secNum(tr("What's Inside", 'Isi Pack'))}<h2 class="sec-title">${tr(`<em>${P.presets.length}</em> presets,<br>one mood.`, `<em>${P.presets.length}</em> preset,<br>satu mood.`)}</h2></div>
      <p class="sec-desc">${tr(`Every variation in the ${P.name} pack. Pick the one that fits your photo, then fine-tune with the <b>Amount</b> slider.`, `Semua variasi di pack ${P.name}. Pilih yang paling cocok sama foto kamu, lalu atur pakai slider <b>Amount</b>.`)}</p>
    </div>
    <div class="inside">
      <ol class="p-list rv">${P.presets.map((n, k) => `<li><span class="n">${pad(k + 1)}</span><span class="nm">${n}</span><span class="x">.XMP</span></li>`).join('')}</ol>
      <div class="specs rv">
        <div class="spec"><b>Mobile &amp; Desktop</b><p>${tr('Works in Lightroom Mobile, Lightroom Classic, Lightroom (CC) and Camera Raw.', 'Bisa dipakai di Lightroom Mobile, Lightroom Classic, Lightroom (CC), dan Camera Raw.')}</p></div>
        <div class="spec"><b>${tr('Core sliders only', 'Cuma slider dasar')}</b><p>${P.sliders ? t(P.sliders) : tr('Built from Light, Tone Curve, HSL, Color Grading, Grain and Vignette. No masking, so results stay consistent.', 'Dibangun dari Light, Tone Curve, HSL, Color Grading, Grain, dan Vignette. Tanpa masking, jadi hasilnya konsisten.')}</p></div>
        <div class="spec"><b>${tr('Adjustable strength', 'Kekuatan bisa diatur')}</b><p>${tr('Every preset supports the Amount slider to dial the look up or down.', 'Semua preset bisa diatur pakai slider Amount buat naikin atau turunin efeknya.')}</p></div>
        <div class="spec"><b>${tr('Easy install', 'Gampang di-install')}</b><p>${tr('Import the .xmp files once and they show up in your presets.', 'Import file .xmp sekali, langsung muncul di daftar preset kamu.')} <a href="index.html#install" style="text-decoration:underline">${tr('See how →', 'Lihat caranya →')}</a></p></div>
      </div>
    </div>
  </section>`;

  /* ── GALLERY ── */
  const graded = `
  <section class="sec" id="graded">
    <div class="sec-head rv">
      <div>${secNum(tr('Graded', 'Hasil Edit'))}<h2 class="sec-title">${tr(`Shot &amp; graded<br>with <em>${P.name}.</em>`, `Diedit pakai<br><em>${P.name}.</em>`)}</h2></div>
      <p class="sec-desc">${tr(`Everyday photos with the ${P.name} look. <b>Click</b> a photo to see it bigger.`, `Foto sehari-hari dengan look ${P.name}. <b>Klik</b> foto buat lihat lebih besar.`)}</p>
    </div>
    <div class="g-grid">${P.gallery.map((g, k) => `<button type="button" class="rv" style="transition-delay:${(k % 4) * .08}s" data-src="img/${g}.jpg" aria-label="${tr('View photo', 'Lihat foto')}"><img src="img/t/${g}.jpg" loading="lazy" decoding="async" alt="${tr(`Photo graded with ${P.name}`, `Foto yang diedit pakai ${P.name}`)}"></button>`).join('')}</div>
  </section>
  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="${tr('Photo', 'Foto')}"><img alt=""><button type="button" aria-label="${tr('Close', 'Tutup')}">×</button></div>`;

  /* ── OTHER PACK ── */
  const cross = `
  <section class="sec" style="padding-top:110px;padding-bottom:110px">
    <a class="other rv" href="${other.slug}.html">
      <div class="o-img${other.cover ? ' one' : ''}">${other.cover
        ? `<img src="img/t/${other.cover}.jpg" loading="lazy" decoding="async" alt="${tr(`${other.name} preset cover`, `Cover preset ${other.name}`)}">`
        : other.cells.map(c => `<img src="img/t/${c[0]}.jpg" loading="lazy" decoding="async" alt="">`).join('')}</div>
      <div>
        <div class="o-k">${tr('Also try', 'Coba juga')}</div>
        <div class="o-n">${other.name}<span style="color:var(--red)">.</span></div>
        <p class="o-d">${t(other.desc)}</p>
      </div>
      <div class="o-p"><s>${money(OO.old)}</s><b>${money(OO.price)}</b><span class="btn">${tr('View pack', 'Lihat pack')} <span class="btn-icon">${arrow}</span></span></div>
    </a>
  </section>`;

  /* ── CTA + FOOTER ── */
  const cta = `
  <section id="cta">
    <div class="rv cta-center">
      <div class="sec-num" style="color:#9a9a94">${pad(++sec)}. ${tr(`Get ${P.name}`, `Beli ${P.name}`)}</div>
      <h2 class="cta-title" style="--n:${tr(`Get ${P.name}`, `Dapetin ${P.name}`).length}">${tr(`Get ${P.name}<br>for <em>${money(O.price)}.</em>`, `Dapetin ${P.name}<br>cuma <em>${money(O.price)}.</em>`)}</h2>
      <p class="cta-sub">${O.url ? tr(`${nPresets(P.presets.length)}, normally ${money(O.old)}. Check out on ${store()} and download your presets right away. Questions? Just send a message.`, `${nPresets(P.presets.length)}, normalnya ${money(O.old)}. Checkout di ${store()} dan file preset langsung bisa kamu download. Ada pertanyaan? Chat aja.`) : tr(`${nPresets(P.presets.length)}, normally ${money(O.old)}. This pack goes on sale very soon. Questions? Just send a message.`, `${nPresets(P.presets.length)}, normalnya ${money(O.old)}. Pack ini sebentar lagi bisa dibeli. Ada pertanyaan? Chat aja.`)}</p>
      <div class="cta-row">
        ${I18N.buy(O, 'big', arrow)}
        <a class="btn wa big" href="${WA}" target="_blank" rel="noopener">${tr('Ask on WhatsApp', 'Tanya via WhatsApp')} <span class="btn-icon">${arrow}</span></a>
        <a class="btn ghost big" href="index.html#shop">${tr('All presets', 'Semua preset')} <span class="btn-icon">${arrow}</span></a>
      </div>
    </div>
    <footer>
      <a href="index.html" class="nav-logo">hd<i>.</i></a>
      <span>© 2026 Davian Harris — ${tr('Lightroom Presets', 'Preset Lightroom')}</span>
      <span>Indonesia</span>
    </footer>
  </section>
  <a class="float-buy" id="floatBuy" href="${O.url}" target="_blank" rel="noopener">${packName(P)} <b>${money(O.price)}</b><span class="go">${tr('Buy →', 'Beli →')}</span></a>`;

  document.getElementById('app').innerHTML = hero + marquee + compare + inside + graded + cross + cta;
  Voucher.mount();

  /* ── DESKTOP: tagline stretched to the full width of the left column ── */
  const fitSub = () => {
    const el = document.querySelector('.p-sub');
    if (!el) return;
    if (innerWidth <= 1100) { el.style.fontSize = ''; return; }
    el.style.fontSize = '100px';
    const r = document.createRange(); r.selectNodeContents(el);
    const w = r.getBoundingClientRect().width;
    if (w) el.style.fontSize = (100 * el.clientWidth / w * .995).toFixed(2) + 'px';
  };
  fitSub();
  if (document.fonts) document.fonts.ready.then(fitSub);
  addEventListener('resize', fitSub);

  /* ── COVER COLLAGE CYCLE ── */
  if (!reduce) {
    const cells = [...document.querySelectorAll('.cell')];
    let tick = 0;
    setInterval(() => {
      const imgs = cells[(tick++ * 3) % cells.length].querySelectorAll('img');
      const curr = [...imgs].findIndex(im => im.classList.contains('on'));
      imgs[curr].classList.remove('on');
      imgs[(curr + 1) % imgs.length].classList.add('on');
    }, 1400);
  }

  /* ── PRICE COUNT DOWN ── */
  document.querySelectorAll('[data-count]').forEach(el => {
    const to = +el.dataset.count, from = +el.dataset.from, unit = ID ? 1000 : 1;
    if (reduce) return;
    setTimeout(() => {
      const t0 = performance.now();
      const step = now => {
        const k = Math.min(1, Math.max(0, (now - t0) / 1300)), e = 1 - Math.pow(1 - k, 3);
        el.textContent = num(Math.round((from + (to - from) * e) / unit) * unit);
        if (k < 1) requestAnimationFrame(step);
      };
      el.textContent = num(from);
      requestAnimationFrame(step);
    }, 700);
  });

  /* ── BEFORE/AFTER DRAG ── */
  document.querySelectorAll('[data-ba]').forEach(el => {
    let drag = false;
    const set = x => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--p', Math.min(100, Math.max(0, (x - r.left) / r.width * 100)) + '%');
      el.dataset.touched = '1';
    };
    el.addEventListener('pointerdown', e => { drag = true; el.setPointerCapture(e.pointerId); set(e.clientX); });
    el.addEventListener('pointermove', e => { if (drag || e.pointerType === 'mouse') set(e.clientX); });
    el.addEventListener('pointerup', () => drag = false);
    el.addEventListener('pointercancel', () => drag = false);
  });

  /* ── AUTO SLIDE DEMO ── */
  function sweep(el) {
    if (reduce || el.dataset.touched) return;
    const keys = [[0, 50], [700, 15], [1600, 85], [2400, 50]], t0 = performance.now();
    const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    const step = now => {
      if (el.dataset.touched) return;
      const tt = Math.max(0, now - t0), i = keys.findIndex(k => k[0] > tt);
      if (i === -1) { el.style.setProperty('--p', '50%'); return; }
      const [ta, pa] = keys[i - 1], [tb, pb] = keys[i];
      el.style.setProperty('--p', (pa + (pb - pa) * ease((tt - ta) / (tb - ta))) + '%');
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ── SWITCH EXAMPLE ── */
  const main = document.querySelector('.cmp-main .ba');
  if (main) {
    const [after, before] = main.querySelectorAll('img');
    const btns = document.querySelectorAll('.cmp-thumbs button');
    btns.forEach(b => b.addEventListener('click', () => {
      const k = +b.dataset.k, item = P.ba[k];
      btns.forEach(x => x.classList.toggle('on', x === b));
      document.getElementById('cmpLabel').textContent = t(item.label);
      document.getElementById('cmpCount').textContent = pad(k + 1) + ' / ' + pad(P.ba.length);
      main.classList.add('swap');
      setTimeout(() => {
        after.src = `img/${item.img}-after.jpg`; before.src = `img/${item.img}-before.jpg`;
        delete main.dataset.touched;
        main.classList.remove('swap');
        sweep(main);
      }, 320);
      if (innerWidth < 1100) main.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    }));
    const sio = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { setTimeout(() => sweep(main), 400); sio.disconnect(); }
    }), { threshold: .5 });
    sio.observe(main);
  }

  /* ── LIGHTBOX ── */
  const lb = document.getElementById('lightbox'), lbImg = lb.querySelector('img');
  document.querySelectorAll('.g-grid button').forEach(b => b.addEventListener('click', () => { lbImg.src = b.dataset.src; lb.classList.add('on'); }));
  lb.addEventListener('click', e => { if (e.target !== lbImg) lb.classList.remove('on'); });
  addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('on'); });

  /* ── REVEAL ── */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .1 });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));

  /* ── FLOATING BUY PILL ── */
  const pill = document.getElementById('floatBuy');
  const watch = [document.querySelector('.p-hero'), document.getElementById('cta')];
  const vis = new Map();
  const pio = new IntersectionObserver(es => {
    es.forEach(e => vis.set(e.target, e.isIntersecting));
    pill.classList.toggle('on', !watch.some(w => vis.get(w)));
  });
  if (O.url) watch.forEach(w => pio.observe(w)); // no pill while the pack is "Coming soon"

  /* ── CURSOR ── */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const dot = document.querySelector('.cur-dot'), ring = document.querySelector('.cur-ring'), lbl = ring.querySelector('span');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; dot.style.left = mx + 'px'; dot.style.top = my + 'px'; });
    (function loop() {
      rx += (mx - rx) * .18; ry += (my - ry) * .18;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(loop);
    })();
    const zones = [['[data-ba]', 'DRAG'], ['.g-grid button', 'VIEW'], ['.other', 'VIEW']];
    const update = el => {
      const z = el && zones.find(([s]) => el.closest(s));
      if (z) { lbl.textContent = z[1]; ring.classList.add('big'); } else ring.classList.remove('big');
    };
    addEventListener('pointerover', e => update(e.target));
    addEventListener('scroll', () => update(document.elementFromPoint(mx, my)), { passive: true });
  } else {
    document.body.classList.remove('has-cursor');
  }

  I18N.reveal();
});
