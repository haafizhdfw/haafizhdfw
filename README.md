# harris.® presets

Lightroom preset shop (.XMP): Darkness (9 presets) and Superia (11 presets), $5 per pack. Checkout is handled on Gumroad.

## Structure

```
index.html        home page: hero, shop cards, gallery, install guide, contact
darkness.html     Darkness product page
superia.html      Superia product page
products.js       product data shared by all pages (names, prices, Gumroad links, photos)
product.css       styles for the product pages
product.js        builds the product pages from products.js
img/
  hero1.jpg … hero4.jpg                      (hero background panels)
  d01.jpg … d19.jpg                          (Darkness gallery & cover, 9:16)
  s01.jpg … s20.jpg                          (Superia gallery & cover, 9:16)
  dark-ba1-before.jpg … dark-ba6-after.jpg   (Darkness before/after sliders)
  sup-ba1-before.jpg … sup-ba6-after.jpg     (Superia before/after sliders)
```

This is a static site, so there's no build step, npm, or framework.

## Editing products

Everything about a pack lives in `products.js`: name, Gumroad URL, price, old price, descriptions, preset names, cover photos, gallery and before/after pairs.

To add before/after photos to a pack, put `img/<name>-before.jpg` and `img/<name>-after.jpg` in `img/`, then add `{ img: '<name>', label: 'Street · Cafe' }` to that pack's `ba` list. The "Slide to see the difference" section appears automatically.

To add a new pack, add an entry to `products.js` and copy `superia.html` to `<slug>.html`, changing `data-product="<slug>"` and the title/description.

## Publish

1. Create a new GitHub repo and upload all the files above plus the `img/` folder (keep the folder structure).
2. In Vercel: **Add New → Project → Import** that repo.
3. Framework Preset: **Other**. Leave Build Command & Output Directory empty, then click **Deploy**.
