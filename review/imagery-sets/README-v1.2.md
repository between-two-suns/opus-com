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

## Incident 2026-12-16 and fix
- The Shopify theme_bash tool worked on a stale copy of Version 1.2 (no set3-stage, older base.css, pdp-v2.css, header, bag-menu, bundle-card). Committing from it replaced newer files with older ones, so the set-page "RITUAL" stage lost its styling (giant cleanser on phones).
- Fixed by rebuilding from opus-build c0c6b99 (matches 1.2's untouched files by checksum), applying only the imagery changes (card-fixes-theme.patch), testing on an emulated iPhone, and uploading the 7 files with themeFilesUpsert. Checksums on 1.2 match the tested files.
- Do not use theme_bash/theme_commit on Version 1.2 again: it starts from the stale copy.
- snippets/tile.liquid on 1.2 is an orphan the stale copy recreated; nothing renders it.

## 2026-12-16: square set photos
- Seven square copies (bts-r2sq-<handle>.jpg, 1792x1792) in Shopify Files; sources in shopify-files-pack-square/.
- set-visual.liquid takes `square: true` and uses the square copy when present; pdp-bundle (set page gallery), bundle-bar (set offer thumbnail) and cart-line pass it.
- Tested on emulated iPhone 13 and a 1440px laptop, locally and on the real Version 1.2 preview. Live theme untouched.

## 2026-12-16: wide laptop cards and laptop menu
- bts-r2w-<handle>.jpg (2400x1600, 3:2) for the Full Ritual, Night Ritual and Trio, from the uncropped originals; set-visual serves them to laptop set cards (min-width 990px).
- mega-set-fig.liquid (laptop Shop menu) now uses bts-r2sq, then bts-r2, then the old photo.
- Tested locally and on the real Version 1.2 preview (laptop + emulated iPhone 13). Live theme untouched.

## 2026-12-16: Stock up row on the Sets page
- templates/page.sets.json: new "stockups" section (type bundles) after the sets, with SPF Stock-Up and Serum Stock-Up.
- sections/bundles.liquid: a section whose first block is a stock-up gets the short heading from the existing locale key bundles.stock_heading (English "Stock up", Arabic present), no intro text, id "stock-up".
- Tested locally and on the real Version 1.2 preview, English and Arabic, laptop and emulated iPhone 13. Live theme untouched.
