# Between Two Suns — launch checklist

Version to publish: **BTS Store — Version 1.2 (new copy)**, theme 168818671874. Publishing is the owner's step.
✅ done · ⬜ open · 👤 owner · 🧪 ICI · 🤖 Claude

## A. Before launch (must be done)

| | Item | Who | Status |
|---|---|---|---|
| 1 | ICI answers questions 7, 8 and 13: SPF 50+ test, broad-spectrum (UVA) test, final sunscreen directions | 🧪 | ✅ owner confirmed 2 Dec: SPF and UVA reports received, broad-spectrum approved, directions from ICI |
| 2 | ICI answers the rest of the question sheet (review/ici/ici-confirmation-sheet.md) | 🧪 | ✅ answered via the owner's questionnaire; left for later: shelf life/PAO, supplier papers, final specs (not website items) |
| 3 | After ICI replies: update the sunscreen text everywhere from one source (product page, descriptions, sets, FAQ, glossary, search text) | 🤖 | ✅ nothing to change: the site already matches (review/launch/pack-vs-website.md) |
| 4 | Shipping rates in Shopify: Cairo & Giza 100 / free from 1,200; outside 150 / 50 from 1,200; delete International if not shipping abroad | 👤 | ⬜ **launch blocker** · waiting for the courier's final numbers (then 🤖 updates the site text in one pass) |
| 5 | Bilingual search: search page and suggestions, English and Arabic, right order | 🤖 | ✅ 37/37 test searches pass |
| 6 | Titles, descriptions, share tags, canonical and language links on every page type, EN + AR | 🤖 | ✅ |
| 7 | Google product data valid on all 4 products and 7 sets | 🤖 | ✅ (re-check with Google's tool after launch) |
| 8 | Arabic right-to-left, phone layouts, both languages | 🤖 | ✅ (audit 1 Dec) |
| 8b | Phone speed test: full run 35 pages × 3 (median 81, LCP 1.9 s, CLS 0; product-page script time is the gap); two accessibility fixes uploaded | 🤖 | ✅ 2 Dec, 7.5/10 (review/launch/speed-full-2026-12-02.md) |
| 8c | About page "What we won't do" lines start at 22% before lighting up (contrast): keep or start at ~60% | 👤 decision | ⬜ |
| 9 | Arabic Stock-Up names in the bag | 🤖 | ✅ |
| 9b | Printed pack badges on product pages; refund 1–3 business days; Google product data from the approved descriptions | 🤖 | ✅ 2 Dec |
| 10 | Test order (cash on delivery) to check Arabic checkout and order emails, then cancel it | 👤 | ⬜ can be done now, while the store is password-protected |
| 11 | Upload the new email logo (156 px) | 👤 | ⬜ |
| 12 | Delete demo pages in the theme: page.about2–16, page.account2, page.creators2–7, product.demo and the demo assets in STATUS.md (Online Store → Themes → Version 1.2 → ⋯ → Edit code) | 👤 / 🤖 list | ⬜ |
| 13 | Remove the "Scan your pack ★" footer link | 🤖 | ⬜ on launch day |
| 14 | Turn off the creator stand-ins (Customize → Home → Creators → "Show on the storefront before then") | 👤 | ⬜ |
| 15 | Delete the Judge.me test reviews | 👤 | ⬜ |
| 16 | Turn off test payments (theme setting `preview_payments`) | 🤖 | ⬜ on launch day |
| 17 | Rollback reference noted: Version 1.1 theme stays unpublished; restore files in review/ (backups) | 🤖 | ✅ |
| 15b | Turn the Judge.me app embed off until real reviews exist (speed; review/launch/speed-2026-12-02.md) | 👤 | ⬜ |
| 15c | Retention emails: approve designs (review/emails/sheets), brand settings, Welcome + Checkout + Bag automations built from content/retention/lifecycle-plan.md §5 (EN + AR) | 👤 (🤖 step list + checks) | ⬜ before launch |
| 15c3 | **Photo rework (owner action point, 3 Dec):** owner may reshoot/replace site and email photos. Emails use their own named photo files (bts-email-*.jpg) with fixed shapes, so a new photo = Files → open the file → Replace; every email using it updates, no redesign. Shot list: review/emails/photo-plan.md | 👤 | ⬜ open |
| 15c2 | Connect betweentwosuns.co, authenticate the sender (DNS), DMARC | 👤 | ⬜ before any marketing email |
| 15d | Order cancelled + Refund emails (EN + AR, InstaPay): built in notifications/, owner installs | 🤖 ✅ built · 👤 install | ⬜ install |
| 15f | WELCOME75 first-order only (done 2 Dec): test with a new email (works) and an existing customer (refused) | 👤 test order | ⬜ |
| 15e | Analytics: Google & YouTube + Facebook & Instagram apps (free, by Shopify); 🤖 checks purchase events with the test order | 👤 + 🤖 | ⬜ |
| 18 | Owner approves publishing | 👤 | ⬜ |

## B. Launch day

| | Item | Who |
|---|---|---|
| 1 | Publish Version 1.2 (Online Store → Themes → Version 1.2 → Publish) | 👤 |
| 2 | Remove the store password (Online Store → Preferences → Password protection) | 👤 |
| 3 | Open the home page, a product, a set, the bag and search in EN and AR on a phone | 👤 + 🤖 |
| 4 | Check robots and that pages can be indexed | 🤖 |
| 5 | Google Search Console: verify the domain, submit /sitemap.xml | 👤 (🤖 gives the steps) |
| 6 | Google Rich Results test on one product and one set | 🤖 |
| 7 | Share a product link on WhatsApp and Facebook; check title, text and picture | 👤 |
| 8 | One real English order and one Arabic order: checkout names, prices, delivery fee, emails, then refund/cancel | 👤 |
| 9 | Check test orders don't distort reports or stock | 👤 |

## C. First weeks after launch

| | Item | Who |
|---|---|---|
| 1 | Weekly: Shopify Analytics → Reports → "Top online store searches" and "Online store searches with no results" | 👤 / 🤖 |
| 2 | Add any no-result words to the search map (snippets/search-intent.liquid) | 🤖 |
| 3 | Google Search Console: indexing errors, which titles Google shows, product data errors | 🤖 |
| 4 | Arabic read-aloud with 3–5 customers; rewrite anything that makes them pause | 👤 + 🤖 |
| 5 | Real reviews after first deliveries (no stand-ins) | 👤 |
