# Build report

Nothing was turned on. Every Flow workflow is **Inactive**; every marketing email is a **draft**. No test or customer
emails were sent. No payments, shipping, taxes, domain, themes, customer data or orders were changed, and no app or plan
was installed or upgraded. Proof: `build-shots/Flow-all-workflows-inactive.jpg`.

## Items

| Item | Status |
|---|---|
| §4 English order emails (5) | **Built.** Previews: `build-shots/EN-*-preview.jpg` |
| §7 Judge.me (free plan) | **Built, with exceptions** (see below) |
| §8 `BTS · W Welcome` | **Built, OFF.** Canvas: `build-shots/W-welcome-canvas-1/2/3.jpg` |
| §8 `BTS · K Checkout recovery` | **Built, OFF.** Canvas: `build-shots/K-checkout-canvas-1/2/3.jpg` |
| §9 F1 `BTS · Delivered · courier` | **Skipped** (no courier app, as instructed) |
| §9 F2 `BTS · Delivered · cash collected` | **Built, OFF.** Canvas: `build-shots/F2-delivered-cash-collected.jpg` |
| §9 F3 `BTS · Delivered · record` | **Skipped:** the trigger "Order tags added" is missing (see below) |
| §9 F4 `BTS · P1 Getting started + P2 Check-in` | **Skipped:** same missing trigger |

## Differences from the checklist

### §7 Judge.me
- **Request cooldown 30 days: not set.** The setting is under Request scheduling → "Limit review requests sent to a
  customer". It still shows "Unlimited": the dropdown would not take automated input. Setting it by hand takes one click.
- No reply-to setting exists. There is only the negative-review support email, which was left as it was.
- Logo upload needs a native file picker, so it was not done.
- Email colours and product prioritisation need a paid plan, so they were skipped.
- Products per request is set to 1.
- The Arabic line shows left-to-right in Judge.me's own preview.

### §8 W Welcome
- Structure: gate (`bts-test`) → locale starts with `ar` → AR and EN branches. Each branch runs W1 → 2 d → W2 → 3 d →
  W3 → 4 d → W4, with an "orders = 0" check before W2, W3 and W4.
- All 8 emails are drafts with the exact subject and preview text.
- The EN W3 template email was Active when opened. Editing it put it back to draft.

### §8 K Checkout recovery
- Shopify's default "Recover abandoned checkout" automation is turned **OFF**. It is still listed in Flow as Inactive.
  Settings → Checkout no longer has the old auto-send option; that email now lives in Messaging.
- The new workflow `BTS · K Checkout recovery` was created from Shopify's template.
- Structure:
  1. Trigger.
  2. Gate: customer tags include `bts-test`.
  3. Template filters, combined into one condition: from online store AND amount > 0.
  4. Locale starts with `ar` → AR and EN branches. Each branch:
     - Wait 1 h → check [no order since abandonment AND hours since last abandoned checkout > 24 AND inventory available] → **K1**
     - Wait 23 h → no-order check → **K2**
     - Wait 48 h → no-order check → **K3**

  So the emails go out at about 1 h, 24 h and 72 h.
- The template's filters are kept as written, but in combined steps. One consequence: the language split sits after
  those filters, not straight after the gate.
- **Worth checking:** "hours since last abandoned checkout > 24" is copied from Shopify's template, where the wait was
  10 h. It only blocks a customer who abandoned another checkout in the last day. If that's not what you want, delete
  that criterion.
- How each of the 6 emails was built:
  - Shopify's "Abandoned checkout" template.
  - Its text section deleted.
  - Custom Liquid section with the paste file placed **above** Shopify's checkout section, which shows the real
    products and the "Complete your order" button.
  - Exact subject and preview text. Left as draft.
  - Flow shows these steps as "Review" because the emails are drafts.
- K1 and K2 paste files: the sample "Full Ritual" product row and the `#checkout` links/button were removed, following
  the files' own note ("if the editor cannot, delete that line and keep Shopify's own checkout section"). The editor
  cannot set a checkout link inside Custom Liquid. K3 was pasted unchanged; its only `#checkout` is in the comment.
- The K2 and K3 source files have buttons with no link. They render as `href="#"`, a dead link, and need fixing in
  `tools/email/emails.mjs`.

