# Version 1.2: imagery round 2 (unpublished theme)

- Seven set photos uploaded to Shopify Files as bts-r2-<set>.jpg. The old bts-<set>.jpg files are untouched, so the live theme and other themes don't change.
- Version 1.2 now uses the r2 photo first and falls back to the old one (snippets/set-visual.liquid, snippets/tile.liquid).
- Card crop focus changed in snippets/bundle-def.liquid (Trio, Night Ritual, Core Duo).
- White delivery badge on set photo cards (assets/base.css).
- Preview: https://qfj1gi-c9.myshopify.com/?preview_theme_id=168818671874
- Home page Night Ritual card: a photo chosen in the section settings used to override the set photo. The new bts-r2 photo now wins (snippets/bundle-card.liquid).
- Phone menu Full Ritual card: used the product's own photo; now uses bts-r2-the-full-ritual.jpg (sections/header.liquid).
- Phone and tablet set pages: the set photo now shows whole inside the gallery frame instead of a tall crop (assets/pdp-v2.css).
- Phone menu Full Ritual picture: 4:3 instead of a square crop (assets/bag-menu.css).
- Fix: the set-page phone rule moved from assets/pdp-v2.css to assets/base.css; pdp-v2.css is back to its original 425 lines. (The owner's phone showed the first set-page picture unstyled, a giant cleanser, right after pdp-v2.css was changed.)
