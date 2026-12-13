# Email system test report

Test customer: **Test AR** (Arabic, tag `bts-test`), Gmail **+btsar**. Screenshots: `review/launch/test-shots/`.
Site used for the cart and checkout: **staging, Version 1.1** (theme 167112540418, preview link). The plain store
address opens the live Horizon "Opening soon" page, so the preview link is needed.

## Visit A: 2026-12-09 (Cairo time)

### A1. Workflows on

| Check | Expected | Seen | Result |
|---|---|---|---|
| Safety gate on every email workflow | First step "Tags is equal to `bts-test`" | W and K: yes, first step after the trigger. Delivered · cash collected and Delivered · record send no email (tag/metafield only). D1–D3 not reached (see below) | Pass |
| Draft emails | Set active so Flow accepts the workflow | W: 8 emails set active. K: 6 emails set active | Pass |
| `BTS · W Welcome` | Active | Active | Pass |
| `BTS · K Checkout recovery` | Active | Active | Pass |
| `BTS · Delivered · cash collected` | Active | Active | Pass |
| `BTS · Delivered · record` | Active | Active | Pass |
| `BTS · Daily 1 · restock dates` | Active | **Refused by Flow:** "A for each loop can't contain a run code step" (`A1-D1-error-runcode-in-loop.jpg`). Second error from the code linter: "'e' is defined but never used" (`A1-D1-error-2-unused-e.jpg`; `tools/flow/restock-dates.js` line 53, `catch (e)` → `catch`) | **Fail** |
| `BTS · Daily 2 · P1 getting started` | Active | **Refused by Flow:** same "run code inside For each" error (`A1-D2-error-runcode-in-loop.jpg`). Its 20 P1 emails are still drafts | **Fail** |
| `BTS · Daily 3 · P2 check-in` | Active | Not tried: same structure as D2 (Run code inside For each), so Flow refuses it. Its emails are still drafts | **Fail** |
| Shopify's own "Recover abandoned checkout" | Inactive | Inactive | Pass |
| Flow list (`A1-flow-list.jpg`) | 7 Active | **4 Active**, D1–D3 Inactive | **Fail** |

**What D1–D3 need (for the cloud session):** Flow does not allow a Run code step inside a For each loop. Redesign: run
the code once before the loop (over the whole list) and loop only over its output, or drop the loop and let Run code
return the list of customers to act on. Also fix the unused `e` in `restock-dates.js`. Until then Visit B (P1) and
Visit C (P2) cannot pass.

**Update, same visit (after the Flow redesign, `mac-flow-redesign.md`):** Daily 1 is deleted (its job moved into the
new `BTS · Delivered · process`). Daily 2 and Daily 3 were rebuilt without code and are **Active**. F2 `cash collected`
is now **off** on purpose. The `catch (e)` fix is pushed. The list now shows W, K, record, process, Daily 2 and Daily 3
Active, and F2 and Shopify's recovery Inactive (`build-shots/R5-flow-list.jpg`). Details are in `build-report.md`,
"Flow redesign".

### A2. Test customer and W1

