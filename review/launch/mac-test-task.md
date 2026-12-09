# Mac test run: short test of the email system (2 visits + 1 inbox glance)

The owner typing "Do review/launch/mac-test-task.md" is their OK for this test. That OK covers only these things:
- switching the 7 `BTS ·` workflows **on** for the test
- creating 1 test customer
- placing 1 test order on the password-protected store

Every workflow is gated to the `bts-test` tag, so only the test customer can receive anything.

## Rules

- Shopify admin and the storefront in Chrome only.
- **Don't change:** payments, shipping, taxes, domain, themes, apps, real customers or real orders.
- **Stop and report** if checkout offers no cash on delivery or no shipping rate. Don't fix settings.
- **Never turn on** Shopify's own "Recover abandoned checkout". Turn on only the 7 `BTS ·` workflows.
- **Storefront password:** ask the owner to type it into the password page. Never save it in a file.
- **Test address:** use the Gmail account that's signed in to Chrome, with a plus tag (`name+btsar@gmail.com`). Gmail
  delivers it to the same inbox. Ask the owner which Gmail to use. In the report, write only "+btsar", never the full
  address.
- Save screenshots in `review/launch/test-shots/`. Results go in `review/launch/test-report.md`.

## Visit A: today (about 30 min plus a 1-hour wait)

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

If Messaging asks to activate the emails used inside these workflows, activate those emails too. They can only reach
`bts-test` customers.

📸 `A1-flow-list.jpg`: 7 Active, and "Recover abandoned checkout" still Inactive.

### A2. Test customer (Customers → Add customer)

Create the customer:
- Name: Test AR
- Email: `+btsar`
- Language: **Arabic**
- Tag: `bts-test`
- Email marketing: **subscribed**

Save. **W1** (welcome) should arrive in Arabic within a few minutes.

### A3. Abandoned checkout

1. On the storefront (the owner types the password), go to `/ar` and add the **Cleanser** to the cart.
2. Go to checkout, enter the `+btsar` email and a Cairo address, reach the payment step, and close the tab.
3. Note the time. **K1** should arrive in Arabic about 1 hour later.

### A4. The order (after K1 has arrived, or 75 min have passed)

1. From `/ar`, as `+btsar`, order **The Full Ritual** with code **WELCOME75** and **cash on delivery**.
2. Expect:
   - the code is accepted
   - an Arabic confirmation email with Arabic product names
3. In admin, open the order:
   1. **Fulfill items** (no tracking, notify customer on). Expect the Arabic shipping email.
   2. **Collect payment → Mark as paid.**
   3. Wait 2 minutes and reload. Expect:
      - tags `delivered` and `bts-recorded`
      - the metafield **delivered_at** filled

      📸 `A4-order.jpg`, showing the tags, the **payment method name** and the metafields card.

### A5. Inbox (Gmail in Chrome)

1. Open each email that arrived: W1, K1, confirmation and shipping.
2. Take one screenshot of each: `A5-W1.jpg`, `A5-K1.jpg`, `A5-confirm.jpg`, `A5-shipping.jpg`.
3. Note the sender name, the subject, and anything broken: images, right-to-left layout, buttons, a link that goes to
   `#`.

### A6. Report and push

1. Write "Visit A" in `test-report.md`, one row per check, with expected, seen and pass/fail.
2. Commit and push to `opus-build`.
3. Tell the owner: "Visit A done. Tell the cloud session: test A done. Come back after 9:30 tomorrow for visit B."

## Visit B: tomorrow after 9:30 Cairo time (about 10 min)

Design changed on 9 Dec: see `mac-flow-redesign.md`.

`git pull --rebase origin opus-build` first, and read any note the cloud session left in `test-report.md`.

1. **Gmail:** expect **P1 "all"** (getting started, Full Ritual version) in Arabic, **once**. 📸 `B-P1.jpg`.
2. **The order:**
   - Expect tags `bts-recorded`, `bts-processed`, `bts-p1`, `bts-p1-sent` and `bts-p2-on-<a date 7 days ahead>`.
     📸 `B-order.jpg`.
   - **For the test only:** remove that `bts-p2-on-…` tag and add `bts-p2-on-<tomorrow's date>` (format `YYYY-MM-DD`),
     so P2 comes tomorrow instead of in 7 days.
3. Report as "Visit B", push, and tell the owner: "Visit B done. Tell the cloud session: test B done."

## Visit C: the morning after, after 9:30 (about 5 min)

1. **Gmail:** expect **P2** (check-in) in Arabic, **once**. 📸 `C-P2.jpg`. The order now also has the tag `bts-p2`.
2. **Switch off** all the `BTS ·` workflows that were on for the test. 📸 `C-flow-list.jpg`: all Inactive.
3. **Clean up:**
   - Cancel the test order (restock on, notify **off**), then archive it.
   - Keep the test customer for later tests.
4. Report as "Visit C", push, and tell the owner: "Test done. Tell the cloud session: test C done."
