# Full phone speed test — Version 1.2 preview (2 December 2026)

**How it was measured:** Google Lighthouse 12.6.1, phone mode (Moto G Power class, slow 4G simulated), on the real
store's Version 1.2 preview, logged in, from this build machine. **35 page-language pairs × 3 runs = 105 runs; the
table shows the median** with the lowest–highest score in brackets. Preview only: Shopify's preview bar is on every page
(customers never see it) and the browser cache was warm between runs, so the page sizes Lighthouse reports here are
too low to use; request counts are reliable. Raw data: `speed-full-2026-12-02.json`.

## Summary against the targets

| Measure | Target | Result | Verdict |
|---|---|---|---|
| Speed score | 90+ where practical | median **81** (range 72–87); single product pages 72–77 | Below target |
| Main picture shown (LCP) | ≤ 2.5 s | median **1.9 s**; every page ≤ 2.4 s except About (EN, 2.4 s; one rerun 3.7 s) | ✅ Meets |
| Layout jumps (CLS) | ≤ 0.1 | **0–0.004** on every page | ✅ Excellent |
| Script blocking (TBT) | ~200 ms (lab) | median **747 ms**; product pages 1,050–1,700 ms | ❌ Main gap |
| Accessibility | 100 where achievable | 93–97 | Below: see fixes below |
| Best practices | excellent | 100 (routine finder 96) | ✅ |
| SEO | excellent on indexable pages | 100 on indexable pages; bag 92 and search 69 are set to "don't index" on purpose | ✅ |

## Every page (median of 3)

| Page | Lang | Speed | LCP | TBT | CLS | Requests | A11y | BP | SEO |
|---|---|---|---|---|---|---|---|---|---|
| Home | EN | **84** (73–86) | 1.6 s | 628 ms | 0.000 | 325 | 97 | 100 | 100 |
| Shop all | EN | **79** (79–81) | 1.8 s | 894 ms | 0.000 | 315 | 97 | 100 | 100 |
| About | EN | **78** (68–85) | 2.4 s | 747 ms | 0.000 | 268 | 93 | 100 | 100 |
| Ingredients | EN | **83** (82–86) | 1.8 s | 644 ms | 0.000 | 311 | 97 | 100 | 100 |
| Climate | EN | **86** (82–88) | 1.6 s | 544 ms | 0.000 | 312 | 97 | 100 | 100 |
| Journal | EN | **86** (83–86) | 1.9 s | 518 ms | 0.000 | 304 | 96 | 100 | 92 |
| FAQ | EN | **83** (83–86) | 1.6 s | 640 ms | 0.000 | 301 | 96 | 100 | 100 |
| Contact | EN | **87** (86–89) | 1.6 s | 518 ms | 0.000 | 305 | 96 | 100 | 100 |
| Shipping | EN | **83** (82–87) | 1.6 s | 625 ms | 0.000 | 302 | 97 | 100 | 100 |
| Returns | EN | **81** (81–83) | 1.6 s | 759 ms | 0.000 | 304 | 97 | 100 | 100 |
| Routine finder | EN | **87** (84–87) | 1.8 s | 519 ms | 0.000 | 309 | 97 | 96 | 100 |
| Sets | EN | **79** (78–86) | 1.9 s | 866 ms | 0.000 | 316 | 97 | 100 | 100 |
| Search | EN | **79** (78–80) | 1.9 s | 824 ms | 0.000 | 313 | 97 | 100 | 69 |
| Daily Reset Cleanser | EN | **73** (72–76) | 2.0 s | 1225 ms | 0.000 | 418 | 97 | 100 | 100 |
| Clarity Serum | EN | **73** (70–76) | 2.1 s | 1106 ms | 0.000 | 416 | 97 | 100 | 100 |
| Daily Barrier Moisturizing Cream | EN | **73** (72–80) | 2.0 s | 1395 ms | 0.000 | 417 | 97 | 100 | 100 |
| Daily Defense Sunscreen SPF 50+ | EN | **72** (71–75) | 2.0 s | 1704 ms | 0.000 | 416 | 97 | 100 | 100 |
| The Full Ritual | EN | **80** (72–85) | 2.0 s | 830 ms | 0.004 | 344 | 97 | 100 | 100 |
| The Clear Protect Trio | EN | **80** (78–82) | 2.0 s | 829 ms | 0.004 | 343 | 94 | 100 | 100 |
| The Night Ritual | EN | **81** (80–83) | 2.1 s | 756 ms | 0.000 | 340 | 97 | 100 | 100 |
| Clear Protect Duo | EN | **75** (74–76) | 2.1 s | 1111 ms | 0.004 | 337 | 94 | 100 | 100 |
| The Core Duo | EN | **80** (77–83) | 2.3 s | 754 ms | 0.004 | 338 | 94 | 100 | 100 |
| Spf Stock Up | EN | **86** (83–86) | 2.1 s | 541 ms | 0.000 | 337 | 93 | 100 | 100 |
| Serum Stock Up | EN | **84** (83–88) | 1.9 s | 598 ms | 0.000 | 333 | 93 | 100 | 100 |
| Bag | EN | **86** (78–87) | 1.6 s | 556 ms | 0.000 | 305 | 96 | 100 | 92 |
| Home | AR | **84** (82–92) | 1.7 s | 610 ms | 0.000 | 330 | 97 | 100 | 100 |
| Shop all | AR | **84** (81–84) | 1.7 s | 632 ms | 0.000 | 314 | 97 | 100 | 100 |
| About | AR | **84** (80–84) | 2.0 s | 592 ms | 0.000 | 269 | 93 | 100 | 100 |
| Routine finder | AR | **83** (80–85) | 1.7 s | 640 ms | 0.000 | 310 | 97 | 96 | 100 |
| Daily Reset Cleanser | AR | **75** (74–78) | 1.7 s | 1213 ms | 0.000 | 423 | 97 | 100 | 100 |
| Clarity Serum | AR | **77** (73–77) | 1.7 s | 1050 ms | 0.000 | 420 | 97 | 100 | 100 |
| Daily Barrier Moisturizing Cream | AR | **75** (74–79) | 2.1 s | 1153 ms | 0.000 | 421 | 97 | 100 | 100 |
| Daily Defense Sunscreen SPF 50+ | AR | **77** (75–79) | 1.7 s | 1051 ms | 0.000 | 420 | 97 | 100 | 100 |
| The Full Ritual | AR | **84** (79–84) | 2.4 s | 626 ms | 0.000 | 345 | 97 | 100 | 100 |
| Bag | AR | **84** (82–86) | 1.6 s | 603 ms | 0.000 | 308 | 96 | 100 | 92 |