### §9 Flow
- **F2:** the condition uses "at least one payment gateway name = `Cash on Delivery (COD)`". The store has no orders
  yet, so the exact COD gateway name could not be checked. Confirm it on the first COD test order.
- **F3 and F4 blocked.** Shopify Flow on this store has no "Order tags added" trigger. It is offered only by third-party
  apps (Workflow Companion, Workflow Trigger Extensions), and installing apps is not allowed. Shots:
  `build-shots/F3-F4-blocked-*.jpg`.
  - The nearest built-in trigger is "Order updated" (fires when chosen fields such as tags change). Using it would be
    a design change, so it was not done.
  - Whether "Run code" is offered was not reached.
  - The code parts for F3/F4 are ready in `tools/flow/` (`restock-dates.js`, `p1-version.js`, `frequency-check.js`).
- An empty draft named **"New Workflow"** (no trigger, Inactive) was left over from the F3 attempt. It does nothing;
  delete it in Flow when convenient.

---

# Round 2

Nothing was turned on. All 8 Flow workflows are **Inactive** and every marketing email is a **draft**. No test or
customer emails were sent, and no payments, shipping, taxes, domain, themes, customer data, orders, apps or plans were
changed. Proof: `build-shots/Flow-all-workflows-inactive-round2.jpg`.

## Items

| Item | Status |
|---|---|
| §1 K2 + K3 re-paste (EN, AR) | **Done, OFF.** `build-shots/K2-en-round2.jpg`, `K3-en-round2.jpg` |
| §2 Delete the empty "New Workflow" | **Done** |
| §3 D0 `BTS · Delivered · record` | **Built, OFF.** `build-shots/D0-delivered-record.jpg` |
| §3 D1 `BTS · Daily 1 · restock dates` | **Built, OFF.** `build-shots/D1-run-code.jpg`, `D1-restock-dates-1/2/3.jpg` |
| §3 D2 `BTS · Daily 2 · P1 getting started` | **Built, OFF.** `build-shots/D2-p1-1…5.jpg`, `D2-send-email-in-loop.jpg` |
| §3 D3 `BTS · Daily 3 · P2 check-in` | **Built, OFF.** `build-shots/D3-1…7.jpg` |

**Everything the task worried about is available:**
- "Run code"
- "Get order data" and "For each loop"
- "Send marketing email" inside "For each" (`D2-send-email-in-loop.jpg`)
- the "Scheduled time" trigger

So no gaps to report.

## Differences from the task and things to check

### §1 K2 / K3
- "Set the links exactly as in K1" means the same treatment as K1: the editor still can't put the checkout URL
  into a Custom Liquid section.
  - The `#checkout` button block was left out of the pasted copy.
  - Shopify's own checkout section (real products plus a "Complete your order" button) stays under the Custom Liquid,
    as in K1.
  - Nothing else in the files was changed. The text is unchanged, including K3's "This is our last reminder about this
    checkout." The tables were checked to be balanced.
  - Subjects and preview text are unchanged.
- The repo's paste files were not edited. Only the pasted copy differs.

### §3 General Flow notes
- **Run code can't use GraphQL aliases on nested fields.** It also can't read `metafield(namespace, key)` directly.
  Flow rejects both: "Query alias … is only allowed on top-level fields" and "Cannot query field metafield". The
  workaround is to create a Flow **metafield variable** for each metafield (Add variable → metafield → definition) and
  query it by name.
  - The names match what the code files read (`deliveredAt`, `dueC`, `p1`, `c`, `s`, `m`, `d`, …).
  - One exception: Flow gives customer `bts.last_marketing_at` the fixed name **`lastMarketingEmail`** and won't let it
    be renamed.
  - So `tools/flow/frequency-check.js` was changed to read `c.last || c.lastMarketingEmail` (committed with this
    report). Its header documents the Flow query.
- **Flow can't merge branches back together.** Where the task's steps come after an "if", those steps are repeated on
  each branch.
- All daily workflows: Scheduled time 09:00 every day, Cairo (GMT+2), start 8 Dec 2026, no end.
  - Get order data uses an advanced query, sorted by created at ascending, max 100 (the limit).
