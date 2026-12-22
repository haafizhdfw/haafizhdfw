# harris.® presets

Lightroom preset shop (.XMP): Darkness (10 presets), Superia (11), Sunny Retro (10) and Crema (10), plus a Bundle with all four (41 presets).

- Visitors in **Indonesia** see Bahasa Indonesia, Rp25.000 (normally Rp59.000), checkout on **Lynk**.
- Everyone else sees English, $5 (normally $15), checkout on **Polar**.

## Structure

```
index.html        home page: hero, shop cards, gallery, install guide, contact
darkness.html     Darkness product page
superia.html      Superia product page
sunny-retro.html  Sunny Retro product page
crema.html        Crema product page
products.js       product data shared by all pages (texts, prices + store links per region, photos)
i18n.js           region detection + Indonesian text for the pages
voucher.js        voucher ticket (code PRST5, Indonesia only) shown for 30 minutes from a visitor's first visit
api/geo.js        Vercel function that tells the page which country the visitor is in
track.js          counts page views and clicks (shown in the separate dashboard project)
api/track.js      Vercel function that stores those counts (Upstash Redis)
product.css       styles for the product pages
product.js        builds the product pages from products.js
vercel.json       lets browsers keep photos for 7 days instead of downloading them again
img/
  hero-dk1.jpg … hero-dk4.jpg                (hero background panels)
  contact-dk1.jpg … contact-dk4.jpg          (contact section background panels)
  dk01.jpg … dk12.jpg                        (Darkness gallery & cover, 9:16)
  s01.jpg … s20.jpg                          (Superia gallery & cover, 9:16)
  sn01.jpg … sn14.jpg                        (Sunny Retro gallery & cover, 9:16)
  cr01.jpg … cr08.jpg                        (Crema gallery & cover, 9:16)
  t/                                         (small copies, 480 px wide, for grids and strips)
  dark-ba7-before.jpg … dark-ba12-after.jpg  (Darkness before/after sliders)
  sup-ba1-before.jpg … sup-ba6-after.jpg     (Superia before/after sliders)
  sunny-ba1 … sunny-ba6, crema-ba1 … crema-ba6  (-before.jpg / -after.jpg, same idea)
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

## View & click tracking

The website counts views and clicks; the numbers are shown in the **separate dashboard project** (folder `dashboard/`, its own repo and Vercel project). Both projects use the same Upstash database: this site writes, the dashboard reads.

What is counted (no personal data):
- **Views**: every page load (home and the four pack pages), plus unique visitors (a random id in the browser, `hd-vid`, only used to count each visitor once).
- **Clicks**: Buy (to Lynk / Polar, counted once per pack per visit, voucher claim included) and Detail per pack, WhatsApp / Email, voucher claims.
- Region comes from the page language (ID / EN); visits and buy clicks are also counted per country (from the IP, so it doesn't change with the language).
- Where a visit came from (Threads, Instagram, …, from `?utm_source=` or the referrer) is added to the checkout link as `utm_medium`, together with the visit's `utm_campaign`, so the dashboard can show which source a sale came from.

`api/track.js` only accepts events from this website's own pages, and at most 60 per minute from one connection.

Setup in Vercel (this website project): **Storage** → **Upstash for Redis** (free) → Create → Connect to this project → **Redeploy**. Without it the site works normally, it just doesn't count.

Skip your own visits: open `https://haafizhdfw.my.id/?notrack=1` once on each of your devices (`?notrack=0` undoes it).

## Bundle & "Coming soon"

The bundle (all four packs) is `window.BUNDLE` at the bottom of `products.js`. If a pack's `url` is empty, the buy button says "Coming soon" and the voucher and "left" ring are hidden.

New packs also have to be added in `track.js` (page name), `api/track.js` (`PAGES`, `KINDS`) and in the dashboard (`packOf` in `api/_lib.js`, `PACKS` in `index.html`).

## Editing products

Everything about a pack lives in `products.js`: name, `offers` (price, old price and store link for `id` and `en`), descriptions, preset names, cover photos, gallery and before/after pairs.

To add before/after photos to a pack, put `img/<name>-before.jpg` and `img/<name>-after.jpg` in `img/`, then add `{ img: '<name>', label: 'Street · Cafe' }` to that pack's `ba` list. The "Slide to see the difference" section appears automatically.

Grids, strips and thumbnails show the small copy in `img/t/` (same file name, 480 px wide, about 100 KB instead of 300–400 KB); the full photo only loads when a visitor opens it big. This keeps Vercel's Fast Data Transfer low. When you add a photo, also save a 480 px wide copy in `img/t/` (any image tool or squoosh.app). If you forget, the page shows the full photo instead, so nothing breaks.

Photos are kept in visitors' browsers for 7 days (`vercel.json`). If you replace a photo, give the new one a new file name; otherwise returning visitors can see the old one for up to a week.

To add a new pack, add an entry to `products.js` and copy `superia.html` to `<slug>.html`, changing `data-product="<slug>"` and the title/description.

## Publish

1. Create a new GitHub repo and upload all the files above plus the `img/` and `api/` folders (keep the folder structure; `api/` has `geo.js` and `track.js`).
2. In Vercel: **Add New → Project → Import** that repo.
3. Framework Preset: **Other**. Leave Build Command & Output Directory empty, then click **Deploy**.
