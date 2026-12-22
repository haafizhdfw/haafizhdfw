/* ─────────────────────────────────────────────
   PRODUCT DATA: used by index.html and the product pages (darkness, superia, sunny-retro, crema)
   Photos live in img/. Before/after pairs: img/<name>-before.jpg + img/<name>-after.jpg
   cover → the square pack cover (img/<cover>.jpg), shown on the "Also try" card
   Small copies for grids and strips live in img/t/ (same file name, 480 px wide, ~100 KB),
   so visitors don't download full-size photos they only see small. When you add a new photo,
   also put a small copy in img/t/. If you forget, the page falls back to the full photo.

   offers.id → visitors in Indonesia (Rupiah, Lynk). The ?utm_source=website&utm_content=<pack>
               part lets the dashboard tell website sales from sales via your bio/DM. Keep it.
   offers.en → everyone else (USD, Polar). Same ?utm_source=website tag (Polar saves it on the order).
   Text written as { en: '…', id: '…' } shows the right language automatically.

   An empty url ('') turns the buy button into "Coming soon".

   slots → the "Available" number on the cards. Update it yourself after a sale
   (e.g. 5 → 4). 0 shows "Sold out".
───────────────────────────────────────────── */

/* A photo fails to load? Ask for it again under a fresh address. vercel.json lets browsers keep
   anything in img/ for 7 days, even a "not found" from the minutes before an upload finished.
   If a small copy in img/t/ is really missing, show the full-size photo instead. */
const retryPhoto = im => {
  const u = new URL(im.src, location.href);
  if (!u.pathname.includes('/img/')) return;
  if (!u.search) im.src = u.pathname + '?r=' + Math.floor(Date.now() / 36e5);
  else if (u.pathname.includes('/img/t/')) im.src = u.pathname.replace('/img/t/', '/img/');
};
document.addEventListener('error', e => { if (e.target.tagName === 'IMG') retryPhoto(e.target); }, true);
/* Photos that already failed before this script ran (the hero) */
[...document.images].forEach(im => { if (im.getAttribute('src') && im.complete && !im.naturalWidth) retryPhoto(im); });

