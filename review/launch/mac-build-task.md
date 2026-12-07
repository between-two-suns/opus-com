# Build task for the Claude session on the owner's Mac (Chrome)

You are building the Between Two Suns email automations in the owner's Shopify admin, in Chrome, with Claude in
Chrome. The design and copy are approved and final. Your job is to enter them exactly, not to improve them.
Detailed click paths: `review/launch/owner-setup-checklist.md` (sections 4, 7, 8, 9). Read it and `CLAUDE.md` first.

## Rules (owner's, never break)

- **Turn nothing on.** Every automation and workflow is saved **OFF**. Never click "Turn on", "Activate" or "Send" to customers.
- Test emails go only to `hello@betweentwosuns.co`.
- Don't change payments, shipping, taxes, domain or DNS settings, customer data, orders, themes, or install or upgrade
  any app or plan. Judge.me stays on the **free** plan; if a setting needs a paid plan, skip it and note it.
- Don't edit copy or design. Paste files exactly. If something can't be built as written (a missing section type,
  action or setting), **stop that item**, screenshot it, note it, and go on with the next item.
- Every marketing automation has, as its first step after the trigger, the condition **Customer tags include
  `bts-test`**. Don't skip it: it's what makes testing safe.

## Order of work

1. **English order emails** (checklist §4). Five templates, paste the `.en.liquid` files from `notifications/`, set the
   subjects, Preview, Save. Don't open or change the Arabic translations.
2. **Judge.me** (checklist §7): the settings table and body text only. Don't run the tests (the owner does them with
   test orders).
3. **Messaging: Welcome and Checkout recovery** (checklist §8), English and Arabic branches, emails pasted from
   `review/emails/paste/` with subjects and preview text from `content/retention/email-copy.md`. Saved OFF.
   Also turn off Shopify's own automatic abandoned-checkout email (Settings → Checkout) so there aren't two.
4. **Flow workflows F2, F3, F4** (checklist §9), named exactly as written. Code steps: paste the three parts of each
   file in `tools/flow/` (Input query, Output schema, Code; marked inside each file). Skip F1 (no courier app yet).
   Saved OFF. If "Run code" isn't offered, stop F3/F4 and note it.

## When you finish

- Save a screenshot of each finished automation/workflow (whole canvas) and of each order email's preview (EN) in
  `review/launch/build-shots/` with clear names (e.g. `F3-delivered-record.png`, `W-welcome.png`).
- Write `review/launch/build-report.md`: one line per item, **built** / **skipped (why)**, plus anything that looked
  different from the checklist.
- Tell the owner: "Done. Go back to the cloud session and say: build done." That session re-installs the Arabic order
  emails (they go out of date when the English is pasted) and checks what you built.