- Email steps show a "Review" badge in Flow because the emails are drafts.
- Each email: Blank template + Custom Liquid section with the paste file, with the exact subject and preview text.
  The body was checked visually after each paste.

### D0 Delivered · record
- **Trigger:** "Order updated". Watched fields: `displayFinancialStatus`, `tags` and `displayFulfillmentStatus`.
- **Condition 1:** `bts.delivered_at` does not exist AND cancelled-at does not exist AND financial status ≠ REFUNDED AND
  ≠ VOIDED.
- **Condition 2:** tags include `delivered` OR a fulfillment's display status = DELIVERED.
  - If yes: set `bts.delivered_at = {{ order.updatedAt }}` and add tag `bts-recorded`.
  - If no: a third check, payment gateway = `Cash on Delivery (COD)` AND financial status = PAID. If yes, the same two
    actions.
  - The editor can't put an AND group inside an OR, so the COD case is a separate step. The result is the same as the
    task's logic.
- **Check on the first COD test order:** the exact gateway name (same caveat as F2).

### D1 Daily 1 · restock dates
- The structure is as written:
  1. Claim tag `bts-restocked` first.
  2. Not-cancelled / not-refunded check.
  3. Run code `restock-dates.js`.
- "Only if its output isn't empty" means a condition before each of the four customer-metafield updates. Branches
  can't merge, so it's a full yes/no tree: every combination of C/S/M/D gets its own path to the updates it needs.
  That's about 30 steps. Values are `{{ runCode.dueC }}` etc.

### D2 Daily 2 · P1 getting started
- Gate (first step in the loop): customer tags include `bts-test` AND email marketing SUBSCRIBED AND cancelled-at does
  not exist AND financial status ≠ REFUNDED.
  - If no: add tag `bts-p1`.
  - If yes: Run code `p1-version.js` → Run code `frequency-check.js` → `ok` = true?
- **Order changed on purpose.** `bts-p1-sent`, `bts.p1_order` and `bts.last_marketing_at` are set **before** the
  email, not after. The email has 20 variants (10 versions × EN/AR), and with no branch merging, setting them after
  would mean repeating those three steps 20 times. They run in the same pass, right before the send.
  - If you want them strictly after the send, it can be done by adding those 3 steps under each of the 20 emails.
- After `ok` = true: add tag `bts-p1` → `version` ≠ none → tags and metafields → language split (customer locale starts
  with `ar`) → a chain of `version` checks (all, s, c, m, d, core, cpduo, trio, night, mix). Each match sends its P1
  draft from the §9 table.
- `bts.p1_order` = `{{ getOrderDataForeachitem.name }}|{{ getOrderDataForeachitem.updatedAt }}`;
  `bts.last_marketing_at` = `{{ scheduledAt }}`.
- The first D2 attempt was deleted and rebuilt from scratch: removing a step in Flow also orphans the steps under it.

### D3 Daily 3 · P2 check-in
- Built in the task's order:
  1. Run code `p2-due.js` → `due` = true.
  2. Gate: customer tags include `bts-test` AND SUBSCRIBED.
  3. Run code `frequency-check.js` → `ok` = true.
  4. Add tag `bts-p2`.
  5. Locale starts with `ar`: AR or EN **P2** draft, then `bts.last_marketing_at = {{ scheduledAt }}`.
- **Note:** because of this order, the `bts-test` gate is the second step in the loop, not the first. `p2-due` only
  reads the order and changes nothing, and the gate still comes before every action. Moving the gate first is a
  two-minute change if you want it to match the "gate first" rule exactly.
- `p2-due.js` was pasted unchanged. The query uses the `deliveredAt` metafield variable:
  `query { scheduledAt getOrderDataForeachitem { cancelledAt displayFinancialStatus deliveredAt { value } } }`.
- Subjects:
  - EN "How’s your skin feeling?" / "A quick check-in, and help if you need it."
  - AR "بشرتك عاملة إيه؟" / "سؤال سريع، ومساعدة لو محتاجاها."

### Process note
- During the build, other text on the Mac's clipboard got pasted into a few email bodies and one value field, because
  the clipboard was in use at the same time. Every case was caught on screen and re-pasted from the repo file, and the
  final drafts were checked visually.

