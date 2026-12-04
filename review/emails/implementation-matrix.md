# Between Two Suns — email implementation matrix (3 Dec 2026, updated 4 Dec)

> **4 Dec (DECISIONS 441):** configured by API: Arabic translations of all five order emails (current versions),
> the data fields (§5, values set on all 11 products and the shop), two language segments, link tags in the paste
> files, Flow code steps (`tools/flow/`, 28/28 tests). Flow workflows and Messaging automations can't be created
> through my access: the owner builds them with review/launch/owner-setup-checklist.md (all OFF, test gate `bts-test`).

Answer to the owner's brief "Email system approval & final implementation requirements". This document separates what
**exists** from what is **planned**. Nothing has been switched on and no customer email has been sent.

**Checked in the store today (Admin API, 3 Dec):** marketing automations: **none exist** · customer and order metafield
definitions: **none exist** · store languages: English (default) + Arabic, both published · WELCOME75: active
(EGP 75 off, minimum EGP 800, first order only, singles/duos/rituals, Stock-Ups excluded) · shipping: flat EGP 118 domestic,
no free-delivery rule yet.

## How to read the status columns

| Status | Meaning |
|---|---|
| **Designed** | Copy and layout exist (EN + AR previews in review/emails/), and the rules are written down |
| **Configured** | Set up in Shopify or Judge.me (exists in the store, switched off) |
| **Tested** | Checked by a test that can actually prove it (named), with the result |
| **Blocked** | Can't be configured or tested until the named thing exists |
| **Ready to activate** | Configured + tested + owner-approved; only the "on" switch is left |

✅ yes · ◐ partly (says which part) · ⬜ no · ⛔ blocked

---

## 1. The matrix

### Phase 1 (launch)

| Flow | Platform · trigger | Designed | Configured | Tested | Blocked by | Ready |
|---|---|---|---|---|---|---|
| **T** Order confirmation, shipping, delivered | Shopify notifications · order events | ✅ EN + AR (delivered email now confirms arrival only) | ◐ Arabic of all five installed (4 Dec, current versions); English pasted by the owner (checklist §4) | ◐ rendering only (local Liquid previews); no real send | Owner pastes EN templates; Claude re-registers AR | ⬜ |
| **T** Cancelled, refund | Shopify notifications | ✅ EN + AR, all payment states | ⬜ not installed | ✅ 26/26 scenario tests (cancel reasons, COD, card, pending vs issued refunds, partial, second refund, fee-only) in liquidjs; ⬜ real send | Owner installs | ⬜ |
| **W1–W4** Welcome | Shopify Messaging · "Customer subscribes to email marketing" | ✅ W1–W3 designed, W4 copy | ⬜ | ◐ layout QA (below); WELCOME75 rules verified in admin | Sender domain (DNS) | ⬜ |
| **K1–K3** Checkout recovery | Shopify Messaging · "Customer abandons checkout" | ✅ K1 designed, K2–K3 copy | ⬜ | ⬜ | Sender domain; COD test order | ⬜ |
| **P1** Getting started (10 versions) | Shopify Flow + Messaging · verified delivery | ✅ | ⬜ | ◐ layout QA | ⛔ **verified delivery signal** (courier integration or ops tag, §3) | ⬜ |
| **P2** Check-in | Shopify Flow + Messaging · P1 + 7 days | ✅ | ⬜ | ◐ layout QA | ⛔ verified delivery | ⬜ |
| **RV** Review request | Judge.me free · Fulfilled + 18 days | ✅ style reference; free-plan wording + settings sheet (content/retention/judgeme-setup.md) | ⬜ (Judge.me installed; request settings not set) | ⬜ 6 tests listed in the sheet | Owner sets it up; ops cancel rule (§3) | ⬜ |

### Phase 2

| Flow | Platform · trigger | Designed | Configured | Tested | Blocked by | Ready |
|---|---|---|---|---|---|---|
| **C1** Bag recovery | Messaging · "Customer abandons cart" | ◐ copy | ⬜ | ⬜ | Phase 1 live | ⬜ |
| **B1** Browse recovery (4 versions) | Messaging · "Customer viewed product" | ✅ | ⬜ | ◐ layout QA | Phase 1 live | ⬜ |
| **X1** Complement | Flow + Messaging · delivery + 21 days | ◐ copy + 4 versions | ⬜ | ⬜ | Verified delivery | ⬜ |
| **R1/R2** Restock | Flow (daily) + Messaging · estimated due date | ✅ R1, R2 copy | ⬜ | ◐ layout QA | Verified delivery; metafields (§5) | ⬜ |

