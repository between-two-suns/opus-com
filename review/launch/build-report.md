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
