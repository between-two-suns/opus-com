# Mac task: Flow redesign, with no code inside loops

**When:** do this in visit A, after the K1 check and **before** placing the test order (A4). Then carry on with A4.
The redesign has to exist before the order is marked paid.

## Why

Flow won't turn on the daily workflows: "Run code" can't sit inside a "For each" loop (Shopify's rule; "Wait" and
"Get data" can't either). The new design:
- All the per-order code runs **once per order**, in a workflow started by the order itself, where code is allowed.
- The two daily workflows keep only conditions, tags and sends.
- P2's date is a tag the daily search can find. Flow lets the search use dates, e.g.
  `{{ scheduledAt | date_plus: "7 days" }}`.

A new order field, **"Getting-started email version"** (`bts.p1_version`), already exists. The cloud session added it.

## Rules

Same as before:
- Flow only. Change nothing else.
- Test workflows stay gated to `bts-test`.
- No sends.

`git pull --rebase origin opus-build` first.

## 1. Turn OFF `BTS · Delivered · cash collected` (F2)

`BTS · Delivered · record` already records cash orders when they're marked paid. With F2 on as well, one payment
starts two changes a few seconds apart, and delivery could be counted twice. F2 stays off at launch too.

## 2. New workflow `BTS · Delivered · process`

- **Trigger:** Order updated. Watched field: **tags** only.
- **Condition:** all of these:
  - order tags include `bts-recorded`
  - tags do **not** include `bts-processed`
  - cancelled at does not exist
- **True**, in this order:
  1. **Add order tags** `bts-processed`. This comes first, so it runs once per order.
  2. **Run code**: the whole of `tools/flow/p1-version.js`, with the output schema from its header.
     - In the input query, use **`order`** (this workflow's trigger), not the For-each item.
     - Read the metafields through Flow metafield variables, as you did in round 2 (`p1`, `c`, `s`, `m`, `d`).
  3. **Update order metafield** `bts.p1_version` (Getting-started email version) = the version output of step 2,
     e.g. `{{ runCode.version }}`.
  4. **Run code**: the whole of `tools/flow/restock-dates.js`.
     - In the input query, use `order`, with the metafield variables as in D1.
     - The code reads `order` or the For-each item, so the code itself doesn't change.
  5. **The "only if not empty" customer-metafield updates:**
     - Copy them from `BTS · Daily 1 · restock dates`: select from the first condition under its Run code down to the
       last update, copy, and paste under step 4.
     - Point every `{{ runCode… }}` variable at **this** workflow's restock Run code. It's the second Run code here, so
       the name may be `runCode1`.
     - If copy and paste doesn't work between workflows, build the tree again as in D1.
- **False:** nothing.
- Save, then **Turn on** (for the test).

## 3. `BTS · Daily 1 · restock dates`

Its job is now step 2. Turn it off and **delete** it, after step 2 is saved and working.

## 4. Rebuild `BTS · Daily 2 · P1 getting started`

Rebuilding from scratch is fine; deleting steps orphans the ones under them. If you can, copy the 20 send steps from
the old one before deleting it.

- **Trigger:** Scheduled time, every day at 09:00 Cairo.
- **Get order data:** `tag:bts-recorded AND -tag:bts-p1`, sorted by created at, ascending, max 100.
- **For each** order:
  - **Gate condition:** all of these:
    - customer tags include `bts-test`
    - email marketing **SUBSCRIBED**
    - cancelled at does not exist
    - financial status ≠ REFUNDED
    - financial status ≠ VOIDED
  - **False:** Add order tags `bts-p1`.
  - **True:**
    1. Add order tags `bts-p1`.
    2. Condition: order metafield **Getting-started email version** exists **and** is not equal to `none`.
    3. If true:
       1. Add order tags `bts-p1-sent` and
          `bts-p2-on-{{ scheduledAt | date_plus: "7 days" | date: "%Y-%m-%d" }}`.
       2. Update customer metafield `bts.p1_order` =
          `{{ getOrderDataForeachitem.name }}|{{ getOrderDataForeachitem.updatedAt }}`.
       3. Language split: customer locale starts with `ar`.
       4. Then the chain of version checks on the **order metafield** (all, s, c, m, d, core, cpduo, trio, night, mix),
          each sending its P1 draft, as before.
- No Run code, no "ok" check, and no `last_marketing_at` update.
- Save. **Turn on** (for the test).

## 5. Rebuild `BTS · Daily 3 · P2 check-in`

- **Trigger:** Scheduled time, every day at 09:00 Cairo.
- **Get order data** (advanced query), sorted by created at, ascending, max 100:
  ```
  (tag:bts-p2-on-{{ scheduledAt | date: "%Y-%m-%d" }} OR tag:bts-p2-on-{{ scheduledAt | date_minus: "1 day" | date: "%Y-%m-%d" }}) AND -tag:bts-p2
  ```
- **For each** order:
  - Same 5-rule **gate**.
  - **False:** Add order tags `bts-p2`.
  - **True:** Add order tags `bts-p2` → language split → send the **P2** draft (AR or EN).
- Save. **Turn on** (for the test).

If Flow refuses the Liquid in the query or in the tag, screenshot the message and stop.

## 6. Check and report

1. 📸 these, in `review/launch/build-shots/`:
   - `R5-process.jpg`
   - `R5-D2.jpg`
   - `R5-D3.jpg`
   - `R5-flow-list.jpg` (the workflow list: W, K, record, process, Daily 2 and Daily 3 on; F2 and Shopify's recovery off;
     Daily 1 gone)
2. Add a section "Flow redesign" to `build-report.md`. Commit and push.
3. Carry on with **visit A, step A4** (the order). After marking it paid, the order should get these within a minute or
   two:
   - tags `bts-recorded` **and** `bts-processed`
   - the field **Getting-started email version** = `all`
4. Then the Arabic re-paste (`mac-arabic-repaste.md`).
