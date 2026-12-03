# Between Two Suns — customer lifecycle plan v2 (EN + AR)

Version 2, 2 December 2026, written after the owner's brief "Retention, conversion, email marketing & performance
optimization". Replaces `retention-plan.md` (kept for history). Email copy: `email-copy.md` (generated from
`tools/email/emails.mjs`). Designs: `review/emails/`. Nothing here is switched on; nothing has been sent to customers.

> **3 Dec 2026 (v3, owner's approval brief):** timings, launch phases, Judge.me (free plan), delivery/COD rules,
> replenishment data, analytics and the per-flow status now live in **`review/emails/implementation-matrix.md`**, which
> wins where the two differ. §3.2's frequency rule is unchanged, but the matrix shows what can and can't enforce it.

**Status words used below:** Planned · Designed · Built (exists in the store or theme, not live) · Tested · Approved
(owner) · Blocked (waiting on something named) · Deferred (later phase).

---

## 1. What changed from v1 (owner's corrections, accepted)

- **Email count:** v1 said 21 emails; it had **18 sequential steps**. v2 has the same 18 steps (10 automations), plus
  product variants (section 5). Each step exists in English and Arabic: **36 templates**, plus variants.
- **Checkout recovery has no code.** v1's rule allowed WELCOME75 in the first checkout email; v2 removes it. Recovery
  emails never carry a discount.
- **WELCOME75 now matches the site:** first order only (done 2 Dec, owner "A"): customer group "Customers who haven't
  purchased" added to the discount. Amount, EGP 800 minimum, once per customer, no end date unchanged. Not yet tested at
  checkout (test order).
- **Reviews:** verified buyers only; never rejected for a low rating; insults, spam, personal details and non-buyers
  rejected; genuine complaints answered publicly (owner "Sure"). The email no longer says "published as written".
- **Win-back:** no discount at launch (owner and Claude agree); timed by product, not a flat 75 days.
- **"The step your routine is missing" → "A step to complement your routine"**, and it assumes she may already use
  another brand.
- **Post-purchase education** is per product and starts on **verified delivery**, never on fulfilment.
- **Setup time:** v1's "2 hours" covered only basic owner clicks. Realistic estimate in section 13.

---

## 2. Rules for every marketing email

1. One email, one job, one main button. Phone first.
2. Approved copy only: lines are pulled from the website's copy files, so emails and site can't drift.
3. No fake urgency, no invented deadlines, no stock claims, no duration claims, no new efficacy claims, no review
   incentives, no "you need all four".
4. No discounts in recovery or replenishment. WELCOME75 only in the welcome flow, only to people who haven't ordered.
5. Marketing only to people who agreed. Transactional emails (order, shipping, delivery, cancel, refund) are separate.
6. One language per customer (section 6). Never both versions of the same email.
7. Every link carries tracking tags (section 10).

---

## 3. Priority, frequency and suppression

### 3.1 Priority (highest first)

| # | Communication | Why |
|---|---|---|
| 1 | Transactional (order, shipping, delivered, cancelled, refund) | Always sent; outside marketing limits |
| 2 | Checkout recovery K1–K3 | Highest intent |
| 3 | Bag recovery C1 | |
| 4 | Post-purchase education P1–P2 | She just bought |
| 5 | Welcome W1–W4 | |
| 6 | Restock R1–R2 | |
| 7 | Complement X1 | |
| 8 | Review request RV (Judge.me) | |
| 9 | Browse recovery B1 | Lowest intent |
| 10 | Win-back WB1–WB2, list care S1, campaigns | |

### 3.2 Frequency (starting rules, to be tuned with data)
- At most **1 automated marketing email in 24 hours** and **3 in 7 days** per customer.
- Exception: checkout recovery K1 may go out even if another marketing email went in the last 24 hours (her own
  unfinished order).
- Transactional emails don't count.
- **How it's enforced (to verify in admin):** each Flow-based automation writes the send time to a customer field
  `bts.last_marketing_at` and checks it before sending. If Shopify Messaging's built-in automations can't take that
  condition, the lower-priority flows (browse, complement, win-back) are built as custom Flow workflows that can, and the
  built-in ones keep Shopify's own duplicate protection.

### 3.3 Suppression matrix (row = the flow that wants to send; ✕ = don't send while the column is true)

| Wants to send ↓ / is true → | Order placed since entry | Checkout recovery running | Bag recovery running | Unsubscribed | Order cancelled / COD refused | Marketing email in last 24 h |
|---|---|---|---|---|---|---|
| K Checkout recovery | ✕ stop | — | — | ✕ | — | allowed (exception) |
| C Bag recovery | ✕ stop | ✕ stop | — | ✕ | — | ✕ wait |
| B Browse | ✕ stop | ✕ | ✕ | ✕ | — | ✕ wait |
| W Welcome | ✕ stop (moves to post-purchase) | ✕ pause | ✕ pause | ✕ | — | ✕ wait |
| P Getting started | — | — | — | ✕ (P1 is service-like but still marketing in Shopify) | ✕ never enters | ✕ wait (P1 has priority) |
| X Complement | ✕ if she bought that step | ✕ | ✕ | ✕ | ✕ never enters | ✕ wait |
| RV Review (Judge.me) | — | — | — | Judge.me's own unsubscribe | ✕ never enters | not controllable (Judge.me) |
| R Restock | ✕ stop if she reorders that product | ✕ | ✕ | ✕ | ✕ never enters | ✕ wait |
| WB Win-back | ✕ stop | ✕ | ✕ | ✕ | — | ✕ wait |
| S1 List care | — | — | — | ✕ | — | ✕ wait |

Re-entry: checkout and bag recovery can restart for a new checkout or bag after 7 days; welcome never repeats;
restock restarts with each delivered order; win-back once per 180 days.

---

## 4. Customer data (only what a flow uses)

| Field | Purpose | Stored in | Filled by | Used by | Status |
|---|---|---|---|---|---|
| Language (`en`/`ar`) | Send the right language | Shopify customer **locale** (set from the storefront language) + tag `lang:ar`/`lang:en` as backup | Shopify at checkout/account; theme sign-up form adds the tag | Every flow (segments on `customer_language`) | Planned (tag needs a small theme change) |
| Marketing consent + time | Legal basis to email | Shopify email consent (status, opt-in level, updated time) | Shopify | Every marketing flow | Built (Shopify native) |
| Consent source | Which form she signed up on | Tag `src:welcome-card` / `src:footer` / `src:finder` / `src:checkout` | Theme forms; Flow for checkout | Reporting, cost per subscriber | Planned |
| Finder result | Personalise W3, X1 | Tag `finder:oil` / `finder:tone` / `finder:full` (+ metafield `bts.finder_result` with answers) | Routine finder (section 9) | W3, X1 | Planned |
| Units due per product | Restock timing | Customer metafields `bts.due_spf`, `bts.due_serum`, `bts.due_cream`, `bts.due_cleanser` (dates) | Flow on verified delivery: delivered date + days × units (sets expanded via `bts.bundle_items`) | R1, R2, X1, WB | Planned |
| Delivered order | Start education, reviews, restock | Order tag `delivered` (or courier delivery event) | Courier integration or ops (section 7) | P, X, RV, R | Blocked: courier |
| COD refused / cancelled | Keep them out of delivery flows | Order tag `cod-refused`; Shopify cancel status | Ops / courier | All post-purchase flows | Planned |
| Last marketing send | Frequency rule | Customer metafield `bts.last_marketing_at` | Flow after each send | All marketing flows | Planned (to verify) |
| Orders, spend, first/last order, refunds, discounts | Segments, reports | Shopify native | Shopify | Segments, WB, reports | Built (native) |

Skin answers are preferences, not diagnoses, and are never shown back as medical statements. Everything above can be
read by the future Growth OS through the Admin API (customer tags, metafields, orders) with no change to the website.

**Segments to create (I can create these through the API once approved):** Arabic subscribers · English subscribers ·
Subscribed, no order · First-time customers · Repeat customers · Delivered in last 30 days · Finder: oil / tone / full ·
Restock due (each product) · Quiet 180 days.

---

## 5. The automations (copy: `email-copy.md`; designs: `review/emails/`)

| Flow | Steps | Trigger | Built with | Phase | Status |
|---|---|---|---|---|---|
| Welcome | W1 now · W2 day 2 · W3 day 5 · W4 day 9 | Signs up (email consent) | Messaging "Welcome" template | Before launch | Designed (W1–W3), copy W4 |
| Checkout recovery | K1 1 h · K2 24 h · K3 72 h | Abandoned checkout | Messaging "Abandoned checkout" | Before launch | Designed (K1), copy K2–K3 |
| Bag recovery | C1 2 h | Abandoned cart (subscribers) | Messaging "Abandoned cart" | Phase 2 | Copy |
| Browse recovery | B1 4 h, per product | Viewed product (subscribers) | Messaging "Abandoned product browse" | Phase 2 | Designed |
| Getting started | P1 next morning · P2 day 7 | Verified delivery | Custom Flow + Messaging | Phase 1 | Designed, 10 versions |
| Complement | X1 day 21 | Verified delivery, missing step | Custom Flow | Phase 2 | Copy + 4 variants |
| Review request | RV, target day 14 after delivery (free plan: fulfilment + 18 days) | Fulfilled (free plan) | Judge.me free | Phase 1 | Designed; settings sheet ready |
| Restock | R1 on estimated due date · R2 +7 days | `bts.due_*` = today | Custom Flow (daily) | Phase 2 | Designed (R1 sunscreen), 4 variants |
| Win-back | WB1 first-timer · WB2 repeat | Product window + 30 days | Custom Flow | Phase 3 | Copy |
| List care | S1 | No clicks/orders/visits 180 days | Custom Flow | Phase 3 | Copy |

**Personalisation by product.** P1, B1, X1 and R1 have one version per product (and per set for P1). In Shopify
Messaging this is done with one email per variant, chosen by a Flow condition on what she bought. If Messaging's own
product block can show "the product she viewed / bought" (to verify), B1 and R2 use it instead of separate versions.

---

## 6. Language routing

- **Source of truth:** the language she last shopped in. Shopify saves it on the customer when she checks out or signs up
  on `/ar`. Backup: the `lang:` tag set by our sign-up forms and by Flow from each order's language.
- **Rule:** Arabic if the customer language is Arabic, otherwise English. Each automation exists twice (EN and AR), each
  limited to its language segment, so nobody gets both.
- **Switching:** if she signs up in Arabic and buys in English, the latest order language wins from then on.
- **Unknown language (older records):** English, with the Arabic welcome sent only to `/ar` sign-ups.
- **Verified so far:** Shopify segments support `customer_language`. **To verify in admin:** that Messaging automations
  accept a segment or language condition.

---

## 7. Delivery verification (required before any delivered-order email)

A fulfilled order isn't a delivered order, especially with cash on delivery. Options, simplest reliable first:
1. **Courier app or tracking that posts "delivered" to Shopify** (Bosta and others offer Shopify apps). Flow trigger:
   fulfilment event = delivered. Best if the chosen courier supports it.
2. **Ops marks delivery:** from the courier's daily report, tag the order `delivered` (or `cod-refused`). Flow trigger:
   order tag added. Works with any courier; needs a daily 5-minute routine.
3. Never: "fulfilled + X days".

Until one of these exists, P, X, RV and R stay off. The transactional "Delivered" email follows the same rule.
**Status: Blocked on the courier.**

---

## 8. Shopify capability check

| Need | How in Shopify | Verified? | Owner action | Extra cost |
|---|---|---|---|---|
| Send marketing emails | Shopify Messaging (installed) | ✅ installed (API) | Brand settings | Free allowance, then a per-email charge shown in admin |
| Custom workflows, waits, conditions | Shopify Flow (installed 2 Dec) | ✅ installed (API) | — | Free |
| Language segments | Segment filter `customer_language` | ✅ in Shopify's segment language | — | — |
| First-order-only welcome code | Discount limited to "Customers who haven't purchased" | ✅ configured (API); ⬜ checkout test | Test order | — |
| Customer tags / metafields | Admin API + Flow actions | ✅ (API) | — | — |
| Built-in abandoned checkout / cart / browse / welcome templates | Messaging → Automations | ⬜ to see in admin | Open with Claude | — |
| Language or segment condition inside built-in automations | Messaging/Flow conditions | ⬜ | — | — |
| Custom HTML in emails | Messaging editor | ⬜ unknown; designs use only standard sections (image, text, button, product, discount, columns, divider) so they can be rebuilt either way | — | — |
| Cross-flow frequency cap | Flow field `bts.last_marketing_at` | ⬜ | — | — |
| Daily scheduled check (restock) | Flow "Scheduled time" trigger + "Get customer data" | ⬜ | — | — |
| Delivered events | Courier app / ops tag | ⬜ blocked: courier | Choose courier | Courier app may charge |
| Judge.me per-product request timing | Judge.me settings | ⬜ (may need a paid plan) | Check plan | If paid: needs owner approval |
| Sender authentication (SPF/DKIM/DMARC) | Settings → Notifications → Sender email → Authenticate | ❌ not possible yet: betweentwosuns.co isn't connected to the store | Connect domain + add DNS records | — |
| Send routine result to someone who didn't consent to marketing | Not possible with Shopify alone (Messaging sends only to subscribers) | ✅ known limit | Decide (section 9) | An app would cost money |

I can't create or switch on automations through my access; the owner clicks them in admin with my step list, and I
check the result through the API (segments, tags, metafields, discount) and with test sign-ups.

---

## 9. "Email me my routine" (routine finder)

**Proposal (theme change; current finder design kept):** on the result screen, one email field and a button.
- Sends the result to Shopify as a customer with tags `src:finder`, `finder:<result>`, `lang:<en|ar>`.
- A tag-added Flow sends the routine email (one per result × language) and starts the welcome flow. Duplicate sign-ups
  don't create a second customer or a second welcome (Shopify matches by email; welcome runs once).

**The limitation (needs your decision):** Shopify can only send this email to someone who agrees to marketing emails.
It can't send a one-off "here is your routine" to someone who said no. Two honest options:
- **A (recommended):** the button says "Email me my routine" and the line under it says "You'll also get our skincare
  emails. Unsubscribe any time." Clear and lawful; one field.
- **B:** a separate tick box for marketing. If she doesn't tick it, we can't email the routine; the result page offers
  "Save this page" instead.

Measured: finder starts, completions, email capture rate, routine → bag, routine → order, delivered revenue from
finder customers (tags + UTMs). **Status: Planned; demo for approval before any change.**

---

## 10. Measurement

### 10.1 Tracking tags on every email link
`utm_source=shopify_email · utm_medium=email · utm_campaign=<flow>` (welcome, checkout, bag, browse, getting-started,
complement, review, restock, winback, listcare) `· utm_content=<email>-<lang>` (e.g. `W1-ar`). Shopify Messaging may add
its own tags; keep ours consistent with them (to check in admin).

### 10.2 Weekly numbers (where to read them)

| Area | Measures | Where |
|---|---|---|
| Acquisition | sessions, sign-up rate, sign-ups by source tag, finder completions, cost per subscriber (ad spend ÷ sign-ups) | Shopify Analytics, customer tags, ads |
| Deliverability | sent, delivered, bounces, spam complaints, unsubscribes | Messaging reports |
| Engagement | unique clicks, click-to-order | Messaging reports (opens shown but not used for decisions) |
| Conversion | orders and revenue per recipient, by flow, email and language | Messaging + UTM reports |
| Retention | first-to-second order rate, time to second order, reorder gap per product, Stock-Up share, restock and win-back conversion | Shopify reports + monthly export |
| Cohorts | 30/60/90/180-day revenue per customer by first product, first set, source, language | Monthly export (sheet) |
| Profit | net revenue − product cost − packaging − delivery subsidy − COD/payment fees − refused-delivery cost − returns − acquisition = contribution margin | Monthly sheet; needs your costs |

### 10.3 Cash-on-delivery reconciliation (weekly)
Placed → confirmed → fulfilled → **delivered** → paid in → refused / returned / refunded. **Realised revenue** =
delivered and collected, minus refunds. Every automation's revenue is reported twice: as Shopify attributes it (placed
orders) and as realised revenue (delivered orders), because placed COD orders aren't money in the bank. Source: Shopify
orders with `delivered` / `cod-refused` tags + the courier's remittance report.

