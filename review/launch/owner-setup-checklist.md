# Between Two Suns — your setup checklist (email system and launch)

4 December 2026. This is the only list you need. Do the items in order. Tick each one, and send me a screenshot where it
says 📸. Admin menu names can change a little. If a screen doesn't match, send me a screenshot and I'll give you the
right clicks.

**Already done by me (no action from you):**
- Arabic versions of all five order emails are installed: confirmation, shipping, delivered, cancelled and refund.
  Delivered now says «شوفي طلبك» / "View your order", and every order email shows the Arabic product names.
- Store data fields for delivery, restock and frequency control:
  - order: `delivered_at`, `restock_counted`
  - product: units per step, filled in for all 11 products
  - shop: days per unit
  - customer: restock dates, last marketing email, last getting-started email
- Two subscriber segments: "BTS · Subscribers · Arabic" and "BTS · Subscribers · English".
- Link tracking on every link in the marketing emails (`utm_source=bts_email`, `utm_campaign=<email>_v1`, `utm_content=en|ar`).
- The three code steps for Flow (`tools/flow/`), checked with 28 sample orders.

**Why the rest needs you:** my access can't create Flow workflows or Messaging automations. Shopify only lets approved
apps do that by API. The email templates, the code steps and the data fields are ready, so building is copy and paste.
Plan about 3–4 hours. If you'd rather I click through it, connect your Mac and Chrome to this session and I'll build it
all in your admin, everything switched off.

**Safety rule for testing:** every marketing workflow gets a first step "Customer tags include `bts-test`". With that
step in place, only your test customers can get anything, even while a workflow is on. Removing that step is the
activation (step 12), and you decide when.

---

## 1. Domain and sender authentication (before any marketing email) · 30 min + waiting time

1. **Settings → Domains → Connect existing domain** → type `betweentwosuns.co` → follow Shopify's steps at your
   domain company (they show the exact records). Wait until the domain shows **Connected**.
2. **Settings → Notifications → Sender email** → set it to `hello@betweentwosuns.co` → Save.
3. On the same page, click **Authenticate** (or "Authenticate domain"). Shopify shows several **CNAME** records.
4. Log in at your domain company → DNS settings for betweentwosuns.co → add each CNAME exactly as shown (Name and
   Value). Don't change or delete any existing record.
5. Still in DNS, add one **TXT** record:
   - Name: `_dmarc`
   - Value: `v=DMARC1; p=none; rua=mailto:hello@betweentwosuns.co`

   If a `_dmarc` record already exists, don't add a second one. Send me its value instead.
6. Back in Shopify → Sender email → **Verify** (or wait, it can take up to 48 h) until it says **Authenticated**. 📸
7. Check `hello@betweentwosuns.co` receives mail: replies to every email go there.

## 2. Business address · 5 min

**Settings → General → Store details → Store address → Edit.** Enter the company's real business address (Nuu Group
for Cosmetics) → Save. Marketing emails must show it in the footer, and Shopify adds it automatically.

## 3. Logo and brand · 10 min

1. **Settings → Notifications → Customize email templates** (or "Email templates" → Customize) → Logo → upload
   `notifications/bts-email-logo.png` → width **156** → Save. (Order emails.)
2. **Marketing → Automations** (or the Shopify Messaging app) → **Brand settings** (or "Brand kit") → logo: the same file;
   colours: text `#20233A`, buttons `#20233A` with white text, background white → Save. (Marketing emails.)

## 4. Order emails, English · 30 min

For each email below: **Settings → Notifications → Customer notifications →** open it → **Edit code** → select all and
delete → paste the whole `.en.liquid` file from the `notifications/` folder → **Preview** → set the subject → **Save**.

| Email in Shopify | File | Subject |
|---|---|---|
| Order confirmation | `order-confirmation.en.liquid` | `We've got your order {{ order_name }}` |
| Shipping confirmation | `shipping-confirmation.en.liquid` | `Your order {{ order_name }} is on its way` |
| Delivered (under Shipping) | `delivered.en.liquid` | `Your order {{ order_name }} has arrived` |
| Order canceled | `order-cancelled.en.liquid` | `Your order {{ order_name }} has been cancelled` |
| Refund notification | `refund.en.liquid` | `Refund update for order {{ order_name }}` |