window.PRODUCTS = [
  {
    slug: 'darkness',
    name: 'Darkness',
    cover: 'cover-darkness-10',
    slots: 5,
    offers: {
      id: { price: 25000, old: 59000, url: 'https://lynk.id/haafizhdfw/revq66j823v3/checkout?utm_source=website&utm_content=darkness' },
      en: { price: 5, old: 15, url: 'https://buy.polar.sh/polar_cl_cLHpPQ5ZPy6Qcma6Y0uiiFrOVK5eUAnKZ31cP1hCRT6?utm_source=website&utm_content=darkness' },
    },
    tagline: {
      en: 'Moody, dark & cinematic.',
      id: 'Moody, gelap & sinematik.',
    },
    desc: {
      en: 'Dark, contrasty, muted colors. Turns street & urban shots moody and cinematic in one click.',
      id: 'Gelap, kontras, warna diredam. Bikin foto street & urban jadi moody dan sinematik dalam satu klik.',
    },
    long: {
      en: 'Deep shadows, muted tones and just enough contrast make everyday streets look cinematic. Ten variations: Light, Medium, Red, Rose and Warm, each in Bold and Pop.',
      id: 'Bayangan pekat, warna kalem, dan kontras pas bikin jalanan dan sudut kota kelihatan sinematik. Sepuluh variasi: Light, Medium, Red, Rose, dan Warm, masing-masing versi Bold dan Pop.',
    },
    presets: ['Darkness Light Bold', 'Darkness Light Pop', 'Darkness Medium Bold', 'Darkness Medium Pop', 'Darkness Red Bold', 'Darkness Red Pop', 'Darkness Rose Bold', 'Darkness Rose Pop', 'Darkness Warm Bold', 'Darkness Warm Pop'],
    cells: [['dk04', 'dk11', 'dk08'], ['dk06', 'dk12', 'dk03'], ['dk01', 'dk02', 'dk10'], ['dk05', 'dk07', 'dk09']],
    ba: [
      { img: 'dark-ba7', label: { en: 'Street · Steps', id: 'Jalan · Tangga' } },
      { img: 'dark-ba8', label: { en: 'Coffee · Denim', id: 'Kopi · Denim' } },
      { img: 'dark-ba9', label: { en: 'Cafe · Outfit', id: 'Kafe · Outfit' } },
      { img: 'dark-ba10', label: { en: 'Car · Iced coffee', id: 'Mobil · Es kopi' } },
      { img: 'dark-ba11', label: { en: 'Street · Walk', id: 'Jalan · Santai' } },
      { img: 'dark-ba12', label: { en: 'Market · Greens', id: 'Belanja · Sayur' } },
    ],
    gallery: ['dk04', 'dk11', 'dk08', 'dk06', 'dk02', 'dk01', 'dk12', 'dk10', 'dk05', 'dk07', 'dk09', 'dk03'],
  },
  {
    slug: 'superia',
    name: 'Superia',
    cover: 'cover-superia',
    slots: 5,
    offers: {
      id: { price: 25000, old: 59000, url: 'https://lynk.id/haafizhdfw/y96p6oqqwpe9/checkout?utm_source=website&utm_content=superia' },
      en: { price: 5, old: 15, url: 'https://buy.polar.sh/polar_cl_X4QjoNyo9SsvbVRKkrysfujlAPsvQiI5XkRtH1xPLZR?utm_source=website&utm_content=superia' },
    },
    tagline: {
      en: 'Warm, nostalgic film tones.',
      id: 'Warna film yang hangat & nostalgic.',
    },
    desc: {
      en: 'Warm and nostalgic, like 400-speed film. Made for travel, interiors, coffee, and blue skies.',
      id: 'Hangat dan nostalgic ala film 400. Cocok buat foto jalan-jalan, interior, kopi, dan langit biru.',
    },
    long: {
      en: 'The warm, slightly faded look of 400-speed film: golden highlights, honey skin and teal skies. Eleven variations, plus a cool digicam.',
      id: 'Tampilan film 400 yang hangat dan sedikit pudar: highlight keemasan, kulit madu, dan langit teal. Sebelas variasi, plus satu digicam dingin.',
    },
    presets: ['Superia Warm Light', 'Superia Warm Strong', 'Superia Strong', 'Superia Warm', 'Superia Warm Dark', 'Superia Warm Skin', 'Superia Warm Honey', 'Superia Skin', 'Superia Warm Teal Sky', 'Superia 400', 'Digicam Cool'],
    cells: [['s02', 's08', 's16'], ['s20', 's19', 's10'], ['s13', 's12', 's15'], ['s01', 's18', 's11']],
    ba: [
      { img: 'sup-ba3', label: { en: 'Street · Shops', id: 'Jalan · Toko' } },
      { img: 'sup-ba1', label: { en: 'Outfit · Sneakers', id: 'Outfit · Sepatu' } },
      { img: 'sup-ba2', label: { en: 'Desk · Top view', id: 'Meja · Dari atas' } },
      { img: 'sup-ba4', label: { en: 'Cafe · Mural', id: 'Kafe · Mural' } },
      { img: 'sup-ba5', label: { en: 'Coffee · Croissant', id: 'Kopi · Croissant' } },
      { img: 'sup-ba6', label: { en: 'City · Sunset', id: 'Kota · Senja' } },
    ],
    gallery: ['s01', 's02', 's03', 's04', 's05', 's06', 's07', 's08', 's09', 's10', 's11', 's12', 's13', 's14', 's15', 's16', 's17', 's18', 's19', 's20'],
  },
  {
    slug: 'sunny-retro',
    name: 'Sunny Retro',
    cover: 'cover-sunny',
    slots: 5,
    offers: {
      id: { price: 25000, old: 59000, url: 'https://lynk.id/haafizhdfw/mrxgq1jrm98k/checkout?utm_source=website&utm_content=sunny-retro' },
      en: { price: 5, old: 15, url: 'https://buy.polar.sh/polar_cl_Z906sdrBwZyD2OwpSOHaZclaxlUHxStc0KoBR1qBeoV?utm_source=website&utm_content=sunny-retro' },
    },
    tagline: {
      en: 'Golden, sunny & retro.',
      id: 'Kuning hangat ala kamera retro.',
    },
    desc: {
      en: 'Golden-yellow warmth, bright skin and a touch of grain. Made for beaches, markets, cafes and sunny streets.',
      id: 'Kuning keemasan, kulit cerah, dan sedikit grain. Cocok buat foto pantai, pasar, kafe, dan jalanan yang cerah.',
    },
    long: {
      en: 'A sunny retro-camera look: golden light over the whole photo, soft blue skies and light film grain. Ten variations, from bright butter yellow to deep mocha.',
      id: 'Tampilan kamera retro yang cerah: cahaya keemasan di seluruh foto, langit biru lembut, dan grain tipis. Sepuluh variasi, dari kuning butter yang terang sampai mocha yang pekat.',
    },
    presets: ['Sunny Retro Warm', 'Sunny Retro Gold', 'Sunny Retro Bright', 'Sunny Retro Honey', 'Sunny Retro Butter', 'Sunny Retro Toffee', 'Sunny Retro Mocha', 'Sunny Retro Amber', 'Sunny Retro Caramel', 'Sunny Retro Skin'],
    cells: [['sn01', 'sn07', 'sn11'], ['sn02', 'sn10', 'sn06'], ['sn03', 'sn08', 'sn09'], ['sn04', 'sn05', 'sn12']],
    ba: [
      { img: 'sunny-ba1', label: { en: 'Coffee · Bar', id: 'Kopi · Bar' } },
      { img: 'sunny-ba2', label: { en: 'Park · Afternoon', id: 'Taman · Sore' } },
      { img: 'sunny-ba3', label: { en: 'Street · Yellow house', id: 'Jalan · Rumah kuning' } },
      { img: 'sunny-ba4', label: { en: 'Sea · Stairs', id: 'Laut · Tangga' } },
      { img: 'sunny-ba5', label: { en: 'Market · Friends', id: 'Pasar · Ramai' } },
      { img: 'sunny-ba6', label: { en: 'Temple · City', id: 'Kuil · Kota' } },
    ],
    gallery: ['sn01', 'sn03', 'sn04', 'sn02', 'sn07', 'sn06', 'sn05', 'sn08', 'sn09', 'sn11', 'sn10', 'sn12', 'sn13', 'sn14'],
  },
  {
    slug: 'crema',
    name: 'Crema',
    cover: 'cover-crema',
    slots: 5,
    offers: {
      id: { price: 25000, old: 59000, url: 'https://lynk.id/haafizhdfw/j0xd8z73wj5x/checkout?utm_source=website&utm_content=crema' },
      en: { price: 5, old: 15, url: 'https://buy.polar.sh/polar_cl_LXv4V2fDZQkEAxvqYT1DMDoMcH94Okpuui8sv04nFJq?utm_source=website&utm_content=crema' },
    },
    tagline: {
      en: 'Soft cream tones & a gentle glow.',
      id: 'Krem lembut dengan glow tipis.',
    },
    desc: {
      en: 'Calm colors, creamy whites and a slight glow. Made for city views, cafes, travel and outfits.',
      id: 'Warna kalem, putih yang creamy, dan glow tipis. Cocok buat foto kota, kafe, traveling, dan outfit.',
    },
    long: {
      en: 'Soft like the foam on an espresso: creamy whites, calm colors and a slight glow around the light. Ten variations, from bright Milk to cozy Dusk.',
      id: 'Lembut kayak busa di atas espresso: putih yang creamy, warna kalem, dan glow tipis di sekitar cahaya. Sepuluh variasi, dari Milk yang terang sampai Dusk yang hangat.',
    },
    /* replaces the "Core sliders only" text on the product page */
    sliders: {
      en: 'Built from Light, Tone Curve, HSL, Color Grading and Glow. No masking, so results stay consistent. The glow needs an up-to-date Lightroom.',
      id: 'Dibangun dari Light, Tone Curve, HSL, Color Grading, dan Glow. Tanpa masking, jadi hasilnya konsisten. Efek glow butuh Lightroom versi terbaru.',
    },
    presets: ['Crema Glow', 'Crema Soft', 'Crema Milk', 'Crema Vanilla', 'Crema Latte', 'Crema Peach', 'Crema Dream', 'Crema Halo', 'Crema Skin', 'Crema Dusk'],
    cells: [['cr01', 'cr05'], ['cr02', 'cr07'], ['cr03', 'cr06'], ['cr04', 'cr08']],
    ba: [
      { img: 'crema-ba1', label: { en: 'Flight · Window seat', id: 'Pesawat · Jendela' } },
      { img: 'crema-ba2', label: { en: 'Park · Landmark', id: 'Taman · Ikon kota' } },
      { img: 'crema-ba3', label: { en: 'Cafe · Street', id: 'Kafe · Jalan' } },
      { img: 'crema-ba4', label: { en: 'City · From above', id: 'Kota · Dari atas' } },
      { img: 'crema-ba5', label: { en: 'Street · Walk', id: 'Jalan · Santai' } },
      { img: 'crema-ba6', label: { en: 'City · Crossing', id: 'Kota · Persimpangan' } },
    ],
    gallery: ['cr01', 'cr02', 'cr03', 'cr04', 'cr05', 'cr06', 'cr07', 'cr08'],
  },
];

/* The bundle: every pack above in one purchase. Shown as the wide card on top of the shop. */
window.BUNDLE = {
  slug: 'bundle',
  name: 'Bundle',
  slots: 5,
  offers: {
    id: { price: 59000, old: 199000, url: 'https://lynk.id/haafizhdfw/ngeqlk3r079v/checkout?utm_source=website&utm_content=bundle' },
    en: { price: 12, old: 60, url: 'https://buy.polar.sh/polar_cl_WsQmC9Sz2KG0KBnoKk45ROXOXjpg1uuL3XHXo2md0pd?utm_source=website&utm_content=bundle' },
  },
  desc: {
    en: 'Every pack in one go: moody, film, sunny and creamy. One look for every kind of photo.',
    id: 'Semua pack sekaligus: moody, film, cerah, dan creamy. Ada look buat semua jenis foto.',
  },
  cells: [['dk04', 'dk06'], ['s08', 's02'], ['sn01', 'sn04'], ['cr02', 'cr01']],
};

/* Everything that can be bought (used by the voucher and the click tracking) */
window.ALL_PACKS = [...window.PRODUCTS, window.BUNDLE];