### 10.4 Testing changes
One change at a time (a subject, a timing). Don't decide on fewer than ~200 recipients per version. When monthly
volume allows (~1,000+ recipients a month in a flow), keep a 10% holdout group that gets no email, to measure the
sales the flow actually adds. The benchmark ranges in v1 are starting guesses, not targets.

---

## 11. Analytics and ads tracking

- **Google & YouTube** app (GA4, and Google Ads if used) and **Facebook & Instagram** app (Meta Pixel + Conversions API,
  which Shopify deduplicates). Both free, by Shopify. Owner installs; Claude checks.
- **Check with the test orders:** product view, add to bag, checkout start, purchase; EGP currency; order id; value after
  discounts; product ids for singles, sets and Stock-Ups; English and Arabic journeys; cash on delivery; one cancelled
  and one refunded order. Tools: GA4 DebugView and Meta Events Manager → Test events.
- **Consent:** set Shopify's cookie banner (Settings → Customer privacy) before ads start.
- **No duplicates:** no extra pixel code in the theme; one install per platform.
- Purchase events are **placed** orders. Realised COD revenue comes from 10.3, never from the ad platforms.

---

## 12. Deliverability checklist (before switching anything on)

| Item | Status | Owner step |
|---|---|---|
| Sender name "Between Two Suns" | Planned | Messaging → Brand |
| Reply-to hello@betweentwosuns.co reaches a monitored inbox | ⬜ confirm someone reads it daily | — |
| Domain betweentwosuns.co connected to the store | ❌ not connected | Online Store → Domains → Connect existing domain (your call: it's a domain setting) |
| Sender authentication (DKIM, SPF via Shopify's records) | Blocked by the above | Settings → Notifications → Sender email → Authenticate → add the shown DNS records at your domain company |
| DMARC record (`p=none` to start, with a report address) | Planned | Add at the domain company |
| Unsubscribe link in every marketing email | Automatic (Shopify) | — |
| Bounces and complaints | Automatic suppression (Shopify) | Watch weekly |
| Test sends to Gmail (Android) + Apple Mail (iPhone), both languages | Planned | A test inbox address |

I won't touch DNS or domain settings.

---

## 13. Roadmap, effort and who does what

| Phase | What | Claude | Owner | Depends on |
|---|---|---|---|---|
| **1 · Before launch** | Welcome W1–W4, checkout K1–K3, bag C1 (EN+AR); suppression basics; language routing; sender authentication; cancel and refund emails; WELCOME75 test; analytics apps + event check; expanded speed tests; Judge.me storefront widget off | Copy ✅, designs (7 of 9 rendered), segments, Flow steps list, theme tags on sign-up forms, checks: ~2 working sessions | Brand settings, domain + DNS, building automations with the step list (~3–4 h), apps, test inbox, test orders (~2 h) | Domain connection |
| **2 · After first deliveries** | Delivered verification, P1–P2, X1, RV, R1–R2, B1, finder email | Flows, variants, tests: ~2 sessions | Courier choice, daily `delivered` routine if needed | Courier |
| **3 · After ~3 months** | Win-back, list care, cohorts, contribution margin, timing tuning, first experiments | Reports + tuning: monthly | Cost inputs | Real data |
| **4 · Growth** | Predictive restock, lifetime-value prediction, cross-channel, Growth OS link | Only with a clear business case | — | Volume |

Ongoing: weekly 15-minute check of the numbers in 10.2 (owner or Claude), monthly review of timings.

---

## 14. Test scenarios (run with test accounts only; "Result" filled in when tested)

| # | Scenario | Expected | Result |
|---|---|---|---|
| 1 | English sign-up, no order | W1–W4 in English, days 0/2/5/9 | ⬜ |
| 2 | Arabic sign-up (/ar), no order | W1–W4 in Arabic only | ⬜ |
| 3 | Sign-up then orders within an hour | W1 only; W2–W4 stop; WELCOME75 accepted once | ⬜ |
| 4 | Subscriber views a product, leaves | B1 after 4 h (phase 2) | ⬜ |
| 5 | Views then adds to bag | C1 at 2 h; no B1 | ⬜ |
| 6 | Starts checkout | C1 stops; K1 at 1 h | ⬜ |
| 7 | Abandons checkout for 3 days | K1, K2, K3; nothing else those days | ⬜ |
| 8 | Orders after K1 | K2/K3 don't send; transactional only | ⬜ |
| 9 | Unsubscribes mid-flow | No further marketing; transactional continues | ⬜ |
| 10 | Signs up in Arabic, buys in English | Later emails in English | ⬜ |
| 11 | Buys one product, delivered | P1 for that product (+ sunscreen line), P2, X1 day 14, R1 on due date | ⬜ (phase 2) |
| 12 | Buys 2 × same product | Restock due date doubled | ⬜ |
| 13 | Buys a Stock-Up | Due date for 2 units; P1 single-product version | ⬜ |
| 14 | Buys the Full Ritual | P1 full routine; R1 per product as each is due, never the whole set | ⬜ |
| 15 | Buys a duo | P1 for its two steps; X1 for a missing step | ⬜ |
| 16 | COD order delivered | Delivered email + P1 only after delivery is confirmed | ⬜ |
| 17 | COD order refused | No P, X, RV, R; order tagged `cod-refused` | ⬜ |
| 18 | Order cancelled | Branded cancel email; no post-purchase flows | ⬜ |
| 19 | Partial refund | Refund email lists the refunded items; restock due recalculated | ⬜ |
| 20 | Full refund | Refund email; restock cleared | ⬜ |
| 21 | Reorders before reminder | Old reminder for that product cancelled | ⬜ |
| 22 | Recommended product unavailable | Email skipped or next product used | ⬜ |
| 23 | WELCOME75 on a second order | Rejected at checkout | ⬜ |
| 24 | Finder without consent (option B) | No email; page offers to save | ⬜ |
| 25 | Finder with consent | Routine email + welcome, one customer record | ⬜ |
| 26 | Qualifies for several flows at once | Only the highest priority sends that day | ⬜ |

---

## 15. Deliverables status (owner's list §41)

| # | Deliverable | Status | Where | Acceptance |
|---|---|---|---|---|
| 1 | Lifecycle architecture | Designed | this file §3–7 | Owner approves |
| 2 | Priority framework | Designed | §3.1 | Owner approves |
| 3 | Suppression matrix | Designed | §3.3 | Passes tests 3–9, 26 |
| 4 | Customer data structure | Designed | §4 | — |
| 5 | Segmentation | Designed (to create via API after approval) | §4 | Segments exist |
| 6 | English copy | Designed | `email-copy.md` | Owner approves |
| 7 | Arabic copy | Designed | `email-copy.md` | Owner + native read-aloud |
| 8 | Email design system | Designed | `tools/email/build.mjs` (modules) | Owner approves |
| 9 | Rendered previews | Designed: W1, W2, W3, B1, K1, P1, RV, R1 + order confirmation, cancel, refund (phone + desktop, EN + AR) | `review/emails/shots/` (JPG) | Owner approves; inbox tests pending |
| 10 | Capability assessment | Partly verified | §8 | All ⬜ resolved in admin |
| 11 | Restock architecture | Designed | §4, §5 | Tests 11–14, 19–21 |
| 12 | Finder email proposal | Planned (decision needed) | §9 | Owner picks A/B; demo |
| 13 | Deliverability checklist | Designed; blocked on domain | §12 | DKIM passes |
| 14 | Transactional templates | Built in repo (cancel, refund added; 5 × EN/AR); not installed | `notifications/` | Test orders 16–20 |
| 15 | Analytics architecture | Designed | §11 | Events verified |
| 16 | COD reconciliation | Designed | §10.3 | First weekly sheet |
| 17 | Measurement framework | Designed | §10.2 | — |
| 18 | Experimentation | Designed | §10.4 | — |
| 19 | Roadmap | Designed | §13 | — |
| 20 | Test matrix | Designed | §14 | All pass |
| 21 | Expanded speed tests | Tested (preview, 35 pages × 3 runs) | `review/launch/speed-full-2026-12-02.md` | Re-test on live after launch |
| 22 | Third-party scripts | Tested | same | Judge.me off until reviews |
| 23 | Owner action list | Designed | §16 | — |
| 24 | Launch checklist | Updated | `review/launch/launch-checklist.md` | — |

---

## 16. Owner actions (in order)

1. **Look at the email designs** (`review/emails/shots/` (JPG)) and say yes or what to change.
2. **Finder email: A or B** (§9).
3. **Domain:** connect betweentwosuns.co to the store when you're ready (domain settings are yours), then
   Settings → Notifications → Sender email → Authenticate and add the records at your domain company. I'll check them.
4. **Judge.me:** turn off the storefront widget (theme → Customize → App embeds), keep review requests on; set
   "verified buyers only"; check whether per-product timing needs a paid plan (if so, tell me; we use one 21-day delay).
5. **Tracking apps:** install Google & YouTube and Facebook & Instagram (free, by Shopify).
6. **A test inbox** (Gmail on a phone is ideal) for test sends.
7. **Test orders:** with a fresh email (WELCOME75 should work), then again with the same email (it should be refused);
   one cash-on-delivery order to cancel, one to refund.
8. **Courier:** when chosen, tell me how it reports deliveries.