---

# Round 3 (2026-12-08): dead orders in D3

Everything stays **Inactive**. Nothing was sent and no test sends were made. All 8 workflows are Inactive in the list
(`build-shots/Flow-all-workflows-inactive-round3.jpg`).

### D3 Daily 3 · P2 check-in
- **First Run code (`p2-due.js`):**
  - The output schema now matches the `type Output { … }` block in the file: `due` and `skip`.
  - The code is the whole current file (34 lines).
  - The input query is unchanged.
  - Both new outputs show in the variable picker (`runCode.due`, `runCode.skip`).
- **"Run code due is equal to true" → False:**
  - New condition "Run code skip is equal to true".
    - **True:** Add order tags `bts-p2`.
    - **False:** nothing.
  - Screenshot: `D3-r3-skip.jpg`.
- **Gate (`bts-test` AND SUBSCRIBED) → False:** Add order tags `bts-p2`. Screenshot: `D3-r3-gate-false.jpg`.
- On the canvas I dragged the two new tag steps apart, so each link line is clearly seen to come from the right branch.
  This only moved boxes; the logic is unchanged.

### D2 Daily 2 · P1 getting started
- The gate condition has one more AND rule: "display financial status is not equal to VOIDED". The False branch still
  adds `bts-p1`. Screenshot: `D2-r3-gate.jpg`.

---

# Flow redesign (2026-12-09, visit A, before the test order)

Done from `review/launch/mac-flow-redesign.md`. Flow only; nothing else changed. Every send stays gated to `bts-test`.
No test sends were made. Setting an email "active" in the editor sends nothing; Flow refuses to turn a workflow on while
any of its emails is still a draft.

| Step | What was done | Screenshot |
|---|---|---|
| 1. F2 `BTS · Delivered · cash collected` | Turned **off**. It stays off at launch. | `R5-flow-list.jpg` |
| 2. New `BTS · Delivered · process` | Trigger Order updated (tags only). Condition: tags include `bts-recorded`, no `bts-processed`, cancelled at does not exist. True: add `bts-processed` → Run code `p1-version.js` (input `order`) → Update order metafield `bts.p1_version` → Run code `restock-dates.js` (input `order`) → the "only if not empty" customer `bts.due_c/s/m/d` updates. **On** since 12:38. | `R5-process.jpg` |
| 3. `BTS · Daily 1 · restock dates` | It was never on. **Deleted** after step 2 worked on the test order. | `R5-flow-list.jpg` |
| 4. `BTS · Daily 2 · P1 getting started` | Rebuilt without code: 09:00 Cairo → `tag:bts-recorded AND -tag:bts-p1` (created at asc, 100) → loop → 5-rule gate (`bts-test`, SUBSCRIBED, not cancelled, ≠ REFUNDED, ≠ VOIDED). False: `bts-p1`. True: `bts-p1` → version exists and ≠ `none` → tags `bts-p1-sent` + `bts-p2-on-{{ scheduledAt \| date_plus: "7 days" \| date: "%Y-%m-%d" }}` → `bts.p1_order` → locale split → 20 version checks → 20 P1 emails. All 20 emails set active. **On** since 13:40. | `R5-D2.jpg` |
| 5. `BTS · Daily 3 · P2 check-in` | Rebuilt without code: 09:00 Cairo → the advanced query from the task, pasted exactly (Flow accepted the Liquid, no error) → loop → same 5-rule gate. False: `bts-p2`. True: `bts-p2` → locale split → P2 AR / EN. Both emails set active. **On** since 13:52. | `R5-D3.jpg` |

**Workflow list now:** W, K, record, process, Daily 2, Daily 3 **Active**. F2 and Shopify's own "Recover abandoned
checkout" **Inactive**. Daily 1 gone.

**Repo change:** `tools/flow/restock-dates.js` line 54 now has `catch {` instead of `catch (e) {`. Flow's code checker
refused the unused `e`. Nothing else in the code changed.

