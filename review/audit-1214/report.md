# Second award review — real store, Version 1.2 (14 Dec 2026)

Review only; nothing was changed. Done on the **real store preview** (store password, theme 168818671874), not the
local copy. Covered:

- 25 pages × phone (390) and laptop (1440) in English.
- 12 key pages in Arabic (phone + laptop) and on tablet (820).
- Small phone (360) and Arabic tablet on 4 pages.
- Real-scroll walkthroughs of home, product page, climate and about.
- Flows on phone and laptop, EN and AR: first visit and welcome offer, menu, search, climate switch, add to bag →
  added card → bag → quantity → checkout (real Shopify checkout, EN and AR), sticky add to bag, cart page, quiz,
  filters, forms, keyboard.

Evidence sheets are in this folder.

## Automated checks (98 page views)

| Check | Result |
|---|---|
| Sideways scroll | 0 pages |
| "translation missing" | 0 |
| Broken images | 0 |
| Images without alt | 0 |
| Main headings | exactly one H1 on every page |
| Keyboard | every stop shows a focus ring (EN and AR) |
| Text under 12px | none |
| Layout shift | 0 on home, product, shop, climate |
| Speed (fast connection) | largest image home 0.86 s, product 0.67 s, shop 0.56 s |
| Console errors | only Shopify's own (shop.app framing, login sprite), not the theme |

The slow-4G score of 7.5 from 2 Dec still stands.

## Scores today

| Area | Score |
|---|---|
| Brand idea and concept | 9 |
| Visual design | 8.5 |
| Photography and content | 7 |
| Motion and interaction | 8.5 (laptop scroll fixed) |
| Shopping and conversion | 8 |
| Arabic | 8 |
| Phone / laptop / tablet | 8.5 / 8 / 7.5 |
| Accessibility | 8.5 |
| **Overall as an award entry** | **8.3** |

## A. Must be gone before launch (seen live on the preview; on the launch list)

1. **Test reviews look real.**
   - Clarity Serum shows ★★★★★ "4 reviews".
   - Sets show "4.8 across the products inside (16 reviews)".
   - Review cards carry names and dates (Hala Nabil, Nada Ehab…).
   - These are Judge.me test reviews. Delete them in Judge.me; the theme already shows nothing when there are none.
2. **Payment logos that checkout doesn't offer.**
   - Every product page shows Apple Pay, Visa, Mastercard, "Mobile wallets" and "Card payments secured by Paymob".
   - Checkout offers only PayPal and cash on delivery.
   - Turn `preview_payments` off.
3. **Creator stand-ins:** "Creator name / @handle".
4. **Delivery:** checkout still charges 118.
5. **PayPal comes first and pre-selected in checkout, cash on delivery second.** For Egypt, COD should lead. Owner
   decision: keep PayPal or not (Settings → Payments).

## B. Fixable now, on my side (most impact first)

1. **Arabic price/size lines in the wrong order.**
   - "499 ج.م · 30 mL" shows the dot stranded at the end.
   - "عبوة واحدة 30 mL" shows as "mL 30".
   - Seen in the home routine and the product buy box. Fix with direction isolates.
2. **Four sets have no product photo in Shopify:** Clear & Protect Trio, Clear & Protect Duo, SPF Stock-Up, Serum
   Stock-Up.
   - Grey empty tiles appear in quick search, in the checkout order summary, and in order emails and link previews.
   - Fix: add the set photos the site already uses as their product images. This is product data, so Version 1.1
     shows them too.
3. **Arabic top menu on laptop/tablet is masculine/formal:** «تسوّق», «اكتشف روتينك», «من نحن». The same applies to two
   unused locale keys (`header.mega.find_routine`, `sections.hero.cta_secondary`). Fix the menu's Arabic translations
   (menu "bts-staging-primary").
4. **Laptop sticky "Add to bag" bar floats over the page** and covers links and review text mid-page. Move it to the
   edge with room reserved.
5. **Duplicate "Best for" chips:** "Uneven tone" + "Dark spots & uneven tone" (and the Arabic pair). Merge into one.
6. **Product pages repeat the upsell.**
   - The Full Ritual is offered three times: as a buy-box option, under "Works best with" + "Where it sits", and under
     "Complete your routine".
   - Merge into one routine block. Pages are ≈ 9.5–10 phone screens.
7. **Bag misses an honest saving.** With 2 × Clarity Serum (EGP 998) it doesn't offer "Switch to Serum Stock-Up, EGP 899,
   save 99". The same applies to SPF.
8. **Delivery promise differs.** Single products say "1–3 business days"; sets show dates ("Usually arrives Tue 15 – Thu
   17 Dec"). Use the dated line everywhere.
9. **Arabic stage word differs.** The home routine shows «عناية»; the serum page shows «صفاء». Pick one.
10. **Phone gallery dots are 28 px.** Give them a 44 px tap area.
11. **Laptop hero composition is spread out.**
    - Buttons sit bottom-right, the line bottom-left in small grey, and the cleanser pump touches the headline.
    - Bring the line and buttons under the headline. Demo first.
12. **Tablet below the hero is still a stretched phone.**
    - Sets are one card per row with very tall photos, and climate is one column.
    - The routine's product name and price are small on a big canvas.
    - Fix: two columns for sets and climate; larger routine details on tablet and laptop.
13. **Welcome pill.** After 8 s the "EGP 75 off your first order" pill sits over the hero bottles on phone. Raise it
    above the bottom bar or show it after the first scroll.
14. **Arabic star line says "4 reviews" in English.** Translate it or hide the count text in Arabic (Judge.me widget).

## C. Owner, in admin (not theme work)

- **Currency format:** checkout shows "E£1,349.00", the site shows "EGP 1,349".
  Settings → General → Store currency → Change formatting.
- **Checkout Arabic** uses Shopify's standard formal/masculine wording. Editable in Settings → Languages → Arabic.
  Low priority.
- **Checkout background** is beige while the site is white ("checkout to white", already pending).
- **Delivery zones:** checkout lists "6th of October" and "Helwan" as separate governorates. Include them in the
  Cairo & Giza free-delivery zone.

## What is already award-level (keep)

- **Hero → bottle hand-off → routine.** Now flows on phone, laptop and tablet.
- **Climate switcher:** "Add these 2 steps · EGP 949", with the honest "makes Clear & Protect Duo · save EGP 49".
- **Added-to-bag card:** "Your routine 1 of 4", free-delivery bar, next step.
- **Bag:** routine progress, cash on delivery, clean checkout button.
- **Quiz:** three questions, clear result.
- **Product page:** "What's inside, and why", "How to use it" with real-looking application photos.
- **Contact, 404 and search.**
- **Arabic laid out for right-to-left**, not mirrored.

## Expected score

- B1–B14 fixed: about **8.7**.
- Plus section A (launch clean-up): about **9**.
- **9.5+** still needs a photo/video shoot, real creators and real reviews.
