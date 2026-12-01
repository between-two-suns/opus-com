# Pre-launch audit, Version 1.2 (1 December 2026)

Checked on phone (390 px) in English and Arabic: 16 pages each (home, shop all, a product, a set, sets, find your routine, ingredients, about, climate, FAQ, contact, shipping, bag, sign-in, search, 404). Automatic checks: no sideways scroll, no "translation missing", no text under 12 px (after today's fix), all 408 flow tests pass. Shots: review/audit-1201/sheets/.

## Scores (honest; 10 = best-in-class DTC skincare site)

| Page | Score | What holds it back |
|---|---|---|
| Home | 8.5 | Long on phone (about 12 screens); you parked shortening it |
| Product page | 8.5 | Strong; claims now match the briefs. Waits on ICI for a few lines |
| Set page | 8 | Good; the "Key ingredients" lines were over-claiming (fixed today) |
| Sets | 8.5 | Clear; set descriptions waiting for your OK |
| Find your routine | 8.5 | Good flow; one quiz answer said "post-blemish marks" (fixed today) |
| Ingredients | 9 | Best-in-class transparency now the glossary is fixed |
| About | 8.5 | The artwork card works; founder story still missing |
| Climate | 8 | Long on phone (about 10 screens) |
| FAQ / Contact / Shipping / Returns | 8.5 | Clear and honest |
| Bag | 8.5 | Clean; delivery lines now say Cairo and Giza |
| Sign-in | 9 | Full-screen photo look works well |
| Search | 7 | English fine; Arabic needs the synonyms (your task) |
| **Overall** | **8.5** | The design is ready. Launch waits on the shipping rates and ICI |

## Fixed today (on Version 1.2)
1. **Free-delivery promises.** "This order ships free", the "Ships free" badge and "get free delivery" suggested free delivery everywhere; it is only free in Cairo and Giza. Now: "Free delivery in Cairo and Giza" / "Free in Cairo & Giza" (EN + AR).
2. **Claims that went beyond the approved wording** (your glossary and product briefs): set page "Refines the look of pores", "Fades the look of dark spots", "Calms stressed skin", "Keeps skin comfortable in the heat", "Bouncy", "Locks moisture in"; product page "post-acne marks"; quiz and chips "post-blemish marks / آثار الحبوب"; "متجانس" → "موحّد"; "بيشد المية" → "بيجذب المية". All now use the glossary wording.
3. **Two labels under 12 px** (photo labels on product/set pages, About "Made by / For").
4. **Google and share titles:** the home title was English on the Arabic site; Shop all and Find your routine had no search text. Now they use the copy master's approved lines.

## Waiting for your OK
- 7 set descriptions + search text, the two Stock-Up Arabic names, and search text for Shipping, Returns and Creators (review/set-desc/sets.md).

## Your tasks (block launch)
1. **Shipping rates** in Shopify (checkout charges a flat 118 ج.م everywhere).
2. **Search & Discovery synonyms** for Arabic search.
3. **Send ICI the question sheet** (review/ici/ici-confirmation-sheet.md).

## Clean-up on launch day (I can do the theme parts; you do the admin parts)
- Delete demo templates: page.about2–16, page.account2, page.creators2–7, product.demo, and the demo assets listed in STATUS.
- Remove the "Scan your pack ★" footer link.
- Creators: turn off the stand-ins ("Design preview · stand-ins from our own shoot").
- Delete the Judge.me test reviews.
- Turn off test payments (`preview_payments`).
- Publishing Version 1.2 is your step.