Then **tell me "English pasted"**. Shopify marks the Arabic versions as outdated when the English one changes, so I
re-install the Arabic ones (2 minutes). Don't touch the Arabic yourself.

Ops rule from now on: **record a cash-on-delivery refund in Shopify only after the InstaPay transfer has gone**. The
refund email says the money has been sent.

## 5. Shipping rates · 15 min (when the courier confirms its prices)

**Settings → Shipping and delivery → Shipping → General shipping rates → Manage.**
1. Under Egypt, click **Create zone** → name `Cairo and Giza` → tick only Cairo and Giza → Done. Add two rates:
   - `Delivery`: EGP 100, condition order price **0 to 1,199.99**
   - `Free delivery`: EGP 0, condition order price **1,200 and up**
2. **Create zone** → `Outside Cairo and Giza` → tick all other governorates → add:
   - `Delivery`: EGP 150, order price 0 to 1,199.99
   - `Delivery`: EGP 50, order price 1,200 and up
3. Delete the old flat EGP 118 rate and the empty International zone (if you don't ship abroad) → **Save**.
4. Arabic names: **Settings → Languages → Arabic → Translate → Shipping**:
   - `Delivery` → `التوصيل`
   - `Free delivery` → `توصيل مجاني`

Tell me when it's done. I'll check the checkout shows the right fee in both languages. The site text already says 1,200.

## 6. Courier · 1 conversation

Ask the courier exactly this: **"Do you have a Shopify app or API that updates the order's tracking status in Shopify,
including Delivered, Failed / Refused and Returned?"**
- **Yes, free:** install their app, connect it and send me its name. Delivery emails then start by themselves.
- **Yes, paid:** tell me the price first. A paid app needs your OK, so nothing gets installed without it.
- **No:** use the ops rules below. They work with any courier.

**Ops rules (from the first order, whichever courier):**
1. **Cash on delivery:** mark the order **Paid** on the day the courier confirms it collected the cash. Not when the
   money reaches the bank. "Paid" is how the system knows it was delivered.
2. **Card orders:** when the courier confirms delivery, add the tag `delivered` to the order (Orders → open → Tags).
3. **Refused or returned:** cancel the order in Shopify within **14 days of fulfilment** (refund if paid). After that,
   Judge.me can no longer stop its review email.

## 7. Judge.me (free plan) · 30 min

**Apps → Judge.me →** settings for review requests (Judge.me calls them "Requests" or "Review request emails").

| Setting | Value |
|---|---|
| Send request when order is | **Fulfilled** |
| Wait (domestic) | **18 days** |
| Products per request | **1** |
| Request cooldown | **30 days** |
| Reply-to / "Send replies to" | `hello@betweentwosuns.co` |
| Email body | The two lines below (English first, then Arabic) |
| Styling (if free allows) | Logo `bts-email-logo.png` · button `#20233A` white text · stars `#E8A33D` · text `#20233A` |
| Publishing | Every rating 1–5 is treated the same way. **Never** "auto-publish 4–5 stars only" |
| Incentives / coupons for reviews | Off |

Body:
> We’d love to hear about your experience. Your honest feedback helps others find what’s right for their skin.
>
> يهمنا نسمع رأيك. تجربتك بتساعد غيرك يختار اللي يناسب بشرته.

Also: delete the test reviews (Judge.me → Reviews → select → Delete). Leave the storefront widget **off** until real
reviews exist.

**What the free plan can't do:**
- The subject and button are English only, and there's no reminder.
- It can't wait for delivery, so the 18 days count from fulfilment.

The bilingual body is the best free option. My honest score for an Arabic customer is 6/10.

**Tests (take ~20 min, then set the wait back to 18):** set the wait to **0 days**, then fulfil test orders:
1. The email arrives, the product name is right, a reply reaches `hello@`, and the unsubscribe link works. 📸
2. Tap 1 star, then 5 stars: does the form open with that rating already picked? 📸 (Free-plan behaviour isn't documented.)
3. Fulfil, then cancel and refund: no request may arrive.
4. Order The Core Duo: which product does the request name? 📸
5. Two orders from one email within 7 days: only one request arrives.

## 8. Shopify Messaging: Welcome and Checkout recovery (built OFF) · 1 h

**How to put one of our emails into Messaging** (same every time): in the email editor, delete the default sections →
**Add section → Custom Liquid** (or "Custom code") → paste the whole `.txt` file from `review/emails/paste/` → set the
**subject** and **preview text** from `content/retention/email-copy.md` (same email, same language) → Save.

**Welcome**
1. **Marketing → Automations → Create automation →** template **"Welcome new subscribers"**.
2. Name it `BTS · W Welcome`.
3. First step after the trigger: **Condition → Customer tags include `bts-test`** (the test gate).
4. Next: **Condition → Customer → Language (locale) starts with `ar`**. Yes = Arabic branch, No = English branch.
5. In each branch:
   - send **W1**
   - wait **2 days** → condition "Customer number of orders = 0" → send **W2**
   - wait **3 days** → same check → send **W3**
   - wait **4 days** → same check → send **W4**

   Use the `.ar.txt` files in the Arabic branch and `.en.txt` in the English branch.
6. W1 shows WELCOME75: check the code's text and the button work in the preview.
7. **Save and leave it OFF** (don't click "Turn on").

**Checkout recovery**
1. **Settings → Checkout → Abandoned checkouts:** if "Send abandoned checkout emails automatically" is on, turn it
   **off**. Otherwise customers would get two reminders.
2. **Marketing → Automations → Create automation →** template **"Recover abandoned checkout"**.
3. Name it `BTS · K Checkout recovery`.
4. Add the test gate and the language condition, as in Welcome.
5. Each branch:
   - **K1** after **1 hour**
   - **K2** at **24 hours**
   - **K3** at **72 hours**

   Keep the template's own "checkout completed?" check before each email. Shopify ends the reminder when any order is
   placed, cash on delivery included.
6. In K1–K3, keep Shopify's own **checkout section** (products + "return to checkout" button). Where our file has a
   link marked `#checkout`, the editor's link picker can set it to the checkout link. If it can't, delete that link.
7. Save, leave **OFF**. 📸 both automations.

## 9. Shopify Flow: delivery, getting started, check-in, restock (built OFF) · 1.5 h

All in **Apps → Shopify Flow → Create workflow**. Name each exactly as below. **Save, don't turn on.** Code files are
in `tools/flow/`: each has three parts to paste (Input query, Output schema, Code), marked inside the file.

**F1 · `BTS · Delivered · courier`** (only if the courier has an app)
- Trigger **Fulfillment event created**
- Condition `fulfillmentEvent.status` = **DELIVERED**
- Action **Add order tags**: `delivered`

**F2 · `BTS · Delivered · cash collected`**
- Trigger **Order paid**
- Condition: order **payment gateway names** include the cash-on-delivery name. Open a COD test order to see its exact
  name, usually "Cash on Delivery (COD)".
- Action **Add order tags**: `delivered`

**F3 · `BTS · Delivered · record`** (data only, no emails)
1. Trigger **Order tags added**.
2. Condition, all true:
   - order tags include `delivered`
   - order metafield `bts.delivered_at` **is empty** (this stops duplicates)
   - order **cancelled at** is empty
   - financial status is not **REFUNDED**
3. Action **Update order metafield**: `bts.delivered_at` = `{{ order.updatedAt }}`
4. Action **Run code**: paste `restock-dates.js` (all three parts)
5. Four actions **Update customer metafield**, each inside a condition "Run code output is not empty":
   - `bts.due_c` = `{{ runCode.dueC }}`
   - `bts.due_s` = `{{ runCode.dueS }}`
   - `bts.due_m` = `{{ runCode.dueM }}`
   - `bts.due_d` = `{{ runCode.dueD }}`
6. Action **Update order metafield**: `bts.restock_counted` = `true`
7. Action **Add order tags**: `bts-recorded`

**F4 · `BTS · P1 Getting started + P2 Check-in`** (marketing)
1. Trigger **Order tags added**.
2. Condition, all true:
   - tags include `bts-recorded`
   - tags don't include `bts-p1`
   - customer tags include `bts-test` (the test gate)
   - customer email marketing state = **SUBSCRIBED**
3. Action **Add order tags**: `bts-p1` (so a second trigger stops here)
4. **Run code**: paste `p1-version.js`
5. **Wait 20 hours.** Delivery is confirmed in the afternoon, so P1 lands the next morning.
6. Condition: order still not cancelled and not refunded. If it was, stop.
7. **Run code**: paste `frequency-check.js`. If `ok` is false, wait 1 day.
8. Condition on `runCode.version` (the P1 step) and the language. Then **Send marketing email**:

   | version | email |
   |---|---|
   | all | P1 |
   | s | P1s |
   | c | P1c |
   | m | P1m |
   | d | P1d |
   | core | P1-core |
   | cpduo | P1-cpduo |
   | trio | P1-trio |
   | night | P1-night |
   | mix | P1-mix |
   | none | send nothing |

   Arabic if the customer language starts with `ar`, otherwise English. That makes 20 emails, each pasted as in step 8.
9. Then update two customer metafields:
   - `bts.p1_order` = `{{ order.name }}|{{ order.updatedAt }}`
   - `bts.last_marketing_at` = `{{ order.updatedAt }}`
10. **Wait 7 days.**
11. Condition: not cancelled, not refunded, still subscribed.
12. Send **P2** (EN or AR), then update `bts.last_marketing_at` again.

**Phase 2, build later (I'll give the same kind of steps when Phase 1 has run for a few weeks):**
- C1 bag
- B1 browse
- X1 complement (day 21)
- R1/R2 restock: a daily scheduled workflow that finds customers whose `bts.due_*` is today

The restock dates are already being recorded by F3 from the first delivered order. So Phase 2 starts with real data.

## 10. Real inbox tests · 45 min

1. Make test addresses: one **Gmail**, one **Outlook.com**, one **iCloud**.
2. Create two test customers in **Customers → Add customer**, using those addresses:
   - one with language Arabic, one English
   - tag `bts-test`
   - email marketing **subscribed**
3. **Order emails:** each template → **Send test email** to the three addresses.
4. **Marketing emails:** in each Messaging email → **Send test**.
5. Read them on your **iPhone (Mail and Gmail app)**, **Android Gmail** if you can, and **Outlook** (web or Windows).
   📸 one English and one Arabic of each, light and dark mode. I'll check them and fix anything that breaks.

## 11. Test orders (store still password-protected) · 1 h

Use the `bts-test` customers. To test the marketing workflows, turn them **on** for the test: the `bts-test` gate means
only test customers can receive anything. Turn them off again after.

| # | Test | Do | Expected |
|---|---|---|---|
| 1 | Arabic COD + welcome code | New email, from `/ar`, order EGP 800+ with WELCOME75, cash on delivery | Arabic confirmation with Arabic names and the COD note; code accepted |
| 2 | Code limits | Same code with an existing customer; then with a Stock-Up only | Refused both times |
| 3 | Checkout recovery stops on COD | Start a checkout, leave it 1 h → K1. Start another and finish with COD | K1 arrives for the first; nothing for the second |
| 4 | Delivery | Fulfil order 1 → shipping email. Then mark it **Paid** | Tag `delivered` → F3 fills the dates → P1-version email the next morning |
| 5 | No duplicates | Remove and re-add the tag `delivered` on the same order | No second P1; restock dates unchanged |
| 6 | Refused | New COD order, fulfil, then cancel | Cancellation email ("you weren't charged"); no P1, no review email |
| 7 | Refund | Card or COD order, refund one item | Refund email lists that item; P2 skipped if fully refunded |
| 8 | English | Repeat test 1 from the English site | Everything in English |
| 9 | Unsubscribe | Click unsubscribe in a marketing email | No more marketing; order emails still arrive |
| 10 | Tracking | Click a link in a test marketing email | The URL ends with `utm_source=bts_email…`. 📸 I check it shows in Analytics |

Afterwards: cancel and archive the test orders, and send me the 📸. I'll mark each test passed or failed in the matrix.

## 12. Final activation (only when you say so)

Turn things on in this order, one per day, so a problem is easy to trace:

1. Order emails: already live as soon as they're pasted. They only go to people who order.
2. Judge.me requests at 18 days.
3. F1/F2/F3: delivery recording, data only.
4. Welcome: remove the `bts-test` step → **Turn on**.
5. Checkout recovery: remove the `bts-test` step → **Turn on**.
6. F4 Getting started + Check-in: remove the `bts-test` step → **Turn on**.

Phase 2 flows get switched on only after a few weeks of Phase 1 data, and only with your OK.

After launch I check every week:
- sends, clicks, orders and unsubscribes per email and language
- refused COD orders
- review rate

I'll tell you plainly what's working and what isn't.
