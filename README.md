# harris.® presets

Lightroom preset shop (.XMP): Darkness (9 presets) and Superia (11 presets), $5 per pack. Checkout is handled on Lynk.

## Structure

```
index.html
img/
  hero1.jpg … hero4.jpg            (hero background panels)
  ba1-before.jpg … ba6-after.jpg   (before/after sliders)
  g01.jpg … g30.jpg                (gallery & product covers)
```

This is a static site, so there's no build step, npm, or framework.

## Editing products

Products live in the `PRODUCTS` array inside `index.html` (name, Lynk URL, price, old price, description, preset names, cover photos). Add an entry there to add a new pack.

## Publish

1. Create a new GitHub repo and upload `index.html`, `README.md`, and the `img/` folder (keep the folder structure).
2. In Vercel: **Add New → Project → Import** that repo.
3. Framework Preset: **Other**. Leave Build Command & Output Directory empty, then click **Deploy**.