| Check | Expected | Seen | Result |
|---|---|---|---|
| Customer created | Test AR, Arabic, `bts-test`, email subscribed | Created 11:03. "Will receive notifications in Arabic", tag `bts-test`, Email subscribed (single opt-in) | Pass |
| W Welcome starts | Runs within minutes | **Did not run.** Its trigger "Customer subscribed to email marketing" does not fire when staff subscribe a customer in admin (neither at creation nor on a later off/on in admin) | **Fail (test method)** |
| W Welcome via the site | Subscribing through the store starts it | Unsubscribed in admin, then signed up with +btsar in the staging footer form (`/ar`): "تم الاشتراك" + WELCOME75 popup. W ran at 11:21: gate true (`bts-test`), locale `ar` true, Send marketing email succeeded, now waiting 2 days (`A2-W-run-gate.jpg`, `A2-W-run-sent.jpg`) | Pass |
| W1 arrives in Arabic | Arabic W1 in the inbox | Arrived 11:21 in the Inbox (not spam). Sender **Between Two Suns**. Subject **أهلًا بيكي في Between Two Suns** (`A5-W1.jpg`) | Pass |
| W1 images | Logo and photo load | Logo, hero photo and divider load | Pass |
| W1 links | No link to `#` | "تسوّقي دلوقتي" and "اكتشفي روتينك" go to tracked betweentwosuns.co links; Unsubscribe to `/ar/account/unsubscribe` | Pass |
| W1 right-to-left | Arabic reads right to left | **Text is right-aligned but the direction is left-to-right:** sentence full stops show on the left (".شمس", ".تلقائيًا", ".روتين واضح، مش منتجات مالهاش آخر"), the quote's green bar is on the left, and the "اكتشفي روتينك" button sits on the left. The email needs `dir="rtl"` on its outer table/wrapper (Gmail keeps `dir` on tables and divs) | **Fail** |
| W1 footer | Arabic | Shopify's own footer is English ("No longer want to receive these emails? Unsubscribe"). It comes from Shopify Messaging, not our section | Note |

**Lesson for the real launch:** customers subscribed by staff in admin (or imported) never get W. Only sign-ups through
the site (footer form, popup, checkout box, account) do.

### A3. Abandoned checkout and K1

| Check | Expected | Seen | Result |
|---|---|---|---|
| Cart on `/ar` | Cleanser added | Added from the Arabic product page; "تمت الإضافة إلى السلة" | Pass |
| Checkout in Arabic | Arabic checkout | Arabic (`ar-eg`), Cleanser 399 + shipping 118 = £E 517 | Pass |
| Cash on delivery offered | Yes | "الدفع عند الاستلام (COD)" listed under PayPal (`A3-checkout-cod-and-rate.jpg`) | Pass |
| Shipping rate | One rate | "قياسي · من 3 إلى 5 أيام عمل" £E 118 | Pass |
| Checkout left | Tab closed at the payment step | Filled +btsar, Test AR, Cairo address; tab closed at **11:16** | Pass |
| K starts | Run after the checkout is abandoned | K ran at 11:32 (Shopify marks a checkout abandoned after about 15 min): gate `bts-test` true, online store + amount 517 true, locale `ar` true, now in the 1-hour wait (`A3-K-run-waiting.jpg`) | Pass |
| K1 arrives in Arabic | About 1 hour after the run starts | Arrived **12:32**, Inbox. Sender **Between Two Suns**. Subject **كمّلي طلبك وقت ما تحبي** (`A5-K1.jpg`) | Pass |
| K1 right-to-left and copy | Arabic, right to left, feminine | Reads right to left. Copy is feminine. The free-delivery and cash-on-delivery lines show | Pass |
| K1 Shopify checkout block | Arabic, clean | The checkout button is **in English**. The price shows as **"E£399.00"** instead of "399 ج.م". There is an empty divider row and a tiny broken-image box. These come from Shopify's own abandoned-checkout block, not our text | **Fail (minor)** |
| K1 footer | Arabic | Shopify's footer is in English, the same as W1 | Note |

### A4. Order (COD + WELCOME75)

Order **#1001**, placed 14:07 from staging `/ar` (The Full Ritual, 1,699 ج.م).