**Checked on the test order (#1001, A4):** after Mark as paid, within two minutes the order had tags `bts-recorded` and
`bts-processed`, `bts.delivered_at` was filled, and **Getting-started email version = `all`** (The Full Ritual). The
customer got `due_d` 2027-01-06, `due_s` and `due_m` 2027-01-13, `due_c` 2027-02-07: delivery day + 28 / 35 / 35 / 60
days, which matches the shop's `use_days`. The order field **"Counted for restock dates"** (`bts.restock_counted`) stays
empty. The redesign doesn't use it, so it can be deleted, or kept as a spare.

**Canvas note:** in Daily 2, a drag meant to pan the canvas moved the Arabic "core" send box a little. Only its position
changed; its link and email are the same.

---

# Re-paste after audit (2026-12-09, after visit A)

Done from `review/launch/mac-arabic-repaste.md`. Each file was copied fresh to the clipboard just before its paste and
checked byte for byte against the repo file. After each paste I checked the header comment (right file, right language)
and the last line number in the editor (= file lines + 1). Subjects, preview text and the Flow workflows were not
touched. Each email was opened through Edit → Continue (a draft of the live email), pasted, then set back to active, so
active emails stayed active.

| Where | What | State |
|---|---|---|
| W Welcome | W1–W4 AR, W1/W2/W4 EN (W3 EN skipped, file unchanged) | All **Active**. The Arabic now reads from the right. |
| K Checkout recovery | K1–K3 AR and EN | Pasted the whole file, then deleted Shopify's own "Abandoned checkout" section. The editor accepted the Liquid in all six. All **Active**. |
| Daily 2 · P1 | all 20 (P1, P1s/c/m/d, P1-core/cpduo/trio/night/mix, AR and EN) | All **Active**. The five "routine" emails share one subject, so each one was identified by its header comment before the paste. |
| Daily 3 · P2 | P2 AR (P2 EN skipped, file unchanged) | **Active**. |
| Order notifications | Order confirmation, Shipping confirmation, Delivered (the tracking-number one), Order canceled, Order refund: English "Email body (HTML)" only | Saved. Shopify accepted all five. Subjects and the Arabic versions untouched. |

34 Messaging pastes + 5 notification bodies in total.

- Screenshot: `build-shots/AR-repaste-W1.jpg` (Arabic W1 in the editor after the paste, reading right to left).
- One test send of the Arabic W1 went to the `+btsar` test address (step 4). No other sends.
- **Copy mismatch found:** the K2 (pay on arrival) emails, EN and AR, say delivery in Cairo and Giza is 100. The test
  order (#1001) was charged 118 at checkout. Either the email text or the shipping rate is wrong. Nothing was changed.
- **Next (cloud session):** install the Arabic order emails through the API, now that the English bodies are saved.

# Whole-bottle re-paste (2026-12-10, after visit B)

Done from `review/launch/mac-repaste-bottles.md`. 22 pastes: W2 and the 10 P1 emails, English and Arabic.

| Where | Emails | State |
|---|---|---|
| W Welcome | W2 EN, W2 AR | Both **Active** again |
| Daily 2 · P1 | P1 (all), P1s, P1c, P1m, P1d, P1-core, P1-cpduo, P1-trio, P1-night, P1-mix, EN and AR | All 20 **Active** again |

- Each email was opened through Edit → Continue (a draft of the live email). Each file was copied fresh, checked byte
  for byte against the repo file, pasted over the whole Custom Liquid section, then set back to active. All 22 were
  Active before and are Active after.
- The header comment was checked before each paste (the five "routine" emails share one subject). After each paste, the
  last line number was checked (= file lines + 1).
- In each preview, the product rows show whole bottles on a light coloured tile, and the Arabic ones read right to left.
- Screenshot: `test-shots/bottles-P1-ar-rows.jpg` (Arabic P1 "all", the four product rows in the editor preview).
- Subjects, preview text and the Flow workflows were not touched. **No sends.**
- **Clipboard note:** the first W2 Arabic paste put the wrong text in (something else on the Mac replaced the clipboard
  between the copy and the paste). The email was a draft at that moment, so nothing could send. I re-copied and pasted
  again, checked it, then set it active. After that, each file was copied only once the editor was open.

# P2 re-paste (2026-12-13, after visit C)

Done from `review/launch/mac-repaste-p2.md`. 2 pastes: P2 English and Arabic (Daily 3 · P2 check-in). Each file was
copied fresh and checked byte for byte, then pasted over the whole Custom Liquid section. The header comment and the last
line (13 = 12 lines + 1) were checked. The preview shows the headline "A week in." / «عدّى أسبوع.» and one help line in the
footer ("A real person reads every message." / «في حد مننا بيقرا كل رسالة.»). Both emails were Active before and are
Active again. The Daily 3 automation itself stays Inactive (switched off at the end of the test, visit C). Subjects,
preview text and Flow untouched. No sends.

# Re-paste after full email check (2026-12-13)

Done from `review/launch/mac-repaste-audit.md` (DECISIONS 459). Each file was copied fresh and checked byte for byte
just before its paste. No sends. Flow workflows untouched.

| Where | What | Check on screen | State |
|---|---|---|---|
| K1 EN | Custom Liquid replaced; **preview text** set to "The products you picked are still in your checkout." | Headline "Still thinking it over?"; one reply line; 14 lines | **Active** again |
| K1 AR | Custom Liquid replaced; **preview text** set to «المنتجات اللي اخترتيها لسه في طلبك.» | Headline «لسه بتفكّري؟», reads from the right; one reply line; 14 lines | **Active** again |
| K2 EN | Custom Liquid replaced | FAQ: "Delivery in Cairo and Giza is EGP 100, and free on orders of EGP 1,200 or more"; 13 lines | **Active** again |
| K2 AR | Custom Liquid replaced | FAQ: «100 ج.م» and «1,200 ج.م», reads from the right; 13 lines | **Active** again |
| Order confirmation (EN) | Email body (HTML) replaced | Header "confirmation · English", ends at line 58 `</html>` | Saved |
| Shipping confirmation (EN) | Email body (HTML) replaced | Header "shipping · English", ends at line 43 `</html>` | Saved |
| Delivered (EN) | Email body (HTML) replaced | Header "delivered · English", ends at line 43 `</html>` | Saved |
| Order canceled (EN) | Email body (HTML) replaced | Header "cancelled · English", ends at line 39 `</html>` | Saved |

- K1 and K2 subjects unchanged; K2 preview text unchanged. K3 not touched. All 6 K emails show Active; the K
  automation itself stays Inactive (switched off after the test).
- Order refund and all Arabic notification versions not touched. Subjects unchanged.
- The Chrome connection dropped once during the shipping-confirmation paste. Afterwards the file was copied and pasted
  again, checked, then saved.
- In Shopify's sample preview data for K1/K2, the "Clear & Protect Duo" line has no photo; that comes from the sample
  checkout, not from our code.
- **Next (cloud session):** install the Arabic order emails through the API, now that the English bodies are saved.

## Round 465 (in progress: stopped at the usage limit)

- **C1 bag reminder:** done. `BTS · C1 · bag reminder`, wait 2 hours, gate `bts-test`, locale split to C1 AR/EN (Custom Liquid, subjects and previews from the table). Inactive. Emails left as Draft. The gate sits after the template's own checks. Shots: 465-C1-ar.jpg, 465-C1-flow.jpg.
- **B1 browse reminder:** done. `BTS · B1 · browse reminder`, wait 4 hours, gate `bts-test`, then handle checks serum → sunscreen → moisturizer → cleanser, each with a locale split to its AR/EN email. Inactive. Emails left as Draft. Shots: 465-B1-ar.jpg, 465-B1-flow.jpg.
- **Delivered · process (§3):** partly done, in an unapplied Draft version (the live version is unchanged and the workflow is still Inactive).
  - Run code replaced with `tools/flow/restock-dates.js`. The second description in its output schema spans two lines, which Flow rejects; I joined it onto one line. Please fix the file header the same way.
  - Tag steps added under the cleanser update and the first serum update (Remove old/wait tags, then Add new due tag). They hang as a parallel branch under the metafield update, because Flow's "+" on a step that already has a child starts a new branch.
  - Still to do: the other serum update, 4 moisturizer and 8 sunscreen updates, then Apply changes.
- **Not started:** §4 Daily 4 (R1), §5 Daily 5 (R2), §6 Judge.me, final list screenshots.
