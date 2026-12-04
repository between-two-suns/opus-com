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

Email items 15c–15f are now tracked in section D (one list for the whole email system).

## D. Email system (owner's approval brief, 3 Dec; detail in review/emails/implementation-matrix.md)

**Owner's step-by-step list for everything below: review/launch/owner-setup-checklist.md (4 Dec).**

Phase 1 can go live only when every line here is ✅. Nothing is switched on until the owner approves.

| | Item | Who | Status |
|---|---|---|---|
| D1 | Courier chosen; it confirms whether it updates Shopify tracking with Delivered / Refused / Returned (app or API) | 👤 | ⬜ **blocks P1, P2, X1, restock** |
| D2 | Until then, ops rules: mark COD orders paid on the day the courier confirms collection; tag prepaid orders `delivered`; cancel refused orders within 14 days of fulfilment | 👤 ops | ⬜ |
| D3 | Shipping rates and free-delivery threshold (EGP 1,200) in Shopify; emails and site already say 1,200 | 👤 | ⬜ (same as A4) |
| D4 | Connect betweentwosuns.co, authenticate the sender (SPF, DKIM), add DMARC; sender hello@betweentwosuns.co | 👤 (🤖 gives the records) | ⬜ |
| D5 | Business address for email footers (Shopify Settings → Store details); required in marketing emails | 👤 | ⬜ |
| D6 | Order emails EN pasted, AR translations re-registered (new versions), cancelled + refund installed | 👤 EN · 🤖 AR | ◐ AR all five installed 4 Dec; EN by owner, then 🤖 re-registers AR |
| D7 | Real inbox tests: Gmail (web, Android, iPhone), Outlook (Windows, web), Apple Mail (iPhone, Mac); light and dark; images off; EN and AR | 👤 sends · 🤖 reviews screenshots | ⬜ |
| D8 | WELCOME75 test: new email → applies on a EGP 800+ order; existing customer → refused; Stock-Up only → refused | 👤 | ⬜ |
| D9 | COD checkout recovery test: start a checkout, leave it → K1 arrives; start another and finish with COD → no reminder | 👤 | ⬜ |
| D10 | Judge.me free-plan setup and its 6 tests (content/retention/judgeme-setup.md) | 👤 | ⬜ |
| D11 | Language routing: sign up and order from /ar → Arabic emails; from English → English | 👤 + 🤖 | ⬜ |
| D12 | Unsubscribe and consent: unsubscribe link works and stops all marketing; order emails still arrive; checkout consent box unticked by default | 👤 + 🤖 | ⬜ |
| D13 | Prices in emails: emails show fixed prices (B1×4, W3, R1, R2). They match the store on 3 Dec. Process: any price change → Claude compares, rebuilds and gives new paste files before the change goes live | 🤖 | ✅ process set · ⬜ re-check before activation |
| D14 | Duplicate and frequency control: customer fields created, each flow's conditions set, demonstration test (matrix §4) | 🤖 builds · 👤 approves | ⬜ |
| D15 | Analytics: link tags present on a test email; the click shows in Shopify Analytics with the right campaign; purchase attributed | 🤖 | ⬜ |
| D16 | Owner approves each flow before it is switched on (Phase 1 first) | 👤 | ⬜ |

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