### Phase 3

| Flow | Platform | Designed | Configured | Tested | Ready |
|---|---|---|---|---|---|
| **WB1/WB2** Win-back | Flow + Messaging | ◐ copy | ⬜ | ⬜ | ⬜ |
| **S1** List re-engagement | Flow + Messaging | ◐ copy | ⬜ | ⬜ | ⬜ |
| Behaviour-based restock (learned gaps) | Data from §5 | ◐ data design | ⬜ | ⬜ | ⬜ |
| Experiments (holdouts, subject tests) | §6 | ◐ design | ⬜ | ⬜ | ⬜ |

**Summary:** 30 marketing previews + 5 order emails are **designed**. **Nothing is configured** except Judge.me being
installed and old Arabic order-email translations. **Tested** today means: layout, links, contrast and button sizes
(automated), order-email logic (26 scenarios), and WELCOME75's rules. **Nothing is ready to activate.**

---

## 2. Per-flow rules

Language for every marketing flow: the customer's Shopify language (`customer.locale`, set by the storefront she used),
one email in that language. If empty: English. Consent: marketing flows only reach customers with email marketing
consent = subscribed (Shopify enforces this for marketing emails). Order emails go to everyone and are never used to sell.

| Flow | Required data | Entry | Exit / suppression | Timing | Re-entry · duplicates | Dependencies | Test (expected result) | Limitations |
|---|---|---|---|---|---|---|---|---|
| **Delivered (T)** | Fulfilment delivery event | Order marked delivered | Never for cancelled orders | On the event | One per fulfilment (Shopify) | Courier/ops signal | Mark a test fulfilment delivered → one email in her language | With no signal, it never sends; it only confirms arrival (the guide is P1) |
| **W Welcome** | Consent, language | Subscribes (footer, welcome card, finder, checkout box) | Places an order (any payment, COD included) → stop; unsubscribes | W1 now · W2 day 2 · W3 day 5 · W4 day 9 | Once per customer, ever | Sender domain | New email signs up in AR → W1 AR within minutes; place an order → no W2 | Shopify Messaging's own exit condition is used: verify "exit if order placed" exists in the template |
| **K Checkout recovery** | Abandoned checkout with email, consent | Checkout started, not completed | **Any order created** (COD with payment pending counts: the checkout is completed), unsubscribe | K1 1 h · K2 24 h · K3 72 h | Per checkout; Shopify skips if she recently got one | — | Start checkout, leave → K1 at 1 h; start another and finish with COD → no K for it | Link opens Shopify's checkout; language of the reopened checkout to be checked in the test |
| **P1 Getting started** | Delivered order, steps bought | Delivered (§3) | Order cancelled, refused, fully refunded; unsubscribed | Next morning, ~9:00 Cairo | Once per delivered order; skip if she got a P1 in the last 30 days (repeat buyer) | Verified delivery | Deliver a Core Duo test order → P1-core next morning; cancel before → nothing | Version choice by Flow conditions on line items; 10 versions = 10 emails |
| **P2 Check-in** | P1 sent | P1 + 7 days | Cancelled, refunded, returned since | Day 7 after delivery | Once per delivered order | P1 | | |
| **RV Review (Judge.me)** | Fulfilled order | Fulfilled + 18 days | Refunded items, full refund, open return; cancelled (ops rule, to test); 7-day and 30-day cooldown; Judge.me unsubscribe | ≈ day 13–17 after delivery | One per order; cooldown 30 days | Judge.me settings | judgeme-setup.md tests 1–6 | No delivered trigger, no Arabic, no reminder, no Flow link on free |
| **C1 Bag** | Cart with email, consent | Cart left 2 h | Checkout started or order | 2 h | Per cart, 7-day gap | — | | Only customers Shopify can identify |
| **B1 Browse** | Viewed product, consent | Viewed, no cart | Cart, checkout, order; bought that product | 4 h | Per product, 14-day gap | — | | |
| **X1 Complement** | Delivered order, steps bought | Delivery + 21 days, a step missing | Bought that step since; cancelled/refunded | Day 21 | Once per customer per step | Verified delivery | | |
| **R1/R2 Restock** | `bts.due_*` dates (§5) | Due date reached | Reordered that product; cancelled/refunded order that set the date | R1 on due date · R2 +7 days | Restarts with each delivered order | Metafields, daily Flow | Set a due date to today on a test customer → R1 next run | The date is an estimate; copy never states it |

