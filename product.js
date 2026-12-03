/* ─────────────────────────────────────────────
   PRODUCT PAGE: renders darkness.html / superia.html from products.js
   <body data-product="darkness"> picks which pack to show.
───────────────────────────────────────────── */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const slug = document.body.dataset.product;
  const P = window.PRODUCTS.find(p => p.slug === slug);
  const other = window.PRODUCTS.find(p => p.slug !== slug);
  const off = p => Math.round((1 - p.price / p.old) * 100);
  const pad = n => String(n).padStart(2, '0');
  const arrow = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11 11 3M5 3h6v6"/></svg>';
  const back = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 7H2M6 3 2 7l4 4"/></svg>';
  const knob = '<div class="ba-line"><div class="ba-knob"><svg viewBox="0 0 20 20" fill="none" stroke="#0d0d0d" stroke-width="2"><path d="M7 5 2 10l5 5M13 5l5 5-5 5"/></svg></div></div>';
  const WA = 'https://wa.me/6289683643694';

  let sec = 0;
  const num = label => `<div class="sec-num">${pad(++sec)}. ${label}</div>`;

  /* ── HERO ── */
  const hero = `
  <section class="p-hero in" id="top">
    <div>
      <a class="crumb rise" href="index.html#shop">${back} All presets</a>
      <div class="p-kicker rise" style="animation-delay:.05s">Lightroom Preset Pack</div>
      <h1 class="p-title">${[...P.name].map((c, k) => `<span style="animation-delay:${.1 + k * .05}s">${c}</span>`).join('')}<span class="dot" style="animation-delay:${.1 + P.name.length * .05}s">.</span></h1>
      <p class="p-sub rise" style="animation-delay:.35s">${P.tagline}</p>
      <p class="p-lead rise" style="animation-delay:.45s">${P.long}</p>
      <div class="chips rise" style="animation-delay:.55s">
        <span class="chip"><i></i>${P.presets.length} presets</span>
        <span class="chip"><i></i>.XMP</span>
        <span class="chip"><i></i>Mobile &amp; Desktop</span>
        <span class="chip"><i></i>Amount slider</span>
      </div>
      <div class="p-buy rise" style="animation-delay:.65s">
        <div>
          <span class="price-old">$${P.old}</span>
          <div class="price-now"><small>$</small><span data-count="${P.price}" data-from="${P.old}">${P.price}</span></div>
        </div>
        <div class="p-actions">
          <a class="btn lime big" href="${P.url}" target="_blank" rel="noopener">Buy on Gumroad <span class="btn-icon">${arrow}</span></a>
          ${P.ba.length ? `<a class="btn ghost big" href="#compare">Before / After <span class="btn-icon">${arrow}</span></a>` : ''}
        </div>
      </div>
    </div>
    <div class="p-media">
      <div class="sticker"><div>-${off(P)}%<small>PROMO</small></div></div>
      <div class="cover">
        ${P.cells.map(c => `<div class="cell">${c.map((s, k) => `<img src="img/${s}.jpg" alt="" class="${k ? '' : 'on'}">`).join('')}</div>`).join('')}
        <div class="cover-title">
          <small>Lightroom Presets</small>
          <b>${[...P.name.toUpperCase()].map((c, k) => `<span style="animation-delay:${.5 + k * .06}s">${c}</span>`).join('')}</b>
          <em>${P.presets.length} presets • Mobile &amp; Desktop</em>
        </div>
      </div>
    </div>
  </section>`;

  /* ── MARQUEE ── */
  const stats = [[P.presets.length, 'Presets'], ['$' + P.price, 'Promo Price'], ['-' + off(P) + '%', 'Off'], ['.XMP', 'Format'], ['Mobile', 'Desktop'], ['1-Click', 'Apply']];
  const statHTML = stats.map(([n, l]) => `<span class="stat-bullet"></span><span class="stat-item"><span class="stat-n">${n}</span><span class="stat-slash">/</span><span class="stat-l">${l}</span></span>`).join('');
  const marquee = `<div class="stats-bar"><div class="marquee">${statHTML + statHTML}</div></div>`;

  /* ── BEFORE / AFTER ── */
  const first = P.ba[0];
  const compare = P.ba.length ? `
  <section class="sec" id="compare">
    <div class="sec-head rv">
      <div>${num('Before / After')}<h2 class="sec-title">Slide to see<br>the <em>difference.</em></h2></div>
      <p class="sec-desc">Left is the original photo, right is <b>one click of ${P.name}</b>. Drag the white line to compare.</p>
    </div>
    <div class="compare">
      <div class="cmp-main rv">
        <div class="ba" data-ba>
          <img src="img/${first.img}-after.jpg" alt="${P.name} preset, after">
          <img class="ba-before" src="img/${first.img}-before.jpg" alt="Original photo, before">
          <span class="ba-tag l">Before</span><span class="ba-tag r">After · ${P.name}</span>${knob}
        </div>
        <div class="cmp-caption"><span id="cmpLabel">${first.label}</span><span id="cmpCount">01 / ${pad(P.ba.length)}</span></div>
      </div>
      <div class="cmp-side rv">
        <p class="cmp-hint">Same photo, before and after. <b>Pick an example</b> below to switch the comparison.</p>
        <div class="cmp-thumbs">
          ${P.ba.map((b, k) => `<button type="button" class="${k ? '' : 'on'}" data-k="${k}"><div class="t-img"><img src="img/${b.img}-after.jpg" alt=""></div><span class="t-lbl"><small>${pad(k + 1)}</small>${b.label}</span></button>`).join('')}
        </div>
      </div>
    </div>
  </section>` : '';

  /* ── WHAT'S INSIDE ── */
  const inside = `
  <section class="sec" id="inside">
    <div class="sec-head rv">
      <div>${num("What's Inside")}<h2 class="sec-title"><em>${P.presets.length}</em> presets,<br>one mood.</h2></div>
      <p class="sec-desc">Every variation in the ${P.name} pack. Pick the one that fits your photo, then fine-tune with the <b>Amount</b> slider.</p>
    </div>
    <div class="inside">
      <ol class="p-list rv">${P.presets.map((n, k) => `<li><span class="n">${pad(k + 1)}</span><span class="nm">${n}</span><span class="x">.XMP</span></li>`).join('')}</ol>
      <div class="specs rv">
        <div class="spec"><b>Mobile &amp; Desktop</b><p>Works in Lightroom Mobile, Lightroom Classic, Lightroom (CC) and Camera Raw.</p></div>
        <div class="spec"><b>Core sliders only</b><p>Built from Light, Tone Curve, HSL, Color Grading, Grain and Vignette. No masking, so results stay consistent.</p></div>
        <div class="spec"><b>Adjustable strength</b><p>Every preset supports the Amount slider to dial the look up or down.</p></div>
        <div class="spec"><b>Easy install</b><p>Import the .xmp files once and they show up in your presets. <a href="index.html#install" style="text-decoration:underline">See how →</a></p></div>
      </div>
    </div>
  </section>`;

  /* ── GALLERY ── */
  const graded = `
  <section class="sec" id="graded">
    <div class="sec-head rv">
      <div>${num('Graded')}<h2 class="sec-title">Shot &amp; graded<br>with <em>${P.name}.</em></h2></div>
      <p class="sec-desc">Everyday photos with the ${P.name} look. <b>Click</b> a photo to see it bigger.</p>
    </div>
    <div class="g-grid">${P.gallery.map((g, k) => `<button type="button" class="rv" style="transition-delay:${(k % 4) * .08}s" data-src="img/${g}.jpg" aria-label="View photo"><img src="img/${g}.jpg" alt="Photo graded with ${P.name}"></button>`).join('')}</div>
  </section>
  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Photo"><img alt=""><button type="button" aria-label="Close">×</button></div>`;

  /* ── OTHER PACK ── */
  const cross = `
  <section class="sec" style="padding-top:110px;padding-bottom:110px">
    <a class="other rv" href="${other.slug}.html">
      <div class="o-img">${other.cells.map(c => `<img src="img/${c[0]}.jpg" alt="">`).join('')}</div>
      <div>
        <div class="o-k">Also try</div>
        <div class="o-n">${other.name}<span style="color:var(--red)">.</span></div>
        <p class="o-d">${other.desc}</p>
      </div>
      <div class="o-p"><s>$${other.old}</s><b>$${other.price}</b><span class="btn">View pack <span class="btn-icon">${arrow}</span></span></div>
    </a>
  </section>`;

  /* ── CTA + FOOTER ── */
  const cta = `
  <section id="cta">
    <div class="rv">
      <div class="sec-num" style="color:#9a9a94">${pad(++sec)}. Get ${P.name}</div>
      <h2 class="cta-title">Get ${P.name}<br>for <em>$${P.price}.</em></h2>
      <p class="cta-sub">${P.presets.length} presets, normally $${P.old}. Check out on Gumroad and download your presets right away. Questions? Just send a message.</p>
      <div class="cta-row">
        <a class="btn lime big" href="${P.url}" target="_blank" rel="noopener">Buy on Gumroad <span class="btn-icon">${arrow}</span></a>
        <a class="btn wa big" href="${WA}" target="_blank" rel="noopener">Ask on WhatsApp <span class="btn-icon">${arrow}</span></a>
        <a class="btn ghost big" href="index.html#shop">All presets <span class="btn-icon">${arrow}</span></a>
      </div>
    </div>
    <footer>
      <a href="index.html" class="nav-logo">hd<i>.</i></a>
      <span>© 2026 Davian Harris — Lightroom Presets</span>
      <span>Indonesia</span>
    </footer>
  </section>
  <a class="float-buy" id="floatBuy" href="${P.url}" target="_blank" rel="noopener">${P.name} Presets <b>$${P.price}</b><span class="go">Buy →</span></a>`;

  document.getElementById('app').innerHTML = hero + marquee + compare + inside + graded + cross + cta;

  /* ── COVER COLLAGE CYCLE ── */
  if (!reduce) {
    const cells = [...document.querySelectorAll('.cell')];
    let t = 0;
    setInterval(() => {
      const imgs = cells[(t++ * 3) % cells.length].querySelectorAll('img');
      const cur = [...imgs].findIndex(im => im.classList.contains('on'));
      imgs[cur].classList.remove('on');
      imgs[(cur + 1) % imgs.length].classList.add('on');
    }, 1400);
  }

  /* ── PRICE COUNT DOWN ── */
  document.querySelectorAll('[data-count]').forEach(el => {
    const to = +el.dataset.count, from = +el.dataset.from;
    if (reduce) return;
    setTimeout(() => {
      const t0 = performance.now();
      const step = now => {
        const k = Math.min(1, (now - t0) / 1300), e = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(from + (to - from) * e);
        if (k < 1) requestAnimationFrame(step);
      };
      el.textContent = from;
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

  /* ── SWITCH EXAMPLE ── */
  const main = document.querySelector('.cmp-main .ba');
  if (main) {
    const [after, before] = main.querySelectorAll('img');
    const btns = document.querySelectorAll('.cmp-thumbs button');
    btns.forEach(b => b.addEventListener('click', () => {
      const k = +b.dataset.k, item = P.ba[k];
      btns.forEach(x => x.classList.toggle('on', x === b));
      document.getElementById('cmpLabel').textContent = item.label;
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
  }

  /* ── AUTO SLIDE DEMO ── */
  function sweep(el) {
    if (reduce || el.dataset.touched) return;
    const keys = [[0, 50], [700, 15], [1600, 85], [2400, 50]], t0 = performance.now();
    const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    const step = now => {
      if (el.dataset.touched) return;
      const t = Math.max(0, now - t0), i = keys.findIndex(k => k[0] > t);
      if (i === -1) { el.style.setProperty('--p', '50%'); return; }
      const [ta, pa] = keys[i - 1], [tb, pb] = keys[i];
      el.style.setProperty('--p', (pa + (pb - pa) * ease((t - ta) / (tb - ta))) + '%');
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  if (main) {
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
  watch.forEach(w => pio.observe(w));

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
})();
