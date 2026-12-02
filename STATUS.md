# STATUS — Between Two Suns (Opus build)

> New session? Read **CLAUDE.md** first (handover: rules, copy system, next steps).

_Updated: 2026-11-17_

## Current build state
Full OS 2.0 theme is built and deployed to an **unpublished** staging theme, with store content (metafields, metaobjects, pages, Arabic translations) wired up. QA on the local preview is green. Real-storefront visual verification is still outstanding: the build sandbox cannot reach `*.myshopify.com`.

| | |
|---|---|
| **Staging preview URL** | https://qfj1gi-c9.myshopify.com/?preview_theme_id=167112540418 (store password required; or Online Store → Themes → "BTS Store — Version 1.1 (fixes, in progress)" → Preview) |
| **Version 1.2 (new copy)** | `BTS Store — Version 1.2 (new copy)` · `gid://shopify/OnlineStoreTheme/168818671874` · UNPUBLISHED · preview https://qfj1gi-c9.myshopify.com/?preview_theme_id=168818671874 (duplicate of 1.1 + the new copy, DECISIONS 298). All new work goes here. |
| **About page (DECISIONS 318–332)** | New About page is live on Version 1.2's `/pages/about` (hero "Every sun sets.", texture routine, Made in Egypt + postmark, the master's principles, close). Demo templates page.about3–6 to delete before launch. |
| Theme | `BTS Store — Version 1.1 (fixes, in progress)` (was "BTS Opus — staging") · `gid://shopify/OnlineStoreTheme/167112540418` · UNPUBLISHED |
| Live theme | Horizon (MAIN): **untouched** (store-level: Arabic published 2026-10-18 with owner approval) · `templates/index.json` MD5 `c828067cbc7ea00ac09f4927419385ce` (2026-10-18) |
| Repo / branch | `between-two-suns/opus-com` · `opus-build` |
| Last commit | see `git log -1 origin/opus-build` (pushed; GitHub access restored) |

## Later (owner parked, 2026-11-18)
- Arabic read-aloud test with 3–5 target customers (home + one product page); then rewrite what makes them pause.
- ICI confirmations: claims sheet, "lasts about" figures, shipping/returns text, founder quote, cash-order refund method.
- **Shipping & Returns (DECISIONS 398–399):** copy and policy text done in EN + AR, with the owner's answers. Still open: how remote delivery areas are defined (owner to come back).
- **Round A system copy (DECISIONS 400):** bag, popup, newsletter, footer done on 1.2 (EN + AR). Round B (account, search, sets, 404, password, gift card) done on 1.2 (DECISIONS 419); Arabic email label is "البريد الإلكتروني" with stacked fields where narrow. Ingredient glossary final copy live (DECISIONS 422; review/glossary/glossary-final.md); ICI questions listed at its end. WELCOME75 is once per customer, not limited to first orders: owner to decide if that matters.
- **Search (DECISIONS 426):** theme search map (snippets/search-intent.liquid) gives the right products in the right order in EN + AR, search page and drop-down (Arabic drop-down fixed: Shopify refuses Arabic suggestions, theme falls back to /ar/search). 37/37 test searches pass. Add new words to the map from the "searches with no results" report after launch. Launch checklist: review/launch/launch-checklist.md.
- **Pre-launch (DECISIONS 424):** audit 8.5/10 (review/audit-1201/audit.md). Set descriptions + page search text live (DECISIONS 425, review/set-desc/completion-report.md). Waiting for the owner: shipping rates; Search & Discovery synonyms; send ICI the sheet (review/ici/ici-confirmation-sheet.md). Launch-day clean-up list is in the audit.
- **Design pass (DECISIONS 401–404):** welcome card, bag switch-to-set card and site-wide Arabic line spacing are on 1.2. Audit tool: `node tools/qa/ar-type-audit.mjs`.
- **About top (DECISIONS 405–406):** campaign artwork card with "Made for US." on 1.2. Images in Content → Files (bts-about-woman-*). Optional next: a scroll-in entrance for the card.
- **Sign-in page (DECISIONS 415–416):** full-height blue-sky photo + the Daily Defense pack, one calm form column; "Your routine, one tap away." on 1.2. Photo is a setting on the Account page (Customize → Account → Sign-in photo).
- **Owner approved (DECISIONS 397):** About, Ingredients, Creators and Find your routine on Version 1.2. Before launch also delete the demo templates page.creators2–creators7 and confirm the rights to the creator photo (bts-creative-lab-creator-cutout.png).
- Version 1.2 is fully in sync with the repo (DECISIONS 378); the new About page is the real /pages/about there. Before launch, delete the demo templates page.about2–about12 (Online Store → Themes → Version 1.2 → ⋯ → Edit code).
- ICI, Find your routine (DECISIONS 392): the "Why this?" lines use the pack claims (Removes oil / Controls oil / Evens skin tone / Hydrates / Strengthens skin barrier); still to confirm: "the look of dark spots" for the serum, "helps strengthen the skin barrier" for ceramides + cholesterol + squalane, sodium hyaluronate in serum and cream, broad-spectrum (left out until confirmed), reapply wording "especially when you're out in the sun".
- ICI, Ingredients page (DECISIONS 377): serum skin type; final sunscreen filters + SPF 50+ / broad-spectrum test; no-white-cast wording; ceramides + Sodium Hyaluronate on final INCI; no Bisabolol sourcing claim.
- Optional: re-save the home SEO title with "in Egypt" (Online Store → Preferences).