## Why script time is high (and how much is ours)

| Source | Share of script time (median per page) | Ours? | Action |
|---|---|---|---|
| Building the page itself (HTML, styles, layout) | ~1.2 s on product pages | Yes (rich pages) | Product pages carry the most sections; see "next" below |
| Shopify's own scripts (tracking, shop-js, perf kit) | ~0.8 s | No | None possible |
| **Shopify checkout pre-loading** | ~206 small requests on every single product page | No (Shopify loads its checkout in advance so it opens fast) | None possible; mostly cached |
| **Judge.me** | ~85 requests and ~0.2–1.0 s on product pages | App | **Owner: switch the storefront widget off until real reviews exist** (review collection stays on) |
| Shopify preview bar | ~0.35 s, every page | No (preview only) | Gone on the live site |
| Our theme's JavaScript | ~0.12–0.15 s | Yes | Already small |

Third-party scripts found: Shopify (platform, tracking, checkout pre-load, preview bar), Judge.me (reviews), shop.app
(Shop Pay login, 1 page, negligible). No chat widgets, no duplicate analytics, no unused libraries. When the Google and
Meta apps are installed they add their own script time on every page; re-test after installing.

## Accessibility findings

| Page | Issue | Real? | Fix |
|---|---|---|---|
| All | Preview bar frame has no title | No (preview only) | — |
| Bag | "Add to bag" buttons: the price shown on the button wasn't in the screen-reader label | Yes | **Fixed** (label now "Add Clarity Serum to bag, EGP 499"); no visual change |
| 5 set pages | Step names not in the set are faded to 45% (contrast 2:1) | Partly: they're "not included" labels, not text to act on | **Fixed for screen readers** (marked inactive + "Not in this set" read aloud); look unchanged. Lighthouse may still flag the faded look |
| About | "What we won't do" lines start dim (22%) and light up as you scroll (the approved scroll effect) | Yes for low-vision readers before each line lights up | **Owner decision:** keep, or start them at about 60% so they're readable before they light up |

## What would move product pages from ~75 to 85+

1. Judge.me off until reviews exist (owner, 2 minutes): the biggest single gain available now.
2. Load the lower product-page sections (how-to, ingredients, pairs) only as she scrolls. That's a theme change with no
   visual change; I can demo it with before/after numbers.
3. Re-test on the live site after launch (no preview bar), then check Google Search Console's real-user numbers
   (LCP, CLS, INP at the 75th percentile) after about 4 weeks of traffic.

Score now: **7.5/10 for speed on phones.** Pictures and stability are excellent; script time on product pages is the
gap, and about half of it isn't ours.
