# Product verification: completion report (2 December 2026)

For: the owner's brief "Consolidated product verification, owner confirmations & website instructions", the questionnaire answers, and the three decisions (sunscreen line kept, delivery fees later, printed claims added).
Where: Version 1.2 (theme 168818671874, not published) + store data. Live theme untouched (home file checksum unchanged). Version 1.1 untouched, except store data shared by both themes (see G).

## A. Product verification

| Item | Status | Basis |
|---|---|---|
| Final formulas, INCI, sizes, serum 5% + 3% | ✅ Confirmed | Owner, questions 1–6 |
| Website INCI = pack INCI (all 4, order and count) | ✅ Match | Comparison report (pack-vs-website.md) |
| Sizes 200 mL / 30 mL / 50 g / 50 g | ✅ Match | Same |
| SPF 50+, UVA tested, "broad-spectrum" | ✅ Confirmed, reports received | Owner, questions 9–13. Removes the old launch blocker on the checklist |
| No water resistance | ✅ No such claim anywhere on the site | Owner, question 23 |
| Product claims (serum, cream, cleanser) | ✅ ICI-approved | Owner, questions 28, 35, 43 |
| Printed pack badges | ✅ **Added** under "Best for" as a line of ticks, pack wording, EN + AR | Owner: "If it's printed then add it" |
| Sunscreen "helps protect against sunburn, sun spots and early signs of aging" | ✅ Kept | Owner: "this is what sunscreen does" |
| Google product data | ✅ **Fixed**: now uses the approved descriptions (it said "SPF 50" before) | Found in the check |

## B. Directions and warnings
- ✅ The site's directions match the pack for all four (same facts and amounts, written in the site's voice). Sunscreen: "every 2 hours" on every page.
- ✅ Warnings on the product pages equal the pack wording.
- ✅ "When to use" is AM + PM; sunscreen AM.

## C. Ingredient glossary
- ✅ 55 entries; every pack ingredient has one, none extra.
- ✅ Functions are general cosmetic functions (industry practice, owner's answer to question 65).
- ✅ Coconut- and sugar-derived wording **kept** (owner, question 64), written as "typically made from…" in 6 entries (EN + AR) until supplier papers arrive. Backup: review/glossary/backup-sourcing-2026-12-02.json.
- ✅ EDTA vs Disodium EDTA is shown as printed (owner: "this is what the EDA approved").

## D. Product duration
- ✅ No "lasts about" figure on the site (owner, question 76). Add one only after measuring real use.

## E. Commercial policies
| Item | Site now | Status |
|---|---|---|
| Free delivery Cairo & Giza from EGP 1,200 | Shown | ✅ |
| Delivery fees elsewhere | Current numbers left as they are | ⏸ Owner: revisit with the courier's numbers |
| Refund time | "within 1–3 business days of receiving and checking the returned products" (Returns page + help steps, EN + AR) | ✅ **Updated** |
| Cash-order refunds | "via InstaPay or another method agreed with you" | ✅ Already matched the owner's answer |
| Return shipping | Customer pays for change-of-mind returns; we pay for damaged, defective or wrong items | ✅ Already matched |
| Founder quote | None | ✅ Later (owner) |

## F. Outstanding items

**Website (Claude)**
- On launch day: remove the "Scan your pack ★" link and turn off test payments.
- When the courier's fees arrive: update the bag, FAQ, Shipping page and help card in one pass.

**Launch checks (owner + Claude)**
- Shopify shipping rates in admin (checkout still uses a flat EGP 118). **Launch blocker.**
- Test order (cash on delivery, Arabic) while the store is still password-protected.
- The rest of review/launch/launch-checklist.md (demo pages, Judge.me test reviews, creator stand-ins, email logo).

**Internal (owner)**
- InstaPay refund steps for the team.
- Arabic read-aloud with 3–5 customers.

**Courier**
- Final fees outside Cairo & Giza, delivery times.

**Manufacturing (ICI)**
- Final product specifications ("almost received").
- Printed packs: check the serum "Niacinimide" typo and the missing EDA numbers before print (see STATUS blockers).

**ICI items that can wait (not on the website)**
- Shelf life (owner thinks 3 years from production) and **PAO**. Note: PAO is not from production. It is how long the product is good **after she opens it**, shown on packs as an open-jar icon with "12M" or similar. ICI should give it.
- Raw-material supplier papers (to change "typically made from" to firm wording, or keep it).
- Safety, stability and lab documents: held by ICI; keep copies on file.

## G. Change management
- **Version 1.2 files changed:** sections/main-product-v2.liquid, assets/pdp-v2.css, locales/en.default.json, locales/ar.json. Checksums on Shopify equal the repo.
- **Store data changed (shows on 1.1 too, because both themes read it):** Returns page text (EN + AR), 6 glossary entries (EN + AR).
- **QA before deploy:** theme check 0 · flows 408/408 · layout sweep clean · finish 0 failures.
- **Checked on the real store (preview, EN + AR):** claims line on 3 products (the serum's pack has no badges), product data on all 4, Returns text.
- **Undo:** the git commit before this round (7f622a3) for the theme files; backups in review/ for the glossary; the old refund sentence is in git history of content/policies/.
- Logged as DECISIONS 427.
