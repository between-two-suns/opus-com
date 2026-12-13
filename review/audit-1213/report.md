# Award-level review — Version 1.2 (13 Dec 2026)

Review only; nothing on the site was changed. Local preview of Version 1.2 (same theme files), 24 pages in English on
phone (390), laptop (1440) and tablet (820, 10 key pages), plus 10 key pages in Arabic on phone and laptop. Real-scroll
walkthroughs, and interaction states (menu, add to bag, drawer, cart, quiz, search). Key sheets in `sheets/`.

## Scores (as an award jury would see it today)

| Area | Score |
|---|---|
| Brand idea and concept | 9 |
| Visual design (type, colour, layout) | 8.5 |
| Photography and content | 7 |
| Motion and interaction | 7.5 (phone 8.5; laptop/tablet held back by the routine scroll trap) |
| Shopping and conversion | 8.5 |
| Arabic | 8.5 |
| Phone / laptop / tablet | 8.5 / 7.5 / 7 |
| Speed (measured 2 Dec) | 7.5 |
| **Overall as an award entry** | **8** |

The 1 Dec audit gave 8.5. It's lower now because of the laptop/tablet scroll trap found in this review (new) and because
an award jury scores placeholders and photography harder than a shop audit does.

## What holds it back from 10 (most important first)

1. **Laptop and tablet: the four-step routine traps the scroll.** With a mouse wheel or trackpad, scrolling stops at
   step 1 and snaps back (tested with single notches, quick bursts and 70 small ticks: stuck every time). PageDown and
   phone swipes work. Cause: `dayline.js` `settle()` glides to the nearest step unless one scroll burst moves more than
   about half the way to step 2 (~500px on laptop). Fix: settle only in the direction of travel. Demo first.
2. **Placeholders a juror would see:** creator section ("Design preview · stand-ins", "Creator name / @handle", plain
   colour tiles on laptop), design-only payment logos on product pages, "Scan your pack ★" footer link. All on the
   launch clean-up list.
3. **Photography:** strong product renders and a few lifestyle shots, but no real texture, application or skin-close
   photography, no video, the set photos share one staging, and no real people using the products. This is the biggest
   gap to 10 and needs a shoot, not code.
4. **Length and repetition:** home ≈ 12 phone screens, climate ≈ 10, product pages 8–9. The FAQ block repeats on almost
   every page; the footer is ≈ 2.5 phone screens and the "fresh skin. always" wordmark is cut at the right edge.
5. **Tablet is a stretched phone:** hero has no supporting line (phone and laptop both have one), wide empty areas,
   and the routine trap.
6. **Smaller polish:** 7 concern filters for 4 products, including "City & pollution" (pollution is context only under
   the copy rules); sets rail on laptop cut mid-card with no arrows; "Free in Cairo & G…" badge cut in the phone
   "Complete your routine" card; cart badge overlaps the header icon in the drawer; finder result heading changes size
   between screens and, in my test answers, recommended the full 4-step set.
7. **Speed:** product pages are slow to respond to taps (Judge.me and Shopify checkout scripts).
8. **Only launch can give:** real reviews, real creators, sales data.

## What's already award-level

The concept (two suns, a day of light), the hero, the bottle hand-off into the routine, the colour-per-product system,
the About page ("Every sun sets." → "Until the next sun."), the climate day (08:00 → 20:00), the buy box (options,
delivery progress, cash on delivery, returns, sticky add to bag), the drawer and cart "Your routine 1/4", the quiz, and
the Arabic, which is laid out for right-to-left rather than mirrored.

## Expected score after fixes

Items 1, 4 (partly), 5 and 6: about 8.5–8.8. Plus item 2 (launch clean-up): about 9. Reaching 9.5+ needs item 3 (a
photo/video shoot) and real creators and reviews.
