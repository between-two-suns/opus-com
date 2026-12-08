# Mac build task, round 3 (small): stop dead orders piling up in D3

Same rules as rounds 1 and 2: Shopify admin only, nothing turned on, no emails sent, no test sends, nothing else
changed. Everything stays **Inactive** / **draft**. About 10 minutes.

## 0. Start

`git pull --rebase origin opus-build`

## 1. Why

In `BTS · Daily 3 · P2 check-in`, two kinds of order never get the `bts-p2` tag:
- an order that is cancelled or refunded (`due` is false forever)
- an order whose customer fails the gate (not `bts-test` or not subscribed)

The daily query (`tag:bts-p1-sent AND -tag:bts-p2`, 100 orders, oldest first) would return them every morning for
ever. Once there are 100 of them, newer orders would never be reached. The fix tags them `bts-p2` so they drop out,
the same way D2 already tags gate failures `bts-p1`.

## 2. D3 · `BTS · Daily 3 · P2 check-in`

1. Open the first **Run code** step (the one running `p2-due.js`).
   - **Output schema:** replace it with the `type Output { … }` block from the top of `tools/flow/p2-due.js`
     (it now has a second field, `skip: Boolean!`).
   - **Code:** replace it with the whole of `tools/flow/p2-due.js`.
   - The input query stays as it is.
   - Save the step.
2. On the condition **"Run code due is equal to true"**, **False** branch, add:
   - Condition: **Run code skip is equal to true**
     - **True:** Add order tags `bts-p2`
     - **False:** nothing (the order is not due yet; it's tried tomorrow)
3. On the gate condition **"Tags is equal to bts-test AND … marketing state is equal to SUBSCRIBED"**, **False**
   branch, add: Add order tags `bts-p2`.
4. Leave everything else as it is. Save. The workflow stays **Inactive**.

## 3. D2 · `BTS · Daily 2 · P1 getting started` (one line)

In the gate condition (first step in the loop), add one more AND rule: order **financial status is not equal to
VOIDED**. The False branch already adds `bts-p1`. Save. Stays **Inactive**.

## 4. Report

- Screenshots in `review/launch/build-shots/`:
  - `D3-r3-skip.jpg` (the new skip branch)
  - `D3-r3-gate-false.jpg` (the gate's False branch)
  - `D2-r3-gate.jpg`
  - the workflow list showing all Inactive
- Add a short "Round 3" section to `review/launch/build-report.md`.
- Commit and push to `opus-build`.
- Tell the owner: "Done. Go back to the cloud session and say: round 3 done."