| Check | Expected | Seen | Result |
|---|---|---|---|
| Code WELCOME75 | Accepted | Accepted: −£E 75 | Pass |
| Cash on delivery | Offered | Offered and chosen. Its description is **in English**: "Pay in cash upon delivery." | Pass (note) |
| Shipping | One rate | "قياسي · من 3 إلى 5 أيام عمل" £E 118 | Pass |
| Free delivery | The cart says "التوصيل العادي مجاني لطلبك" (over 1,200 ج.م) | **Checkout still charged £E 118** (subtotal after the code is 1,624). The cart promise and the checkout rate disagree. Not changed (settings are out of scope) | **Fail** |
| Phone | – | Checkout **requires** a phone number; the owner typed it in | Note |
| Thank-you page | Arabic | Arabic, but the cash-on-delivery message is English and ends with a stray ")("; the help link says "تواصل معنا" (Shopify's default wording) | Note |
| Confirmation email | Arabic, Arabic product names | Arrived 14:08: **استلمنا طلبك #1001**, Arabic names (غسول ديلي ريست، سيروم كلاريتي، كريم ديلي باريير المرطّب، واقي الشمس ديلي ديفنس), right to left, totals and the COD line correct | Pass |
| Fulfill (no tracking, notify on) | Arabic shipping email | Fulfilled 14:09. Email **طلبك #1001 في الطريق** arrived 14:09 | Pass |
| Mark as paid | Order recorded | Paid by "Cash on Delivery (COD)" | Pass |
| After 2 minutes: tags | `bts-recorded` and `bts-processed` | Both tags present (`A4-order.jpg`) | Pass |
| `delivered_at` | Filled | 2026-12-09 14:09 Cairo | Pass |
| Getting-started email version | `all` | `all` | Pass |
| Restock dates (customer) | Filled | `due_d` 2027-01-06, `due_s`/`due_m` 2027-01-13, `due_c` 2027-02-07 (= delivery + 28/35/35/60 days) | Pass |
| Payment method name on the order | Visible | "Cash on Delivery (COD)" in the timeline and the paid line | Pass |

### A5. Inbox

| Email | Sender / subject | Screenshot | Notes | Result |
|---|---|---|---|---|
| W1 | Between Two Suns / أهلًا بيكي في Between Two Suns | `A5-W1.jpg` | Direction left-to-right (see A2) | Fail (RTL) |
| K1 | Between Two Suns / كمّلي طلبك وقت ما تحبي | `A5-K1.jpg` | Shopify block in English, "E£" price, broken-image box (see A3) | Fail (minor) |
| Confirmation | Between Two Suns / استلمنا طلبك #1001 | `A5-confirm.jpg` (address cropped out) | Right to left, logo loads, the "تابعي طلبك" button goes to a real link. Line prices show the bundle split (351.01, 438.99) | Pass |
| Shipping | Between Two Suns / طلبك #1001 في الطريق | `A5-shipping.jpg` | Right to left, logo and four product pictures load, "تابعي الشحنة" goes to a real tracked link, not `#` | Pass |

### Visit A summary
- **Works:** W (site sign-up), K, order emails in Arabic, the redesigned record → process chain (tags, delivered date,
  P1 version, restock dates). Daily 2 and Daily 3 are on for Visit B and C.
- **To fix (cloud session):**
  1. W1 direction (`dir="rtl"`). This is covered by the Arabic re-paste task.
  2. The cart promises free delivery over 1,200 ج.م, but checkout charges 118 (owner/settings).
  3. Shopify's English strings: the K1 checkout block, the COD description, the thank-you COD message and the email
     footers.
- Visit B (P1) needs Daily 2 at 09:00 tomorrow. Order #1001 has the version `all` and no `bts-p1`, so it should get
  the Arabic P1 "all" email and the tag `bts-p2-on-2026-12-17`.

### Small copy notes seen on staging Version 1.1 (not part of the email test)
- Footer newsletter success message "تم الاشتراك. تابع بريدك الإلكتروني." is masculine (تابعي), and the button says
  "اشترك" (اشتركي). Check whether Version 1.2 already fixes these.

## Visit B: 2026-12-10 (Cairo time, checked at 11:15)

| Check | Expected | Seen | Screenshot | Result |
|---|---|---|---|---|
| P1 email | P1 "all" in Arabic, once | **One** email, arrived **09:00**, subject "إزاي تبدئي روتينك الكامل", preview "الصبح وبالليل، بالترتيب الصح.", sent to the `+btsar` address. Right to left, logo and both bathroom photos load. Content is the Full Ritual: morning 4 steps (cleanser, Clarity serum, Daily Barrier cream, Daily Defense SPF 50+), night 3 steps, one "how to use" block per product, reply line, "بشرة منتعشة. دايمًا." sign-off. No Liquid errors or empty blocks | `B-P1.jpg` | Pass |
| Inbox count | – | 5 conversations to `+btsar` in total: P1 (today), W1 (2 messages, 9 Dec), shipping, order confirmation, K1. Nothing sent twice | – | Pass |
| Order #1001 tags | `bts-recorded`, `bts-processed`, `bts-p1`, `bts-p1-sent`, `bts-p2-on-<7 days ahead>` | `bts-p1`, `bts-p1-sent`, `bts-p2-on-2026-12-17`, `bts-processed`, `bts-recorded` | `B-order.jpg` | Pass |
| Test-only change | Move P2 to tomorrow | Removed `bts-p2-on-2026-12-17`, added `bts-p2-on-2026-12-11`. After a reload the order shows the new tag and not the old one | – | Done |

### Visit B summary
- **Works:** Daily 2 sent the right P1 version (`all`) in Arabic, once, at 09:00, then tagged the order `bts-p1-sent` and
  scheduled P2 for 7 days later (17 Dec).
- Visit C (P2) is due after 9:30 on 11 Dec. Nothing else was changed.
- Shopify's footer under P1 is still English ("No longer want to receive these emails? Unsubscribe"), the same as W1/K1.

## Visit C: 2026-12-13 (Cairo time, checked at 11:40; the visit was due on 11 Dec)

| Check | Expected | Seen | Screenshot | Result |
|---|---|---|---|---|
| P2 email | P2 (check-in) in Arabic, once | **One** email, arrived **Fri 11 Dec, 09:00**, subject "بشرتك عاملة إيه؟", to the `+btsar` address. Right to left, photos load, sunscreen habit block, reply line, sign-off. It still has the old heading "عدّى عشر أيام." (DECISIONS 457 changes it to "A week in"; `mac-repaste-p2.md` is not done yet) | `C-P2.jpg` | Pass |
| Inbox count | – | 6 conversations to `+btsar`: P2, P1, W1 (2 messages), shipping, order confirmation, K1. Nothing sent twice | – | Pass |
| Order #1001 tags | adds `bts-p2` | `bts-p1`, `bts-p1-sent`, `bts-p2`, `bts-p2-on-2026-12-11`, `bts-processed`, `bts-recorded` | – | Pass |
| Switch off | all `BTS ·` workflows Inactive | Turned off the 6 that were Active (Daily 3, Daily 2, Delivered · process, Delivered · record, K, W). After a reload all 7 `BTS ·` workflows and Shopify's "Recover abandoned checkout" show **Inactive** | `C-flow-list.jpg` | Done |
| Cancel the test order | Cancel (restock on, notify off), then archive | Shopify does not offer "Cancel order" on a paid, fulfilled order. On the owner's OK, **refunded instead**: 4 items + shipping, E£1,742.00 to Cash on Delivery (a record only, no money moved), **restock on** (timeline: "You restocked 4 items at 1 location"), **notification off** (no refund email in the timeline). Staff-only reason: "Test order (email test, visit C clean-up)". The order now shows Refunded · Fulfilled · **Archived**, net payment E£0.00 | – | Done |
| Test customer | kept | Kept | – | Done |

### Visit C summary
- **Works:** Daily 3 sent the Arabic check-in email once, on the date the order's `bts-p2-on-…` tag set, then tagged the
  order `bts-p2`. With visits A and B, the whole chain worked end to end: W1, K1, order emails, record → process,
  P1, P2.
- **Off:** all `BTS ·` workflows are Inactive again. Shopify's own "Recover abandoned checkout" was never turned on.
- **Clean-up:** the test order was refunded in full with restock and no notification (a fulfilled order cannot be
  cancelled), and it stays archived. The test customer is kept.
- **Still to do (separate task):** `mac-repaste-p2.md`, so the check-in email gets the new "A week in" heading.
