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
    cells: [['ba1-after', 'g08', 'ba2-after'], ['ba6-after', 'g04', 'g10'], ['ba3-after', 'g06', 'g12'], ['ba5-after', 'g01', 'ba4-after']],
    ba: [
      { img: 'ba1', label: 'Street · Shop' },
      { img: 'ba2', label: 'Street · Parking' },
      { img: 'ba3', label: 'Wall · Bicycle' },
      { img: 'ba4', label: 'Street · Cats' },
      { img: 'ba5', label: 'Cafe · Front' },
      { img: 'ba6', label: 'Street · Mirror' },
    ],
    gallery: ['ba1-after', 'g01', 'g02', 'g03', 'ba4-after', 'g04', 'g05', 'g06', 'g07', 'ba5-after', 'g08', 'g09', 'g10', 'g11', 'g12', 'g13', 'g14', 'g15'],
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
    cells: [['g21', 'g18', 'g26'], ['g22', 'g30', 'g17'], ['g16', 'g20', 'g19'], ['g24', 'g28', 'g27']],
    // Add Superia before/after pairs here, e.g. { img: 'sup1', label: 'Street · Cafe' }
    // for img/sup1-before.jpg & img/sup1-after.jpg
    ba: [],
    gallery: ['g16', 'g17', 'g18', 'g19', 'g20', 'g21', 'g22', 'g23', 'g24', 'g25', 'g26', 'g27', 'g28', 'g29', 'g30'],
  },
];
