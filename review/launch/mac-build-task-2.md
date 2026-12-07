# Build task 2 for the Claude session on the owner's Mac (Chrome)

Follow-up to `mac-build-task.md`. The same rules apply: **turn nothing on**; test emails only to
`hello@betweentwosuns.co`; don't touch payments, shipping, taxes, domain or DNS, customer data, orders, themes, apps
or plans; don't change copy or design; if something can't be built as written, stop that item, screenshot it, note
it and move on.

## 0. Sync first

1. `git pull --rebase origin opus-build` to get the updated K2/K3 files, the new Flow code and this task.
2. Commit last round's `review/launch/build-report.md` and `review/launch/build-shots/` and push to `opus-build`. Use
   the commit footer in CLAUDE.md with your own session URL.

## 1. Checkout recovery: fix the K2 and K3 buttons (4 emails)

In `BTS · K Checkout recovery`, re-paste **K2 and K3, English and Arabic**, from `review/emails/paste/`. The files now
mark the main button `#checkout`, the same way K1 does. Then set those links to the checkout link exactly as you did
in K1. Subjects and preview text don't change. Save. The automation stays OFF.

## 2. Delete the empty "New Workflow" left from last time

## 3. Delivery and getting-started workflows (replaces F3 and F4)

Flow here has no "Order tags added" trigger, so the design changes:
- One small workflow records the delivery.
- Three daily workflows do the rest at 9:00.

Each daily workflow claims an order with a tag before acting on it. It runs once a day, so the same order can't be
handled twice.

Code files are in `tools/flow/`. Each has three parts to paste, marked inside the file:
- **Input query:** in a "For each" loop, use the loop item's real name where the file says
  `getOrderDataForeachitem`. The code accepts any loop-item name.
- **Output schema**
- **Code**

### D0 · `BTS · Delivered · record` (data only, no emails)

**Trigger:** Order updated.

**Condition:** all of these must be true:
- order metafield `bts.delivered_at` is empty or doesn't exist
- `cancelledAt` is empty
- financial status is not REFUNDED and not VOIDED
- **any one** of these:
  - order tags include `delivered`
  - payment gateway names include `Cash on Delivery (COD)` **and** financial status is PAID
  - any fulfillment's display status is DELIVERED

**Actions:**
1. Update order metafield `bts.delivered_at` (date and time) = `{{ order.updatedAt }}`
2. Add order tags: `bts-recorded`

Keep F2 as it is. It's harmless, and it gives the team a visible `delivered` tag.

### D1 · `BTS · Daily 1 · restock dates` (data only, no emails)

**Trigger:** Scheduled time, every day, **09:00** in the store's time zone (Cairo).

1. **Get order data**, query `tag:bts-recorded AND -tag:bts-restocked`, oldest first, the most it allows.
2. **For each** order:
   1. **Add order tags** `bts-restocked`. Always first: this is the claim.
   2. Condition: the order is not cancelled and not refunded.
   3. **Run code:** `restock-dates.js`
   4. Four **Update customer metafield** actions, each only if its output isn't empty:
      - `bts.due_c` = `dueC`
      - `bts.due_s` = `dueS`
      - `bts.due_m` = `dueM`
      - `bts.due_d` = `dueD`

### D2 · `BTS · Daily 2 · P1 getting started` (marketing)

**Trigger:** Scheduled time, every day, 09:00.

1. **Get order data**, query `tag:bts-recorded AND -tag:bts-p1`.
2. **For each** order:
   1. Condition: customer tags include `bts-test`, customer email marketing is SUBSCRIBED, the order is not cancelled
      and not refunded.
   2. **If no:** Add order tags `bts-p1`, and stop for this order.
   3. **If yes:** Run code `p1-version.js`, then Run code `frequency-check.js`.
   4. **If `ok` is false:** do nothing. It's tried again tomorrow.
   5. **If `ok` is true:**
      1. Add order tags `bts-p1`.
      2. If `version` is `none`, stop.
      3. Otherwise **Send marketing email**: the P1 version from the table in owner-setup-checklist §9, Arabic if the
         customer's language starts with `ar`, otherwise English.
      4. Add order tags `bts-p1-sent`.
      5. Update customer metafield `bts.p1_order` = `{{ order.name }}|{{ order.updatedAt }}` (use the loop item's
         fields).
      6. Update customer metafield `bts.last_marketing_at` = the scheduled time.

### D3 · `BTS · Daily 3 · P2 check-in` (marketing)

**Trigger:** Scheduled time, every day, 09:00.

1. **Get order data**, query `tag:bts-p1-sent AND -tag:bts-p2`.
2. **For each** order:
   1. Run code `p2-due.js`. If `due` is false, do nothing.
   2. Condition: customer tags include `bts-test` and the customer is still SUBSCRIBED.
   3. Run code `frequency-check.js`. If `ok` is false, do nothing (tried tomorrow).
   4. If all is fine:
      1. Add order tags `bts-p2`.
      2. Send **P2** (EN or AR).
      3. Update customer metafield `bts.last_marketing_at` = the scheduled time.

**Save all four workflows OFF.**

**If something isn't available:**
- No "Run code".
- No "Get order data" or "For each".
- "Send marketing email" can't be used inside "For each".
- No "Scheduled time" trigger.

If you hit any of these, build what you can. For each gap, screenshot the list of what *is* offered and write it in
the report.

## 4. Report

- Add to `review/launch/build-report.md` (a new section "Round 2").
- Save screenshots in `review/launch/build-shots/` (e.g. `D0-delivered-record.png`, `D2-p1.png`).
- Commit and push to `opus-build`.
- Tell the owner: "Done. Go back to the cloud session and say: round 2 done."