---

## 3. Delivery and cash on delivery

**Verified delivery = one of these, in this order of preference:**
1. **Courier integration** that writes Shopify fulfilment events (status *Delivered*). Shopify Flow's "Fulfillment event
   created" trigger can then start P1. Requirement for the courier: a Shopify app or API connection that updates tracking
   status, including *Delivered*, *Failed/Refused* and *Returned*. Ask the courier exactly this.
2. **COD paid = delivered.** A COD order is marked paid only when the courier has collected the cash, which proves
   delivery. Ops rule: mark COD orders as paid on the day the courier confirms collection (not when the money arrives
   in the bank). Flow trigger: "Order paid" + payment method COD.
3. **Ops tag** for prepaid (card) orders while no integration exists: tag the order `delivered` when the courier confirms.
   Flow trigger: "Order tags added".

Without one of these, no delivery-based email sends. P1 never runs on fulfilment alone.

**What each case does:**

| Case | Transactional | Welcome / K | P1 / P2 | RV (Judge.me) | X1 | Restock |
|---|---|---|---|---|---|---|
| COD order placed, unpaid | Confirmation sent | **Checkout recovery stops** (order exists); welcome stops | Wait for delivery | Waits (fulfilment clock) | — | — |
| Refused at the door | Ops cancels → cancellation email | — | Never (not delivered) | **Ops must cancel within 14 days of fulfilment** | Never | Never |
| Cancelled before shipping | Cancellation email | — | Never | Never (not fulfilled) | Never | Never |
| Returned after delivery | Refund email when refunded | — | If already sent, nothing more; P2 skipped | Skipped (open return / refund) | Skipped | Due date removed for those items |
| Fully refunded | Refund email | — | P2 skipped | Skipped | Skipped | Removed |
| Partial refund | Refund email (only that refund's items) | — | Continues | Refunded items excluded | Continues | Due date recalculated without the refunded units |
| Partial delivery / two shipments | Shipping email per shipment | — | P1 once, on the first delivered shipment, version from the whole order | One per order (Judge.me) | From last delivery | Each product from its own delivery |
| Mixed order (e.g. set + single) | — | — | Version from all steps in the order (P1-mix if no exact match) | First product only (setting "1 product per order") | Missing steps across the whole order | Units added per product |
| Repeat purchase | Normal | Already a customer: no welcome | Skip P1 if one sent in the last 30 days and no new step bought | 30-day cooldown | Only steps she still lacks | Due date extended (§5) |

---

## 4. Frequency cap: what can and can't be enforced

**Rule:** at most 1 automated marketing email in 24 hours and 3 in 7 days; checkout recovery may break the 24-hour rule;
order emails don't count.

| Where | Can it be enforced? | How |
|---|---|---|
| Between Shopify flows | **Probably yes, to verify in admin.** Shopify's marketing automations are Flow workflows and Flow can read and write customer metafields | Every marketing workflow: condition "`bts.last_marketing_at` is more than 24 h ago" → send → set `bts.last_marketing_at` = now. The 3-in-7 rule needs a second field (`bts.marketing_7d`, a list of dates). Not configured; the metafield definitions don't exist yet |
| Between Shopify and Judge.me | **No.** Judge.me can't read Shopify fields, and its Flow connection is paid. Shopify can't see Judge.me sends | **Kept apart by timing:** RV lands day 13–17 after delivery; P2 is day 7, X1 day 21. That is at least 4 days apart for any delivery time of 1–5 days. Welcome, checkout and browse flows have stopped by then (she has ordered). Restock is weeks later |
| Judge.me with itself | Yes | 7-day skip + 30-day cooldown (free) |

**Demonstration test (once configured):** a test customer gets K1, then is sent a W step the same day → W must wait.
Deliver a test order with a 1-day transit and with a 5-day transit → check dates of P2, RV and X1 never fall within 2
days of each other.

---

## 5. Replenishment data

Usage periods stay internal (never in copy). Starting hypotheses per unit: sunscreen 28 days, serum 35, cream 35,
cleanser 60. They are guesses to be replaced by real repurchase gaps.

| Data | Where | Values |
|---|---|---|
| Units per step | Product metafields `bts.units_c`, `units_s`, `units_m`, `units_d` (set 4 Dec on all 11 products) | e.g. Core Duo 1/1/0/0 · SPF Stock-Up 0/0/0/2 |
| Set contents | Product metafield `bts.bundle_items` | e.g. Core Duo = cleanser 1, serum 1 |
| Days per unit (hypothesis) | Shop metafield `bts.use_days` (JSON) | `{"d":28,"s":35,"m":35,"c":60}` |
| Due date per product | Customer metafields `bts.due_c`, `bts.due_s`, `bts.due_m`, `bts.due_d` (date) | On each delivered order: new due = max(today, current due) + units × days per unit, for each product in it (sets expanded, quantity counted) |
| Real repurchase gap | Not stored: computed from Shopify orders monthly | For each customer and product: days between delivery of one order and the next order of that product, divided by units bought. Median per product replaces the hypothesis once 30+ gaps exist |

Refunds remove the refunded units; a reorder before the due date pushes the date out instead of sending R1.

---

## 6. Analytics

**Names:** flows `BTS · <code> <name> · <EN|AR>` (e.g. `BTS · K1 Checkout recovery · AR`); one email per language so
results split by language.

**Link tags (every link in marketing emails):** `utm_source=bts_email` · `utm_medium=email` ·
`utm_campaign=<code>_<version>` (e.g. `p1-core_v1`) · `utm_content=<lang>` (in the paste files since 4 Dec; per-link names later if needed). Discount links carry the tags inside `redirect=`.
Judge.me links: `utm_source=judgeme`. If Shopify adds its own tags, keep both; check on the first test email.

**Measured per flow and language, weekly:**

| Metric | Source |
|---|---|
| Sent, delivered, clicks, unsubscribes, spam complaints | Shopify Marketing → each automation's report |
| Orders, revenue, revenue per recipient | Shopify Marketing (attributed) + UTM sessions in Analytics |
| Contribution profit | Revenue − product cost − delivery − discount − payment fees − refunds (needs cost per item in Shopify) |
| Repeat purchase rate | Shopify customer reports (2+ orders within 90 days) |
| Review rate, photo review rate | Judge.me: reviews written ÷ requests sent; reviews with photo ÷ reviews |
| COD refusal rate | Orders cancelled as refused ÷ COD orders (ops tag) |

Opens are not used to judge results (Apple Mail hides them).

**Incremental revenue (holdouts):** for P1, X1 and restock, keep 10% of eligible customers out (tag `bts-holdout`, set
at random once per customer, e.g. by the last digit of the customer number). Compare order rate and revenue per customer
over 60 days between the two groups. Shopify's attributed revenue is not proof; the holdout is. Run each for at least
4 weeks or 200 customers per group, whichever is later. Flow support for this condition: to verify.

**Growth OS:** everything above is readable through the Admin API (orders, customers, tags, metafields, marketing
activities) plus a Judge.me export. A weekly table with one row per flow × language × week (sent, delivered, clicks,
orders, revenue, unsubscribes, complaints, holdout result) is the interface.

---

## 7. Design checks done this round (automated, local)

| Check | Result |
|---|---|
| 60 previews × 320 px and 390 px: sideways scroll, two-line buttons, buttons ≥ 44 px, text ≥ 11 px, contrast, alt text | ✅ 0 issues (`node email/qa.mjs`, threshold raised to 44 px) |
| 28 site links resolve | ✅ 28/28 |
| Body text on phones | 15–17 px; small print raised: routine notes 15, row text 14, star note 15, footer 14 |
| Purchased vs suggested steps (P1) | Purchased steps bold, filled colour circle, green "✓ Yours / ✓ عندك" tag; other steps grey, outline circle |
| System fonts only (no custom fonts, like Gmail and Outlook) | Shots in review/emails/stress/*.fallback.jpg: layout holds; English headlines fall back to a condensed or regular sans |
| Dark mode (simulated full inversion, like the Gmail and Outlook apps) | review/emails/stress/*.dark.jpg: text readable; the logo keeps a white box (expected; safer than a vanishing logo) |
| Images blocked | review/emails/stress/*.imagesoff.jpg: alt text in the body font, all text and buttons still there |

**Not done (needs real inboxes, owner or a test tool):** Gmail (web, Android, iOS), Outlook (Windows desktop, web, app)
and Apple Mail (iOS, macOS) with real sends. Simulations above are not proof of how those clients render.
