# Mac test run: email system end to end (3 short visits over 3 days)

The owner typing "Do review/launch/mac-test-task.md" is their OK for this test. That OK covers only these things:
- switching the 7 `BTS ·` workflows **on** for the test
- creating 2 test customers
- placing about 4 test orders on the password-protected store

Every workflow is gated to the `bts-test` tag, so only the test customers can receive anything.

## Rules

- Shopify admin and the storefront in Chrome only.
- **Don't change:** payments, shipping, taxes, domain, themes, apps, real customers or real orders.
- **Stop and report** if checkout offers no cash on delivery or no shipping rate. Don't fix settings.
- **Never turn on** Shopify's own "Recover abandoned checkout". Turn on only the 7 `BTS ·` workflows.
- **Storefront password:** ask the owner to type it into the password page. Never save it in a file.
- **Test addresses:** use the Gmail account that's signed in to Chrome, with plus tags. Gmail delivers both to the
  same inbox:
  - `name+btsar@gmail.com`
  - `name+btsen@gmail.com`

  Ask the owner which Gmail to use. In the report, write only "+btsar" / "+btsen", never the full address.
- Save screenshots in `review/launch/test-shots/`. Results go in `review/launch/test-report.md`.

## Visit A: today (about 1.5 h)

`git pull --rebase origin opus-build`

### A1. Switch on (Apps → Flow)

Open each of these, click **Turn on workflow**, and confirm:
1. `BTS · W Welcome`
2. `BTS · K Checkout recovery`
3. `BTS · Delivered · cash collected`
4. `BTS · Delivered · record`
5. `BTS · Daily 1 · restock dates`
6. `BTS · Daily 2 · P1 getting started`
7. `BTS · Daily 3 · P2 check-in`

📸 `A1-flow-list.jpg`: 7 Active, and "Recover abandoned checkout" still Inactive.

If Messaging asks to activate the emails used inside these workflows, activate those emails too. They can only reach
`bts-test` customers.

### A2. Test customers (Customers → Add customer)

| | AR | EN |
|---|---|---|
| Name | Test AR | Test EN |
| Email | `+btsar` | `+btsen` |
| Language | Arabic | English |
| Tag | `bts-test` | `bts-test` |
| Email marketing | **subscribed** | **subscribed** |

Saving a subscribed customer should start **W Welcome**, so W1 should arrive within a few minutes.

### A3. Marketing email test sends (Messaging)

For each draft, use **Send test** to its address: AR drafts to `+btsar`, EN drafts to `+btsen`.
- W2, W3, W4 (EN + AR)
- K1, K2, K3 (EN + AR)
- P1 "all" and P1 "mix" (EN + AR)
- P2 (EN + AR)

That's 20 test sends. W1 comes for real from A2.

### A4. Test orders (storefront in Chrome; the owner types the password)

1. **T1 · Arabic, cash, welcome code**
   - From `/ar`, as `+btsar`, add **The Full Ritual**.
   - Checkout: code **WELCOME75**, cash on delivery, any Cairo address.
   - Expect: the code is accepted, and an Arabic confirmation email with Arabic product names.
2. **T2 · Code limits**
   - Start another `/ar` checkout as `+btsar` and try WELCOME75 again. Expect: refused (she has an order now).
   - As `+btsen`, try WELCOME75 on an **SPF Stock-Up only** cart. Expect: refused.
   - Don't finish either checkout.
3. **T3 · Checkout recovery**
   - As `+btsen` (English site), add the Cleanser, go to the payment step and close the tab.
   - Note the time. K1 should arrive about 1 hour later.
4. **T8 · English, cash**
   - Wait until K1 has arrived (or 75 min have passed).
   - As `+btsen`, order **The Core Duo** plus a single **Daily Defense Sunscreen** (two lines), with cash on delivery.
   - Expect: an English confirmation, and **no K2** tomorrow.
5. **T6 · Refused**
   - As `+btsar`, order the **Cleanser** with cash on delivery.

### A5. Admin actions (Orders)

- **T1:**
  1. **Fulfill items** (no tracking, notify customer on). Expect: the Arabic shipping email.
  2. Then **Collect payment → Mark as paid**.

  Expect within a minute:
  - order tags `delivered` and `bts-recorded`
  - the order's metafield **delivered_at** filled

  📸 `A5-T1-order.jpg`, showing the tags, the payment method name and the metafields card.
- **T6:**
  1. Fulfill.
  2. Then **More actions → Cancel order** (reason: customer, restock on, notify on).

  Expect: the Arabic cancellation email, and no `delivered` tag.
- **T8:**
  1. Fulfill, then Mark as paid.
  2. Then **Refund**: refund the Sunscreen line only (quantity 1, restock on, notify on).

  Expect: the English refund email listing only the Sunscreen.

### A6. Inbox check (Gmail in Chrome)

- For every email that arrived, open it and take one screenshot.
  - Name each `A6-<email>-<ar|en>.jpg` (e.g. `A6-W1-ar.jpg`, `A6-confirm-ar.jpg`).
  - Write down the sender name and the subject.
- Click one shop link in W1. 📸 the address bar (`A6-utm.jpg`): it should contain `utm_source=bts_email`.
- Note anything that looks broken: images, right-to-left layout, buttons, a link that goes to `#`.

### A7. Report and push

1. Write the results in `test-report.md` as "Visit A", one row per test, with expected, seen and pass/fail.
2. Commit and push to `opus-build`.
3. Tell the owner: "Visit A done. Tell the cloud session: test A done. Come back after 9:30 tomorrow for visit B."

## Visit B: tomorrow after 9:30 Cairo time (about 20 min)

`git pull --rebase origin opus-build` first, and read any note the cloud session left in `test-report.md`.

1. **Gmail:**
   - expect **P1 "all"** in Arabic to `+btsar` (from T1)
   - expect **P1 "core"** in English to `+btsen` (from T8: the refunded Sunscreen doesn't count, so Core Duo decides)
   - expect **no K2** for `+btsen` (she ordered after abandoning)
2. **Orders:**
   - 📸 T1's tags: expect `bts-recorded`, `bts-restocked`, `bts-p1`, `bts-p1-sent`.
   - T6 must have no `bts-` tags.
3. **T5 · No duplicates:** on T1, remove the tag `delivered` → Save, then add it back → Save. Expect nothing new
   tomorrow.
4. **T9 · Unsubscribe:** in the `+btsen` P1 email, click **Unsubscribe** and confirm. Expect the customer page to show
   email marketing "Unsubscribed".
5. Report as "Visit B", push, and tell the owner: "Visit B done. Tell the cloud session: test B done."

## Visit C: the day after, after 9:30 (about 15 min)

1. **Gmail:**
   - expect **P2** in Arabic to `+btsar` (the cloud session will have moved T1's delivery date back 8 days)
   - expect **no second P1** for `+btsar` (T5)
   - expect **nothing** for `+btsen` (she unsubscribed)
2. **Switch off** all 7 `BTS ·` workflows. 📸 `C-flow-list.jpg`: all Inactive.
3. **Clean up:**
   - Cancel any open test orders, with restock on and notify **off**.
   - Archive T1, T6 and T8.
   - Keep the two test customers.
4. Report as "Visit C", push, and tell the owner: "Test done. Tell the cloud session: test C done."