## Editor audit (2026-11-18, owner: "anyone can edit anything, for all pages")
- 18 settings-group / section names show as "Name" (placeholder strings in locales/en.default.schema.json).
- Of 63 sections in use, ~40 have no editable text at all (copy lives in locales; e.g. the home hero has 0 settings,
  product page head 0, routine finder 46 locked strings). DONE on Version 1.2 (DECISIONS 303–306): every page's text is
  editable, empty = built-in EN/AR; per-product "Website ·" fields in Products. Tools: tools/editor/*.py.

## Restore points (revert here if needed)
| Date | Shopify theme (unpublished, untouched copy) | Git commit on `opus-build` |
|---|---|---|
| 2026-11-17, **BTS Store — Version 1.1**: the approved site before the new copy (kept as is; Version 1.2 is the copy of it with the new text) | `BTS Store — Version 1.1 (fixes, in progress)` · `gid://shopify/OnlineStoreTheme/167112540418` | `e50a3b8` |
| 2026-10-26, **BTS Store — Version 1.0**: the site as audited, before the audit fixes | `BTS Store — Version 1.0` · `gid://shopify/OnlineStoreTheme/167875215618` (248 files, copied from staging) | `099ed58` |
| 2026-10-18, before shipping the orbs hero + routine module | `snapshot 2026-10-18 before orbs ship` · `gid://shopify/OnlineStoreTheme/167562281218` | `1d0f79a` |
| 2026-10-16, v3 rated 7 by owner, before loop 5 | `BTS Opus — snapshot 2026-10-16 (v3, rated 7, before loop 5)` · `gid://shopify/OnlineStoreTheme/167493992706` | `42678d6` |
| 2026-10-16, before the v3 redesign loop | `BTS Opus — snapshot 2026-10-16 (before redesign loop)` · `gid://shopify/OnlineStoreTheme/167484195074` | `8ed2427` |
| 2026-10-15, before photos | `BTS Opus — snapshot 2026-10-15 (before photos)` · `gid://shopify/OnlineStoreTheme/167479836930` | `ee84c34` (product media: `content/store-snapshots/2026-10-15-media-before-photos.json`) |
| 2026-10-12, after pass 2 / before pricing, WELCOME75 card and creators page | `BTS Opus — snapshot (pass 2, before pricing)` · `gid://shopify/OnlineStoreTheme/167347749122` | `e289f09` (store data: `content/store-snapshots/2026-10-12-products-before-pricing.json`) |
| 2026-10-12, after pass 1 / before pass 2 | `BTS Opus — snapshot 2026-10-12 (pass 1, before pass 2)` · `gid://shopify/OnlineStoreTheme/167328219394` | `eed0b31` |
| 2026-10-11, before the award redesign | `BTS Opus — snapshot 2026-10-11 (pre-redesign)` · `gid://shopify/OnlineStoreTheme/167303545090` (MD5-identical to staging at that point) | `5e78baf` |

To revert the site: in Shopify, preview or rename that snapshot theme (or copy its files back to staging); in code, `git checkout 5e78baf -- theme/`. Never published.

## Version 1.1 (in progress on staging, from 2026-10-26)
- **Home copy round (DECISIONS 333, staging):** owner reworked the home lines one by one after real-reader feedback (hero line, routine heading, cleanser/serum/sunscreen lines, sets section). Rule: say it the way she'd say it to a friend. Set-card lines done (DECISIONS 334). Ingredients heading kept; story band done (DECISIONS 336). FAQ answers done (DECISIONS 337). Home page copy round finished. All four product pages done (DECISIONS 339–342). Sets page (343), set pages (344), Shop all (345), FAQ (346), Contact kept (347), Climate (348) done. Next: Ingredients, routine finder., FAQ, Contact, Climate, Ingredients, routine finder. About page: spacing check flags the moving hero title and a 78px gap (known).
- **Copy (2026-11-17, DECISIONS 294–296):** the owner's copy master is the source of truth (content/copy-master.md). The whole theme is now in the new voice (EN + feminine Egyptian Arabic) and committed. **Restore point: commit `e50a3b8`; staging Version 1.1 (167112540418) stays untouched.** **Done (DECISIONS 298):** Version 1.2 (168818671874) created by duplicating 1.1, the 22 changed files deployed and checksum-verified. Owner approved 1.2. **PDP gallery photos (DECISIONS 310):** laptops show widened copies (`<photo>-4x3.jpg` in Files, backgrounds generated at the sides, original untouched); phones show the originals. Next shoot: landscape versions of the application and set photos. Five scene photos redone one-sided after owner review (DECISIONS 311); cleanser back photo now on the product. Set pages now match product pages (DECISIONS 311–312); new set first photo (313–314); compare cards and menu use each set's real photo (315). Every AI set photo must be checked word for word against the real packs. Store-side copy done (DECISIONS 300): Arabic emails, page titles, SEO for products and pages, glossary. Still open: the serum Arabic step label (owner yes needed) and the home page SEO title/description (owner, Online Store → Preferences). Earlier list of store-side items (page titles, SEO, serum Arabic step label, glossary descriptions, Arabic email translations). After that: the owner's native read-aloud with 3–5 target customers.
- Audit: `BETWEEN TWO SUNS · 10/10 audit` (Claude doc) — scorecard, what repeats, the big moves, conversion, page by page, order of work.
- Round 1 fixes shipped to staging (DECISIONS 209): real set names in build-your-own, no empty reviews line, page headings (skin check, Routines), Creators email-only, Journal link hidden until a story, no Arabic font on English pages.
- Round 2 speed shipped to staging (DECISIONS 210): Home 5.0 → 3.0 s, Ingredients 5.3 → 2.5 s, Sets 3.7 → 2.6 s, Climate 4.3 → 3.5 s, The Full Ritual 2.8 → 1.9 s (strict slow-4G phone test). Still over 2.5 s: Home, Arabic home, Climate, Routines. Options: one sphere on the home hero on phones, a lighter first climate photo, the single-sun Routines hero.
- Day/night decision (doc "BTS · Day and night: what replaces it"); owner's rule: at most one interaction per page. Round 3 shipped to staging (DECISIONS 211): routine finder demo `/pages/routines?view=finder`, press to pour demo `/products/<single>?view=pour`, Home sets as one recommendation, set pages without the Morning/Night switch. Owner (DECISIONS 212): press to pour, one-set Home and the switch-less set page reverted to Version 1.0; finder demo fixed for phones (intro gap to the FAQ tightened, DECISIONS 213; no packs once started on phones, DECISIONS 214; rebuilt as a 3-question, no-dead-end quiz, DECISIONS 215; label-based rules, type first, full-screen app mode, DECISIONS 216; design round + "choose any" Q3 with a prescription-skincare note, DECISIONS 219, 221; **the finder is now the real Routines page, DECISIONS 222**; mini-packs demo at ?mini=1, off by default; ICI to see the rule changes and the prescription-skincare note; the separate Skin check is retired (menu item removed, every quiz link opens the finder, "Why this?" added to the result; DECISIONS 223). Owner's call: unpublish or redirect the old /pages/skin-check.
- Creators (DECISIONS 224, 225): page rebuilt (site title style, tighter spacing, one timeline, idea cards for reviews, routines, close-ups, reels and unboxing, stepped application, pinned Apply bar, new FAQ) and a private creator kit at /pages/creators?view=creator-kit. Offer: free products chosen by skin and channel, 10% follower code, 10% commission, more for creators who keep posting. Owner's call: parcel insert card design, Shopify Collabs, real unit costs.
- Round 255–257 (staging): hero spheres back to the old texture with the one big green drop removed (Files: orb-green-v4.png + orb-blue.png; orb-*-v3.png and tools/render-orbs3.py unused); "Ask us" removed from the buy card; product photo keeps one height on scroll; buy area lighter (label hidden on screen, lighter chips, no COD chip in the payment row, quiz unchanged). **Help pages demo** at `/pages/shipping?view=help` and `/pages/returns?view=help` (step overlap on phones fixed, DECISIONS 257). Owner approved: both pages now use the "help" template (2026-10-28), so `/pages/shipping` and `/pages/returns` show it on staging; the live theme (Horizon) has no such template and still shows them as before.
- Round 258 (staging): "For" leads the product/set chips (ticks removed); Shipping page without "How it works" and with leads that don't repeat the cards; **cash on delivery switched on in the theme** (the payment method is active in Shopify, owner confirmed). Creators section: shown on the home page with stand-ins while design/copy are reviewed (DECISIONS 259); **before launch switch off "Show on the storefront before then"** (Customize → Home → Creators), then it stays hidden until 3 real Creator posts exist.
- Round 260 (staging): "Best for" line above the product/set chips (owner's pick of 4 options); **step names are now Cleanse · Treat · Moisturize · Protect / تنظيف · سيروم · ترطيب · حماية** for tabs and copy (product field bts.step_label + EN/AR copy); the big word on the product photos stays the brand word Reset · Clarity · Barrier · Defense / تنظيف · صفاء · ترطيب · حماية (DECISIONS 262); ICI to approve "Treat".
- **White background (DECISIONS 278–279):** the site is white on staging (cards and alternate sections in a very light grey #F4F5F6). Checkout still ivory: switch it to white with the owner's approval. Unused on staging, delete in admin → Edit code: assets/white-demo.css (with the six files listed under Set pages).
- **Set pages (DECISIONS 276–277):** new set design is the normal set page on staging (brand-face headings, textures band, one-line "Best for", delivery dates, stars across the products inside, packs pictures on set cards); single product pages unchanged (owner preferred them). Unused on staging, delete in admin → Edit code: templates/product.demo.json, sections/pdp-break.liquid, assets/pdp-demo.css, assets/demo.css, assets/demo.js, snippets/demo-set-stage.liquid.
- **Account (DECISIONS 273):** new branded account page at /pages/account on staging: our sign-in (email pre-filled into Shopify's 6-digit-code sign-in, back to our page after) and, signed in, routine / reorder / orders / details. The header account icon and the phone menu open it (DECISIONS 275); "Sign in with Shop" is off (owner), so Shopify's step is just the email and an arrow.
- **Bag & navigation (DECISIONS 263–271):** the new bag and menus are now the normal site on staging (no demo switch any more): editorial laptop Shop menu (big names, photo panel, set-page pictures), phone menu in the tall face with Shop opening in place, one-total bag, empty bag with the routine, "Our pick", Arabic set names, add-to-bag throws only the bottle. Laptop Shop menu opening motion is on staging for the owner to judge (DECISIONS 272: one block at the end of assets/bag-menu.css; delete it to go back). Unused on staging: assets/demo.css, assets/demo.js, snippets/demo-set-stage.liquid (delete in admin).
- **Award audit (2026-11-08) and round 280–282 (staging):** one page-title style (tall caps on every page title), home headline shown on the first frame and lighter home loading (home 84 → 92 locally), the last ivory colours removed (About sky, welcome card, page tops). Round 283–285 (staging): page tops with text beside the title on laptop, accessibility fixes (axe clean, Lighthouse 100), no welcome card on product pages. Waiting on the owner: content to finish before launch (item 4), shorter home and climate pages (item 5, parked), checkout to white.
- **Parked (owner, revisit later):** an Arabic display font for titles and product names. Free candidates compared: Reem Kufi (recommended: tall, narrow, geometric), Lalezar (bolder); current Alexandria is wide.
- **Order emails (292): installed** (order confirmation, shipping confirmation, delivered; English + Arabic). Source in `notifications/`; edit via tools/notifications/build.mjs. Owner to upload the new logo tile (`notifications/bts-email-logo.png`, 156 px).
- **Live climate demo (288) rejected and removed (289);** unused on staging, delete in admin → Edit code: assets/climate-live.js.
- **Finish pass (DECISIONS 286–287, staging):** design tokens (text 12–28px, spacing in 4px steps), set and product cards with air under the picture, shadows no longer cut in swipe rows, buy options aligned, quiet search title, one field style, climate cards, empty bag, phone footer, no text under 12px. QA: `node qa/finish.mjs` and `node qa/spacing.mjs` (both pass). Not yet moved onto the tokens: the rest of the site's 40+ text sizes (next finish batches).
- **Motion fixes (DECISIONS 290–291, staging):** failed adds call the pack back, quicker "Added", throw stays on screen, "Added" card over the photo on laptop product pages, phone welcome offer as a slim tab, home sections rise in, "Four steps" heading arrives with the cleanser on phones. **About hero not changed on staging:** a first redesign is on the demo theme `168509309186` (branch `claude/motion-fixes-demo`), rejected by the owner as still not right; new concepts pending.
- **Copy audit (DECISIONS 293):** full-site doc https://claude.ai/artifact/M5GnBfC1rFY1eRXfLv1hUF, waiting on the owner's "Your call" column and ICI's claims answers; then demo → staging. Parked: creator videos in desktop Safari (owner to open the home page with `&videocheck` in desktop Safari and send the label text).

## Shipped to staging 2026-10-18
- Home hero is now **Orbs** (`hero-orbs`), followed by Four steps. Earlier heroes are still available at `?view=hero|light|sun|system|orbsa`.
- `/pages/routines` opens with the **first sun / second sun** routine module (`hero-routine`); everything below it is unchanged.
- Publishing live is the owner's step in Shopify admin.

## Shipped to staging 2026-10-19
- **Bag redesign** (DECISIONS 160): the bag page has a routine board (missing steps, one-tap add), refined lines, a sticky summary with free delivery, "You save", a tucked-away note, Check out with the total, assurances, and a pinned checkout on phones. The drawer gets the same lines and button, plus "View full bag".
- **Checkout branding** (DECISIONS 161): the brand logo, ivory/white/ink colours and Figtree are **live on the checkout** (owner approved on 2026-10-19). The same settings are also on the draft profile "My Store configuration".
- **Sets** (DECISIONS 162): The Full Ritual is the BTS Pick and is offered on every product page. The Day Ritual is now **The Clear & Protect Trio** (`/products/the-clear-protect-trio`; the old URL redirects).
- **Home sets section** (DECISIONS 163–165): The Full Ritual (morning and night) beside The Night Ritual (evenings). The bag offers the honest switch to The Full Ritual when a three-step set is in it.

## Shipped to staging 2026-10-20
- Judge.me reviews: product and set pages (badge hidden at 0, widget empty state in brand), home carousel appears only once real reviews exist (DECISIONS 167). Owner: enable gifted-review disclosure and Arabic in Judge.me.
- Delivery fees, remote fees and estimates are theme settings feeding the FAQ; COD answer appears only when COD is switched on; ICI-pending FAQs are hidden until answered; unverified claim badges are held (DECISIONS 169). Owner: set Shopify shipping rates to match.
- Skin check live on staging at `/pages/skin-check`, in the menu and linked from sets and product pages (DECISIONS 172); ICI sign-off still needed before public launch; sensitive-skin and pregnancy FAQs answered; claims switch per product (DECISIONS 171). Morning-to-night concept dropped by owner (demo stays unlinked).
- Shipping and Returns pages hold the owner's policies in English and Arabic (DECISIONS 177–178). Night Ritual photo leads its product page; favicon PNGs added. Contact hours, legal name/address in footer, offer bar wording as approved, PayPal icon hidden. Shopify shipping rates (flat EGP 118, international EGP 980) still don't match the site: owner to change.
- **New product and set page design live on staging for all 11 products and sets** (DECISIONS 181–190). Payment badge design preview is ON for testing (owner, DECISIONS 188); **switch `preview_payments` off in templates/product.json before launch.** **Also before launch: remove the temporary "Scan your pack ★" link from the footer (sections/footer.liquid, DECISIONS 227).** **And remove the temporary `?videocheck` label in sections/creators-reel.liquid (DECISIONS 254).** **Help pages demo (DECISIONS 256):** /pages/shipping?view=help and /pages/returns?view=help; once approved, set both pages to the "help" template in admin (or make it the default page template). **Old sphere files** orb-green.png / orb-blue.png stay in Files for the Version 1.0 snapshot; staging uses the -v3 files (DECISIONS 255). **Open (parked by the owner): creator videos don't play in the owner's desktop Safari, not even full screen.** Checked fine on our side: standard H.264 file, correct byte-range replies, index at the start of the file, plays in Chrome. Next: the owner opens the raw video URL in that Safari (if it fails there too, it's that Mac's Safari) and sends the `?videocheck` label's text. **Waiting on photos (DECISIONS 239):** Clear & Protect Trio, Clear & Protect Duo, SPF Stock-Up, Serum Stock-Up at 3000 × 2250 (4:3), uploaded to Files as bts-<set handle>.jpg; they replace the striped placeholder automatically. **Waiting on the owner:** new set-card copy lines (EN/AR). Speed (iPhone, slow 4G): product main photo 2.0 s, set first photo 2.7 s. Analytics events ready (bts_*), waiting for GA4/Meta. Leftover staging templates product.v2.json / product.set2.json can be deleted in admin. Also unused on staging: templates/index.dusk.json and sections/day-light.liquid (rejected home demo, DECISIONS 235); snippets/tile.liquid, assets/tile.css, templates/index.tiles.json, templates/page.setstiles.json (rejected card demo, DECISIONS 238). Also templates/collection.deep.json (button demo, now the real design, DECISIONS 243). Also sections/promises.liquid and sections/reviews-showcase.liquid (removed, DECISIONS 248). **Reviews (DECISIONS 248):** the 16 test reviews in Judge.me must be deleted before launch; translate Judge.me's button labels to Arabic in Judge.me settings. **Creators section** is on the staging home page (DECISIONS 250; stand-in tiles with a "Design preview" label until real posts exist: add real posts or remove the stand-ins before launch); templates/index.trust.json can be deleted in admin; add real posts in admin → Content → Metaobjects → Creator post, then delete the stand-in clips bts-standin-serum.mp4 / bts-standin-barrier.mp4 from Files. **Spacing:** run `node qa/spacing.mjs` (and `LOC=/ar`) and `node qa/finish.mjs` with the local preview after layout changes.
- Language switch is a direct link to `/ar/…` (works on preview share links, DECISIONS 176). Repo and staging match file for file.
- Morning-to-night demo at `/?view=day` for owner review; home unchanged (DECISIONS 168). Vanity photos need label-correct versions before any live use.

## Complete
- Research + strategy: `RESEARCH.md`, `UX_STRATEGY.md`
- Design system (`base.css`), exact brand vectors, subset fonts (EN ≈ 33 KB, AR +31 KB)
- **Signature 1:** "The Space Between" hero (split headline, bottles in the gap, scroll-parting suns; CSS scroll-timeline + JS fallback; reduced-motion safe)
- **Signature 2:** "Today's Skin Forecast" (AM/PM + conditions → ambient light, key steps, "why today" from pack copy, one-tap add of chosen steps)
- Home (layout pass 2: one-row concern chips, 3×2 ingredient grid, feature card when the journal has a single story): hero, forecast ticker, concern finder, routine grid + full-routine bundle, climate conditions, forecast, ingredient spotlight, facts, journal teaser
- PDP (metafield-driven, all 4 products): gallery with studio cutout slide, step tag, pack pill, benefit, price/ATC, facts, claims, texture, 6 collapsed sections (what / ingredients / how / who / INCI / caution + legal), sticky ATC, routine position + complete-the-routine, FAQ, Product + Breadcrumb JSON-LD
- Collection with concern filter; search + predictive search; cart drawer (routine progress + missing-step upsell) + cart page
- **Ingredient glossary:** key ingredients + **every ingredient A–Z (all 55 INCI names)** with function, plain-language role (EN/AR), products, search + per-product filter; every INCI name on PDPs links to its entry
- Story rows (About, Climate) use the real packshots where the story is about a product (editor setting "Visual")
- Pages: routines (forecast + AM/PM routines), ingredient glossary, climate, about, FAQ (FAQPage schema), contact, **/pages/scan** (the one pack QR's landing: tap your pack → how to use, complete your routine, reorder, ingredients, finder; `?p=<handle>` deep link; in the footer as "Scan your pack ★" until launch only; print the QR as `yourdomain.com/scan` with a URL redirect, DECISIONS 226), shipping/returns placeholders, journal + article, 404, password, gift card, customer accounts
- EN + AR locales (natural MSA, gender-neutral), full RTL via logical properties, Arabic typography rules
- Store: 23 `bts.*` metafield defs + values, `bts_ingredient` metaobject (9 key), `bts_inci` metaobject (55, EN + AR), pages, blog, Arabic translations (unpublished language)
- **Bundles & offers (2026-10-06):** five curated sets (Full Routine, Evening, Oil-Control Duo, Day Shield Duo, Everyday Starter) on home + new **/pages/sets** ("Sets" in header/footer); **Build-your-routine** builder (tap bottles onto a shelf between the suns; live total, next-saving nudge, one-tap add); cart drawer/page **mix & match tier steps** + **free-delivery progress**; optional **WhatsApp chat** button. All offers are theme settings (Theme settings → Offers) that are **0/blank = hidden** and must mirror a real Shopify discount/shipping rate
- **Redesign pass 1 (2026-10-11, after owner feedback "not award level, blacks too rough"):** soft night-ink (#20233A) replaces near-black everywhere; primary buttons carry two suns (warm/cool glow that swells on hover); pastel announcement bar; **pinned "one day, four steps" routine stage** on home (sun travels its arc, each bottle takes the centre in its colour, add from the stage, dots + keyboard jump); **climate lab** replaces the black climate block (8 conditions set the weather on a sticky stage: glare, smog, dust, droplets, heat haze, air-con airflow, split); **time-of-day page tones** (page colour drifts dawn → day → aqua → lilac → sand as you scroll); **dusk footer** with two setting suns; **sunlight cursor** + "View" label (desktop); **product-coloured PDPs** (page takes the product colour, step word + sun on the routine arc behind the pack, frosted buy box, tilt); set cards tinted with their steps' colours
- **Pass 2 (2026-10-12, owner feedback: "flawless, smoother, mobile-first app feel, sticky buy, recommendations, more of our icon, climate not overkill"):**
  - Routine stage rebuilt on the browser scroll timeline (no JS lag) with a rest on each product and a gentle settle when you stop between two; no blur; dock-aware on mobile
  - **App dock** on phones/tablets: Shop · Routine · brand mark (Home) · Search · Bag; on product pages it hands its place to a **buy bar in the product's deep colour** whenever the main Add button is out of view
  - **Add to bag:** the bottle flies into the bag, the brand mark's two arcs close around it, then the bag opens; on phones the bag is a **bottom sheet** with swipeable **"Complete your routine"** cards
  - **Product pages:** 01–04 routine tabs, the step word huge in product colour, tilted pack on a generated texture (foam / droplets / cream / sand; no product in it), **label callouts** drawn from the pack's own benefit words, **"Made for"** climate chips (forecast mapping)
  - **Home:** hero framed by the brand mark's arcs (parting on scroll); **compact climate switch** (5 icons → stage weather, lifts the steps that matter, "Add these N steps" at real summed prices) replaces the long climate lab (lab stays on /pages/climate); **facts band** with real numbers (04 · 55 · 50+ · mark)
  - **Warm ivory** base (#F5F1EA), deep product-colour buttons (same hue, fixed lightness for ≥ 4.5:1), brand mark in loading states and the announcement bar
- **Micro-interactions:** 3D tilt on product/set media (fine pointers), magnetic primary CTAs, "✓ Added" button state, cart badge bump; all off for reduced motion and touch
- **Pricing & offers (2026-10-12, owner's Pricing & Offers spec):** real prices + SKUs on the 4 singles; **7 Shopify-native bundles** (Full / Day / Night Ritual, Clear & Protect Duo, Core Duo, SPF and Serum Stock-Up) with compare-at = singles total; collections singles/duos/rituals/stock-up; **WELCOME75** discount. Theme: EGP format ("EGP 1,349" / "1,349 ج.م"), bundle cards everywhere (home, Sets, collections, routines, bundle product pages with a packs stage), Day Ritual offer on every single product page + Stock-Up on serum/SPF, pickers add the matching bundle, bag upgrade duo → Day Ritual when it unlocks free delivery, quantity limits 5/3, free-delivery line in the announcement bar, **WELCOME75 sign-up card** (shared code revealed after sign-up)
- **Creators page** `/pages/creators` ("Show us your weather"): phone-frame reels of the real bottles in sun / AC / dust / humidity, honest offer (routine; personal 10% code; commission or paid collabs agreed one-to-one; credited features with permission), how it works, content ideas, rules, application form, creator FAQ. EN + AR; footer link
- **Photos (2026-10-15):** owner's approved images on the site: product galleries (front, in use, texture, angle, back, in hand), card hover, climate switch scenes, routine portraits on product pages, About/Climate story photos, creators reels, bundle images (Full / Night / Core). See DECISIONS 82–86 for the asset triage (what's used, what to stop, what to fix)
- **Redesign v3 (2026-10-16, deployed to staging):** flat, colour-true system; mint footer; floating pill nav; colour-block hero with shoppable panels; pack-colour add-to-bag buttons and buy bar; add-to-bag moment; set pages that explain contents, order and saving; product-specific FAQ; shop = products then sets; sets page with photo-tile builder; climate page as "A day between two suns"; benefit-first ingredients. See DECISIONS 87–102
- **Loop 5 (2026-10-16):** owner review fixes (see DECISIONS 104–122): full-screen colour-band hero, set pictures without pack templates, ingredients benefit-first, FAQ hub + per-page FAQs, new contact, account and bag designs, mega menu fixed. Checked at 390 / 768 / 1024 / 1440 in EN and AR
- **Hero preview (2026-10-17, staging only at `/?view=hero`):** "Hand-off": the four steps in front of the headline; scrolling, the cleanser glides into the unchanged "Four steps" section as it rises. Live home hero unchanged until the owner approves. See DECISIONS 133
- **)( system preview (2026-10-17, staging only at `/?view=system`):** the hand-off hero, "Four steps", then "A day between two suns": photos framed by the mark, the mark as the transition between chapters and as the progress marker. See DECISIONS 134
- **Two suns hero preview (2026-10-17, staging only at `/?view=light`):** the hand-off lit by two suns, with two coloured shadows per pack that follow the pointer, a sunrise entrance, then the same hand-off. See DECISIONS 135
- **Hero options (2026-10-18, staging only):** `/?view=orbs` (hand-off framed by two tactile spheres that slide out on scroll) and `/?view=sun` (the real-sun line-up photo with current labels put back in; headline in the sky behind the packs). See DECISIONS 136–138
- **Orbs chosen and polished (2026-10-18, staging only at `/?view=orbs`; first version at `/?view=orbsa`):** header-height fix, smoother load, rolling spheres with fixed light, dew glint, bounce light on the packs, pointer depth, ordered landing; short-phone spacing fix in Four steps. See DECISIONS 139–140
- **Orbs smoothness pass (2026-10-18):** lean hand-off engine (measure on layout change, transforms only per frame), overlapping hand-over, less idle motion, no blend modes. See DECISIONS 141
- **Real-store check (2026-10-16):** 22 routes × 390/1440 and 16 routes × 390/768/1024/1440 on the staging theme: no Liquid errors, missing translations, overflow or JS errors (after the fixes in DECISIONS 123–125)
- QA tooling: preview harness, Theme Check, 272 flow tests, axe, Lighthouse scripts (see `QA.md`)

## Shipped to staging 2026-10-25
- **About page** (DECISIONS 193–203), now the staging About template at `/pages/about` (was a demo at `?view=about2`): the name as time (today's sun to tomorrow's), the routine on one counter (morning/night), made in Egypt, a founder note slot (hidden until written), "What we won't do" (lilac), "Until the next sun". Round 2 (DECISIONS 194): the home page's sage and periwinkle spheres as the two suns, an arc with one counting clock instead of the hour ruler, brand-colour sky. Round 3 (DECISIONS 195): title rise, dawn glow, rolling clock, shorter scroll, packs on the routine cards, Climate link, About meta description + share card, iPhone LCP 1.6 s EN / 2.4 s AR, CLS 0. Owner approved and asked to deploy (DECISIONS 203); parked for later: founder note, ICI photos. Owner inputs that would lift it further: founder story, founder/team photo, real ICI photos, what the `)(` mark means, launch year.

## Incomplete / outstanding
- Owner setup for the pricing spec (see checklist below): taxes, shipping rates, payments, COD limit, inventory counts
- Photo fixes from the triage (A04/C03/C08 minarets, P05 ingredient name, P08 SPF 50 vs 50+); optional Day Ritual and Clear & Protect scene images; no video yet
- Native Arabic review; legal/EDA review of web claims (PROMAT)
- Navigation menus are the theme's built-in bilingual fallbacks (no Shopify menus created, intentionally)
- Journal: first story published ("How to layer a four-step routine", EN/AR, DECISIONS 245). ICI to check its wording with the other copy; the Arabic reading time reads "قراءة في 2 دقائق" (have the Arabic reviewer confirm the phrasing).
- Reviews app not installed (slot ready)

## Known issues
- Shopify's existing transparent renders have wide transparent padding, so bottles render slightly smaller in cards than in the local preview.
- iOS Safari not tested on device; hero falls back to JS on Safari < 26.
- `/account/login` is Shopify-hosted (new customer accounts); the branded login card only shows with classic accounts.
- `/pages/contact` existed before this build (template suffix `contact`): it now uses this theme's contact template.

## Current scores (honest, see rubric in brief)
| Area | Score | Why not higher |
|---|---|---|
| Brand fidelity | 8.7 | Copy + INCI now re-checked against the current label designs; packshot renders still show older labels ("Daily Face", "Niacinimide + Zinc PCA") |
| Visual originality | 9.1 | Brand-mark arcs, product-coloured stages, callouts, climate switch, dock mark — ownable system; content pages still plainer |
| Art direction | 8.0 | Coherent sun/day language end to end; still no photography, texture or film (the biggest remaining gap) |
| Typography | 8.5 | Strong EN/AR system; Antonio is a stand-in for the pack face |
| Layout / composition | 8.3 | Hero, forecast, label band strong; collection and content pages simpler |
| Motion / interaction | 9.1 | Light field, pinned day stage, climate lab weather, tones, cursor light, morphs, builder; all reduced-motion safe, Lighthouse 99 |
| Mobile design | 9.1 | App dock, buy bar hand-over, bottom-sheet bag, swipe routine cards; real-device check outstanding |
| Product discovery | 8.8 | Concerns, routine grid, forecast, full 55-ingredient dictionary linked from every PDP, search |
| PDP conversion | 9.2 | Real prices, Day Ritual + Stock-Up offers on every PDP, buy always one tap away; no reviews or texture photography yet |
| Cart / conversion UX | 9.3 | Bundles everywhere, pickers add the matching bundle, duo → ritual upgrade, free-delivery line, WELCOME75 card; checkout depends on owner setup |
| English experience | 8.6 | — |
| Arabic / RTL experience | 8.4 | Complete, mirrored, hero fits the fold, display leading tuned; needs native review + real-store check |
| Performance | 9.2 | Lab 99 mobile with the shader (skipped on software GL); unverified on Shopify |
| Accessibility | 9.2 | axe 0, Lighthouse 100, keyboard flows; no screen-reader device pass yet |
| Technical quality | 8.8 | Theme Check 0, 238 flow tests, checksum-verified deploys; harness ≠ real Shopify |
| Merchant maintainability | 8.5 | Metafields, blocks, bilingual fallbacks, editor labels |
| **Overall award potential** | **8.8** | Interaction + system award-grade; real photography/film and current-label packshots are the remaining gap; collection/content pages next |
| **Overall commercial effectiveness** | **9.0** | Real prices + bundles + welcome offer + creator funnel live on staging; payments/shipping/inventory setup and reviews still needed |

## Pricing (applied 2026-10-12)
Applied from the owner's Pricing & Offers PDF (sizes: SPF and moisturizer in gm; competitor per-ml comparisons skipped, per owner). See DECISIONS 67–81 for every store change and how to undo it.

## Owner checklist (manual, "we can get to the manual stuff later")
| Area | What to set | Why it matters on the site |
|---|---|---|
| Taxes | Prices include 14% VAT (Settings → Taxes: "Include tax in prices") | Prices shown are tax-inclusive |
| Shipping | Standard EGP 100 below EGP 1,200, free from EGP 1,200 (and any express rate) | "Ships free", the announcement line and the bag upgrade use the theme settings `free_shipping_threshold` 1,200 / `delivery_fee` 100: change both together |
| Payments | Paymob (cards/wallets) + Cash on Delivery | Only configured methods appear (theme never fakes icons) |
| COD limit + "Pay online for priority dispatch" | Needs a checkout rule (Shopify Plus / Functions app) | Not shown on site until it exists |
| Inventory | Enter counts, then turn on "Track quantity" for the 4 singles (bundles follow) | Sold-out states and bundle availability |
| Barcodes / weights | Per product | Shipping rates and labels |
| Creator codes | One `[NAME]10` discount per accepted creator (10%, excludes Stock-Up if wanted) | The creators page promises a personal code |
| Welcome email | Shopify Email/Flow welcome message repeating WELCOME75 | Code is shown on site; email is a backup |
| Abandoned checkout | Settings → Notifications | Recovery |
| Contact email | Settings → Notifications → staff "Contact customer" goes to the right inbox | Creator applications arrive there |

## Next five actions
0. Owner checklist above (taxes, shipping, payments, inventory), then a real test order with WELCOME75 and a bundle.
1. Verify the staging theme on the real store (owner opens preview; or allow `qfj1gi-c9.myshopify.com` in the environment network policy so I can screenshot it) and fix any Shopify-vs-harness differences.
2. Replace packshots with final v5-label renders; commission texture swatches and application/lifestyle imagery; add texture media to PDP gallery.
3. Set real prices; configure payments (Paymob/COD) and shipping (Bosta/ShipBlu); then turn on COD/shipping notes in theme settings.
4. Native Arabic + regulatory review of `content/products.json` `bts-draft` lines, forecast reasons and the 55 ingredient descriptions in `content/inci.json`; PROMAT submission if required.
5. Craft pass: hero scroll choreography, PDP gallery texture slide, story imagery, journal launch articles.

## Blockers (need the owner)
- **Storefront unreachable from sandbox** (network policy). Fix: add `qfj1gi-c9.myshopify.com` and `cdn.shopify.com` to the environment's allowed domains (cloud environment → Edit → Network access).
- **Figma MCP plan limit** (Starter). Upgrade or provide a Figma token for further exports (fonts/specs/packshots).
- **Business inputs:** payment methods, shipping partners/rates, return policy, final packshots, social links, WhatsApp number, creator compensation once decided.
- **Label art on PDPs** (new "Product label" section) shows the current label designs as supplied, including the serum pill typo "Niacinimide" and blank EDA lines. Replace the artwork or turn the section off before launch if the print files change.
- **Cleanser EDA number:** current label design leaves it blank; the site still shows COSMTOL26130966 from the v5 file. Confirm which is right.
- **Packaging/label conflicts to confirm before print:** serum pack front reads "Niacinimide" (typo); older render says "Niacinimide + Zinc PCA" / "Prevents breakouts" vs v5 "Niacinamide + Tranexamic Acid"; SPF named "Daily Face" (render) vs "Daily Defense … SPF 50+" (v5) vs "SPF 50" (Shopify); serum/SPF labels lack EDA numbers; serum skin type not stated; moisturizer AR text "للحماية البشرة" grammar.

## Deploy procedure (repeatable)
1. `cd theme && zip -qr ../bts-opus.zip assets config layout locales sections snippets templates`
2. Admin GraphQL `stagedUploadsCreate` (resource `FILE`, `application/zip`) → POST the zip to the returned target.
3. Either `themeCreate(source: resourceUrl, role: UNPUBLISHED)` for a fresh theme, or `themeFilesUpsert` on theme `168818671874` (Version 1.2) for updates; 1.1 (167112540418) stays untouched. **Never publish without owner approval.**
4. Large files: `stagedUploadsCreate` (FILE, `text/css` etc.) → POST the file → `themeFilesUpsert` with body `{type: URL, value: resourceUrl}` (processed async; the mutation returns an empty list).
5. Verify: query `theme.files(filenames: …) { checksumMd5 }` and compare with local `md5sum`; it must match byte for byte. JSON templates and `settings_data.json` get Shopify's header comment on save, so compare those by content.
6. Upsert sections/snippets **before** templates that reference new sections or block types and wait for that job to finish; a template sent in a parallel batch is rejected silently (empty result, no userError).
