/* ─────────────────────────────────────────────
   PRODUCT DATA: used by index.html, darkness.html and superia.html
   Photos live in img/. Before/after pairs: img/<name>-before.jpg + img/<name>-after.jpg
   cover → the square pack cover (img/<cover>.jpg), shown on the "Also try" card
   Small copies for grids and strips live in img/t/ (same file name, 480 px wide, ~100 KB),
   so visitors don't download full-size photos they only see small. When you add a new photo,
   also put a small copy in img/t/. If you forget, the page falls back to the full photo.

   offers.id → visitors in Indonesia (Rupiah, Lynk). The ?utm_source=website&utm_content=<pack>
               part lets the dashboard tell website sales from sales via your bio/DM. Keep it.
   offers.en → everyone else (USD, Polar). Same ?utm_source=website tag (Polar saves it on the order).
   Text written as { en: '…', id: '…' } shows the right language automatically.

   slots → the "Available" number on the cards. Update it yourself after a sale
   (e.g. 5 → 4). 0 shows "Sold out".
───────────────────────────────────────────── */

/* A small copy missing in img/t/? Show the full-size photo instead of a broken image. */
document.addEventListener('error', e => {
  const im = e.target;
  if (im.tagName === 'IMG' && im.src.includes('/img/t/')) im.src = im.src.replace('/img/t/', '/img/');
}, true);

window.PRODUCTS = [
  {
    slug: 'darkness',
    name: 'Darkness',
    cover: 'cover-darkness',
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
      en: 'Deep shadows, muted tones and just enough contrast make everyday streets look cinematic. Nine variations: lighter, warmer or redder.',
      id: 'Bayangan pekat, warna kalem, dan kontras pas bikin jalanan dan sudut kota kelihatan sinematik. Sembilan variasi: lebih terang, hangat, atau merah.',
    },
    presets: ['Darkness', 'Darkness Light', 'Darkness Red', 'Darkness Medium', 'Darkness Light Red', 'Darkness Warm Skin', 'Darkness Light Warm', 'Darkness Rose', 'Darkness Cherry'],
    cells: [['d04', 'd07', 'd16'], ['d02', 'd13', 'd14'], ['d05', 'd06', 'd15'], ['d03', 'd01', 'd11']],
    ba: [
      { img: 'dark-ba1', label: { en: 'Room · Desk', id: 'Kamar · Meja' } },
      { img: 'dark-ba2', label: { en: 'Outfit · Sneakers', id: 'Outfit · Sepatu' } },
      { img: 'dark-ba3', label: { en: 'Street · Vending', id: 'Jalan · Vending' } },
      { img: 'dark-ba4', label: { en: 'Travel · Plane', id: 'Travel · Pesawat' } },
      { img: 'dark-ba5', label: { en: 'Coffee · Table', id: 'Kopi · Meja' } },
      { img: 'dark-ba6', label: { en: 'Cafe · Phone', id: 'Kafe · HP' } },
    ],
    gallery: ['d01', 'd02', 'd03', 'd04', 'd05', 'd06', 'd07', 'd08', 'd09', 'd10', 'd11', 'd12', 'd13', 'd14', 'd15', 'd16', 'd17', 'd18', 'd19'],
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
];
