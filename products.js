/* ─────────────────────────────────────────────
   PRODUCT DATA: used by index.html, darkness.html and superia.html
   Photos live in img/. Before/after pairs: img/<name>-before.jpg + img/<name>-after.jpg
───────────────────────────────────────────── */
window.PRODUCTS = [
  {
    slug: 'darkness',
    name: 'Darkness',
    url: 'https://696914201853.gumroad.com/l/gciwos?wanted=true',
    price: 5,
    old: 15,
    tagline: 'Moody, dark & cinematic.',
    desc: 'Dark, contrasty, muted colors. Turns street & urban shots moody and cinematic in one click.',
    long: 'Darkness pulls the color down and pushes the mood up: deep shadows, muted tones and just enough contrast to make everyday streets, shopfronts and corners look cinematic. Nine variations let you go lighter, warmer or redder without editing from scratch.',
    presets: ['Darkness', 'Darkness Light', 'Darkness Red', 'Darkness Medium', 'Darkness Light Red', 'Darkness Warm Skin', 'Darkness Light Warm', 'Darkness Rose', 'Darkness Cherry'],
    cells: [['d04', 'd07', 'd16'], ['d02', 'd13', 'd14'], ['d05', 'd06', 'd15'], ['d03', 'd01', 'd11']],
    ba: [
      { img: 'dark-ba1', label: 'Street · Shop' },
      { img: 'dark-ba2', label: 'Street · Vending' },
      { img: 'dark-ba3', label: 'Wall · Bicycle' },
      { img: 'dark-ba4', label: 'Cafe · Front' },
      { img: 'dark-ba5', label: 'Street · Mirror' },
      { img: 'dark-ba6', label: 'Street · Walk' },
    ],
    gallery: ['d01', 'd02', 'd03', 'd04', 'd05', 'd06', 'd07', 'd08', 'd09', 'd10', 'd11', 'd12', 'd13', 'd14', 'd15', 'd16', 'd17', 'd18', 'd19'],
  },
  {
    slug: 'superia',
    name: 'Superia',
    url: 'https://696914201853.gumroad.com/l/qflxvl?wanted=true',
    price: 5,
    old: 15,
    tagline: 'Warm, nostalgic film tones.',
    desc: 'Warm and nostalgic, like 400-speed film. Made for travel, interiors, coffee, and blue skies.',
    long: 'Superia brings back the warm, slightly faded look of consumer 400-speed film: golden highlights, honey skin tones and teal skies. Eleven variations cover everything from soft and light to strong and warm, plus a cool digicam option.',
    presets: ['Superia Warm Light', 'Superia Warm Strong', 'Superia Strong', 'Superia Warm', 'Superia Warm Dark', 'Superia Warm Skin', 'Superia Warm Honey', 'Superia Skin', 'Superia Warm Teal Sky', 'Superia 400', 'Digicam Cool'],
    cells: [['s02', 's08', 's16'], ['s20', 's19', 's10'], ['s13', 's12', 's15'], ['s01', 's18', 's11']],
    ba: [
      { img: 'sup-ba1', label: 'Street · Shop' },
      { img: 'sup-ba2', label: 'Street · Vending' },
      { img: 'sup-ba3', label: 'Street · Walk' },
      { img: 'sup-ba4', label: 'Stairs · Vending' },
      { img: 'sup-ba5', label: 'Desk · Interior' },
      { img: 'sup-ba6', label: 'Coffee · Table' },
    ],
    gallery: ['s01', 's02', 's03', 's04', 's05', 's06', 's07', 's08', 's09', 's10', 's11', 's12', 's13', 's14', 's15', 's16', 's17', 's18', 's19', 's20'],
  },
];
