# Pack vs website: comparison report (2 December 2026)

**Source used for "pack":** content/products.json, the text record of the Figma v5 FINAL labels (names, sizes, claims, INCI, directions, warnings). The label images in the questionnaire are too small to read, so the record was used. A check against the original high-resolution label files can be done when they are shared (Figma link).
**Website:** Version 1.2 (theme text) + Shopify product data, English and Arabic.

| Product | Checked | Pack | Website | Result |
|---|---|---|---|---|
| All 4 | Full INCI list (names, order, count) | 22 / 15 / 27 / 23 ingredients | Same lists, same order (product page "full ingredients") | ✅ Match |
| All 4 | Ingredient glossary links | — | Every pack ingredient has its glossary entry, linked to the right products; no extra ingredients | ✅ Match |
| All 4 | EDTA / Disodium EDTA | Cleanser, serum, sunscreen: EDTA · cream: Disodium EDTA | Same | ✅ Match |
| Serum, cream | Sodium Hyaluronate | In serum and cream | In serum and cream (shown as "Hyaluronic Acid" in copy, "Sodium Hyaluronate" in INCI) | ✅ Match |
| Cream | Ceramide NP, AP, EOP | Listed | Listed | ✅ Match |
| Sunscreen | UV filters | Bemotrizinol, Octinoxate, Octisalate (INCI names) | Same | ✅ Match |
| Cleanser | Size | 200 mL | 200 mL | ✅ |
| Serum | Size · % | 30 mL · 5% Niacinamide + 3% Tranexamic Acid | 30 mL · same (sets say "5% in Clarity Serum") | ✅ |
| Cream | Size | 50 g | 50 g | ✅ |
| Sunscreen | Size · name | 50 g · SPF 50+ | 50 g · SPF 50+ | ✅ |
| Stock-Ups | Per-pack size | — | "2 × … (50 g each)" / "(30 mL each)" | ✅ |
| Cleanser | Directions | Apply 1–2 pumps to wet skin, morning and night. Gently massage over the face, then rinse. Follow with serum. | Same (EN); same meaning (AR) | ✅ |
| Serum | Directions | Apply a few drops to cleansed face and neck, morning and night. Gently smooth until absorbed. Follow with moisturizer. | Same (EN); same meaning (AR) | ✅ |
| Cream | Directions | Apply 1–2 pumps to clean, dry skin, morning and night. Use after serum. Follow with sunscreen in the morning. | Same (EN); same meaning (AR) | ✅ |
| Sunscreen | Directions | Apply evenly to face and neck every morning as the last step in your routine. Reapply every 2 hours. | "Smooth it evenly over your face and neck every morning, as the last step in your routine. Reapply every 2 hours…" | ✅ Same facts |
| Sunscreen | Reapply everywhere | Every 2 hours | Product page, FAQ, sets, About, Climate: all "every 2 hours"; no water/sweat-resistance claim anywhere | ✅ |
| All 4 | Warnings | For external use only. Avoid contact with eyes. Keep out of reach of children. Store in a cool, dry place. | Same, in the product page "Precautions" section | ✅ |
| All 4 | When to use | AM + PM (sunscreen AM, reapply every 2 hours) | Same | ✅ |
| Cleanser, cream | Skin type | For oily to combination skin | Same | ✅ |
| Sunscreen | Skin type | For all skin types | Same | ✅ |
| Serum | Skin type | (none on pack) | Shown by concern (excess oil, dark spots, uneven tone, hydration) | ✅ Acceptable |
| All 4 | Pack claims (benefit line) | e.g. "Removes oil. Maintains hydration. Feels fresh." | Same claims; site copy says "helps…" where softer | ✅ Acceptable |
| Cleanser, cream, sunscreen | Pack badges | Non-stripping · Soap-free · Non-comedogenic / Oil-control · Non-comedogenic · Fragrance-free / Hydrating · No white cast · Non-greasy | **Added today** as a line of ticks under "Best for" (EN + AR, pack wording) | ✅ Now shown |
| Sunscreen | Sunburn, sun spots, early aging | Not on pack | Kept on the product page (owner: "this is what sunscreen does") | ✅ Owner decision |
| All | Product duration ("lasts about") | — | None on the site | ✅ Nothing to remove |

## Found and fixed
- **Google product data** (what Google reads about each product) used an old summary field. For the sunscreen it said "SPF 50" (not 50+), and it mentioned "environmental stress". It now uses the approved product descriptions. Version 1.2 only; the old field stays as it was for 1.1.
- **Refund time** now says 1–3 business days on the Returns page (EN + AR) and in the returns steps.
- **Coconut/sugar-derived** (6 glossary entries) now say "typically made from…", until supplier papers confirm.

## Not shown on real pages
- The old field also says "Daily SPF 50" in a skin-forecast block. That block is only on a demo page (page.light), not on the live pages of Version 1.2.
