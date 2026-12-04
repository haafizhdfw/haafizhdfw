# harris.® presets

Lightroom preset shop (.XMP): Darkness (9 presets) and Superia (11 presets).

- Visitors in **Indonesia** see Bahasa Indonesia, Rp25.000 (normally Rp59.000), checkout on **Lynk**.
- Everyone else sees English, $5 (normally $10), checkout on **Gumroad**.

## Structure

```
index.html        home page: hero, shop cards, gallery, install guide, contact
darkness.html     Darkness product page
superia.html      Superia product page
products.js       product data shared by all pages (texts, prices + store links per region, photos)
i18n.js           region detection + Indonesian text for the pages
voucher.js        voucher ticket (code PRST5, Indonesia only) shown for 30 minutes from a visitor's first visit
api/geo.js        Vercel function that tells the page which country the visitor is in
product.css       styles for the product pages
product.js        builds the product pages from products.js
img/
  hero1.jpg … hero4.jpg                      (hero background panels)
  contact1.jpg … contact4.jpg                (contact section background panels)
  d01.jpg … d19.jpg                          (Darkness gallery & cover, 9:16)
  s01.jpg … s20.jpg                          (Superia gallery & cover, 9:16)
  dark-ba1-before.jpg … dark-ba6-after.jpg   (Darkness before/after sliders)
  sup-ba1-before.jpg … sup-ba6-after.jpg     (Superia before/after sliders)
```

This is a static site, so there's no build step, npm, or framework.

## Region & language

1. The EN / ID switch in the menu wins (remembered on that device).
2. Otherwise the country comes from the visitor's IP via `/api/geo` (Vercel adds the `x-vercel-ip-country` header).
3. If that fails (for example when opening the files locally), the device time zone / language is used.

English text is written in the HTML; Indonesian text is in `i18n.js` (matched by `data-i18n="key"`) and in `products.js` / `product.js` as `{ en, id }` pairs.

## Voucher (Indonesia only)

`voucher.js` shows the code `PRST5` as a ticket on the shop cards and product pages, **only for Indonesian visitors (Lynk)**. The 30-minute countdown starts the first time a browser opens the site and continues across pages and reloads; after that the ticket disappears. Change `CODE` / `MINUTES` at the top of `voucher.js`. The code must also exist as a discount code in Lynk.

## "Available" badge

Each pack in `products.js` has `slots: 5`. That number is shown as "Tersedia 5" / "Available 5" with a red 1/4 ring. Update it yourself after a sale (5 → 4 → …); `0` shows "Habis" / "Sold out".

## Editing products

Everything about a pack lives in `products.js`: name, `offers` (price, old price and store link for `id` and `en`), descriptions, preset names, cover photos, gallery and before/after pairs.

To add before/after photos to a pack, put `img/<name>-before.jpg` and `img/<name>-after.jpg` in `img/`, then add `{ img: '<name>', label: 'Street · Cafe' }` to that pack's `ba` list. The "Slide to see the difference" section appears automatically.

To add a new pack, add an entry to `products.js` and copy `superia.html` to `<slug>.html`, changing `data-product="<slug>"` and the title/description.

## Publish

1. Create a new GitHub repo and upload all the files above plus the `img/` and `api/` folders (keep the folder structure).
2. In Vercel: **Add New → Project → Import** that repo.
3. Framework Preset: **Other**. Leave Build Command & Output Directory empty, then click **Deploy**.
