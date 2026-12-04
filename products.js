/* ─────────────────────────────────────────────
   PRODUCT DATA: used by index.html, darkness.html and superia.html
   Photos live in img/. Before/after pairs: img/<name>-before.jpg + img/<name>-after.jpg

   offers.id → visitors in Indonesia (Rupiah, Lynk). The ?utm_source=website&utm_content=<pack>
               part lets the dashboard tell website sales from sales via your bio/DM. Keep it.
   offers.en → everyone else (USD, Gumroad)
   Text written as { en: '…', id: '…' } shows the right language automatically.

   slots → the "Available" number on the cards. Update it yourself after a sale
   (e.g. 5 → 4). 0 shows "Sold out".
───────────────────────────────────────────── */
window.PRODUCTS = [
  {
    slug: 'darkness',
    name: 'Darkness',
    slots: 5,
    offers: {
      id: { price: 25000, old: 59000, url: 'https://lynk.id/haafizhdfw/revq66j823v3/checkout?utm_source=website&utm_content=darkness' },
      en: { price: 5, old: 15, url: 'https://696914201853.gumroad.com/l/gciwos?wanted=true' },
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
      en: 'Darkness pulls the color down and pushes the mood up: deep shadows, muted tones and just enough contrast to make everyday streets, shopfronts and corners look cinematic. Nine variations let you go lighter, warmer or redder without editing from scratch.',
      id: 'Darkness menurunkan warna dan menaikkan mood: bayangan pekat, warna kalem, dan kontras secukupnya biar jalanan, toko, dan sudut kota sehari-hari kelihatan sinematik. Ada sembilan variasi buat bikin hasilnya lebih terang, lebih hangat, atau lebih merah tanpa ngedit dari nol.',
    },
    presets: ['Darkness', 'Darkness Light', 'Darkness Red', 'Darkness Medium', 'Darkness Light Red', 'Darkness Warm Skin', 'Darkness Light Warm', 'Darkness Rose', 'Darkness Cherry'],
    cells: [['d04', 'd07', 'd16'], ['d02', 'd13', 'd14'], ['d05', 'd06', 'd15'], ['d03', 'd01', 'd11']],
    ba: [
      { img: 'dark-ba1', label: { en: 'Street · Shop', id: 'Jalan · Toko' } },
      { img: 'dark-ba2', label: { en: 'Street · Vending', id: 'Jalan · Vending' } },
      { img: 'dark-ba3', label: { en: 'Wall · Bicycle', id: 'Tembok · Sepeda' } },
      { img: 'dark-ba4', label: { en: 'Cafe · Front', id: 'Kafe · Depan' } },
      { img: 'dark-ba5', label: { en: 'Street · Mirror', id: 'Jalan · Cermin' } },
      { img: 'dark-ba6', label: { en: 'Street · Walk', id: 'Jalan · Pejalan' } },
    ],
    gallery: ['d01', 'd02', 'd03', 'd04', 'd05', 'd06', 'd07', 'd08', 'd09', 'd10', 'd11', 'd12', 'd13', 'd14', 'd15', 'd16', 'd17', 'd18', 'd19'],
  },
  {
    slug: 'superia',
    name: 'Superia',
    slots: 5,
    offers: {
      id: { price: 25000, old: 59000, url: 'https://lynk.id/haafizhdfw/y96p6oqqwpe9/checkout?utm_source=website&utm_content=superia' },
      en: { price: 5, old: 15, url: 'https://696914201853.gumroad.com/l/qflxvl?wanted=true' },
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
      en: 'Superia brings back the warm, slightly faded look of consumer 400-speed film: golden highlights, honey skin tones and teal skies. Eleven variations cover everything from soft and light to strong and warm, plus a cool digicam option.',
      id: 'Superia menghadirkan lagi tampilan film 400 yang hangat dan sedikit pudar: highlight keemasan, warna kulit madu, dan langit teal. Sebelas variasi dari yang lembut dan terang sampai yang kuat dan hangat, plus satu pilihan digicam yang dingin.',
    },
    presets: ['Superia Warm Light', 'Superia Warm Strong', 'Superia Strong', 'Superia Warm', 'Superia Warm Dark', 'Superia Warm Skin', 'Superia Warm Honey', 'Superia Skin', 'Superia Warm Teal Sky', 'Superia 400', 'Digicam Cool'],
    cells: [['s02', 's08', 's16'], ['s20', 's19', 's10'], ['s13', 's12', 's15'], ['s01', 's18', 's11']],
    ba: [
      { img: 'sup-ba1', label: { en: 'Street · Shop', id: 'Jalan · Toko' } },
      { img: 'sup-ba2', label: { en: 'Street · Vending', id: 'Jalan · Vending' } },
      { img: 'sup-ba3', label: { en: 'Street · Walk', id: 'Jalan · Pejalan' } },
      { img: 'sup-ba4', label: { en: 'Stairs · Vending', id: 'Tangga · Vending' } },
      { img: 'sup-ba5', label: { en: 'Desk · Interior', id: 'Meja · Interior' } },
      { img: 'sup-ba6', label: { en: 'Coffee · Table', id: 'Kopi · Meja' } },
    ],
    gallery: ['s01', 's02', 's03', 's04', 's05', 's06', 's07', 's08', 's09', 's10', 's11', 's12', 's13', 's14', 's15', 's16', 's17', 's18', 's19', 's20'],
  },
];
