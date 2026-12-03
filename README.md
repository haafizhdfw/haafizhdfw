# harris.® presets

Website koleksi preset Lightroom (.XMP): 9 pack, 76 preset.

## Struktur

```
index.html
img/
  ba1-before.jpg … ba6-after.jpg   (slider before/after)
  g01.jpg … g30.jpg                (galeri & preview pack)
```

Ini website statis, jadi nggak perlu build, npm, atau framework.

## Publish

1. Buat repo baru di GitHub, lalu upload `index.html`, `README.md`, dan folder `img/` (struktur folder harus sama).
2. Di Vercel: **Add New → Project → Import** repo tadi.
3. Framework Preset: **Other**. Build Command & Output Directory dikosongin aja, lalu **Deploy**.
