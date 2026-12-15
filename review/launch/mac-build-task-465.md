# Mac task 465: bag, browse and restock emails + Judge.me review request (all OFF)

The owner approved the designs on 15 Dec (review sheets: `review/emails/465-*.jpg`). This task sets them up in
Shopify. **Everything stays OFF. Nothing is sent.**

`git pull --rebase origin opus-build` first.

## Rules

- Change only what this task names. No payments, shipping, taxes, domain, themes, customers, orders, apps or plans.
- Every automation and workflow you create or edit ends **Inactive / Off**. Take a screenshot showing that.
- Every new automation gets a **test gate** as its first condition: customer tags include `bts-test`. If false: end.
  (So even if one were switched on by mistake, only test customers could get it.)
- No test sends, no "Send test" button, no test orders.
- Paste each email body from its file in `review/emails/paste/` (open the file, select all, copy, paste into a
  **Custom Liquid** section). Check the body on screen after each paste. If anything else lands on the clipboard
  (it happened in round 2), paste again from the file.
- Subjects and preview text: copy exactly from the table at the end.
- If Shopify doesn't offer something this task needs, **don't improvise**: screenshot what it offers, write it in the
  report, skip that part and carry on.
- Save screenshots in `review/launch/build-shots/465-*.jpg`. Add a "Round 465" section to `build-report.md`. Push to
  `opus-build`.

## 1. Bag reminder (C1): Shopify's "Recover abandoned cart" automation

Marketing → Automations → Create automation → **Recover abandoned cart** (Shopify's template). Name it
`BTS · C1 · bag reminder`.

1. Trigger: customer abandons cart (the template's).
2. **Wait 2 hours** (change the template's wait if it differs).
3. Keep the template's own checks (for example "hasn't started checkout / hasn't ordered since").
4. Add the **test gate** (customer tags include `bts-test`).
5. Language split: customer locale starts with `ar`.
   - True: email **C1 Arabic**, body `paste/C1.ar.txt`.
   - False: email **C1 English**, body `paste/C1.en.txt`.
6. In each email: Blank layout → one **Custom Liquid** section → paste.
   **Delete Shopify's own product / "Return to cart" section**: our pasted body already lists her bag items and links to
   her bag. Only Shopify's header and footer stay.
7. Leave the automation **Off**.

Report: whether the editor accepted `abandoned_visit` in Custom Liquid (if it shows an error, screenshot it).

## 2. Browse reminder (B1): Shopify's "Convert abandoned product browse" automation

Create automation → **Convert abandoned product browse**. Name it `BTS · B1 · browse reminder`.

1. Trigger: customer abandons product browse.
2. **Wait 4 hours**. Keep the template's checks (hasn't added to cart / hasn't ordered).
3. **Test gate**.
4. **Which product:** add conditions on the browsed product's handle (or title, if handle isn't offered), one per
   product, in this order:

   | Handle | Email (AR / EN) |
   |---|---|
   | `clarity-serum` | `B1.ar.txt` / `B1.en.txt` |
   | `daily-defense-sunscreen-spf-50` | `B1d.ar.txt` / `B1d.en.txt` |
   | `daily-barrier-moisturizing-cream` | `B1m.ar.txt` / `B1m.en.txt` |
   | `daily-reset-cleanser` | `B1c.ar.txt` / `B1c.en.txt` |

   If she viewed something else (a set): no email.
5. Under each product: language split (locale starts with `ar`), then the matching email.
6. Keep Shopify's own product section **out** of these emails (our body already shows the product).
7. Leave it **Off**.

If the trigger doesn't let you test the browsed product, stop this section, screenshot what the condition picker
offers, and report it. The cloud session will redesign it.

## 3. Restock dates as customer tags: edit `BTS · Delivered · process`

The restock code now also gives the **old** date, so an old reminder date can be removed when a new order moves it.

1. Open `BTS · Delivered · process` (it's Off; keep it Off).
2. In the **restock Run code** step (the one with `restock-dates.js`):
   - Replace the code with the whole of the current `tools/flow/restock-dates.js`.
   - Replace the **output schema** with the one in the file's header (it now has `oldC`, `oldS`, `oldM`, `oldD`).
   - The input query doesn't change.
3. In each "only if not empty" branch that updates a customer due date (C, S, M, D), add two steps right after the
   metafield update. For the cleanser branch:
   - **Remove customer tags** `bts-r1-c-{{ runCode1.oldC }}` and `bts-r2-c-wait`
   - **Add customer tags** `bts-r1-c-{{ runCode1.dueC }}`

   Same for `s` (`oldS`/`dueS`), `m` (`oldM`/`dueM`) and `d` (`oldD`/`dueD`). Use this workflow's real Run code name
   if it isn't `runCode1`.
   Because branches can't merge, the D1 tree has these updates in several places. Add the two steps **under every
   update** of that product's date.
4. Save. Leave it **Off**.

## 4. Restock reminder 1: new workflow `BTS · Daily 4 · restock reminder`

One workflow per product is simplest. Build the cleanser one, then **duplicate** it three times and change the letter.

**Cleanser** (`BTS · Daily 4c · restock reminder`):
- **Trigger:** Scheduled time, every day 09:00 Cairo, start 16 Dec 2026, no end.
- **Get customer data** (advanced query), max 100:
  ```
  tag:bts-r1-c-{{ scheduledAt | date: "%Y-%m-%d" }} OR tag:bts-r1-c-{{ scheduledAt | date_minus: "1 day" | date: "%Y-%m-%d" }}
  ```
- **For each** customer:
  - **Gate:** customer tags include `bts-test` AND email marketing **SUBSCRIBED**.
  - **False:** Remove customer tags `bts-r1-c-{{ scheduledAt | date: "%Y-%m-%d" }}` and
    `bts-r1-c-{{ scheduledAt | date_minus: "1 day" | date: "%Y-%m-%d" }}`.
  - **True**, in this order:
    1. Remove the same two tags (this is what makes it run once).
    2. Add customer tags `bts-r2-c-wait` and `bts-r2-c-{{ scheduledAt | date_plus: "7 days" | date: "%Y-%m-%d" }}`.
    3. Language split (locale starts with `ar`) → send **R1c** Arabic (`R1c.ar.txt`) or English (`R1c.en.txt`).
- Save, **Off**.

Duplicates: `Daily 4s` (serum, `R1s`), `Daily 4m` (moisturizer, `R1m`), `Daily 4d` (sunscreen, `R1d`). In each, change
every `-c-` in the query and tags to `-s-`, `-m-` or `-d-`, and pick that product's emails.

## 5. Restock reminder 2: `BTS · Daily 5 · restock follow-up` (again ×4)

**Cleanser** (`BTS · Daily 5c · restock follow-up`):
- **Trigger:** Scheduled time, every day 09:00 Cairo.
- **Get customer data:**
  ```
  tag:bts-r2-c-{{ scheduledAt | date: "%Y-%m-%d" }} OR tag:bts-r2-c-{{ scheduledAt | date_minus: "1 day" | date: "%Y-%m-%d" }}
  ```
- **For each** customer:
  - **Gate:** tags include `bts-test` AND `bts-r2-c-wait` AND SUBSCRIBED.
    (`bts-r2-c-wait` is removed when a new cleanser order is delivered, so she isn't reminded after rebuying.)
  - **False:** Remove the two dated `bts-r2-c-…` tags.
  - **True:** Remove the two dated tags and `bts-r2-c-wait` → language split → send **R2c** AR / EN.
- Save, **Off**. Duplicate for `s`, `m`, `d` with `R2s`, `R2m`, `R2d`.

If Flow refuses Liquid in the customer query or in a tag, screenshot the message and stop sections 4–5.

## 6. Judge.me review request (free plan)

Apps → Judge.me → Settings. Enter the values in `content/retention/judgeme-setup.md` §2:
- Trigger **Fulfilled**, wait **18 days** (domestic), reminders off, products per order **1**, cooldown **30 days**.
- Verified buyers only (if offered). Publish all ratings the same way (never "auto-publish 4–5 only").
- No incentive. Reply-to `hello@betweentwosuns.co`.
- Email body: the two-language text in §3 of that file.
- Logo and colours from §2, if the free styling allows.

Check the paid features stay off. Note anything marked "check in admin" in §1 (styling, "Powered by Judge.me",
publishing rules) with a screenshot. Don't send a test request.

## 7. Report

In `build-report.md` → "Round 465": one line per section (done / skipped and why), the screenshot names, and a final
screenshot of Marketing → Automations and of Flow's workflow list, showing everything new **Off**.

## Subjects and preview text

| Email | Subject | Preview text |
|---|---|---|
| C1 EN | Your bag, whenever you’re ready | Free delivery in Cairo & Giza from EGP 1,200. Pay on arrival if you prefer. |
| C1 AR | سلّتك، وقت ما تكوني جاهزة | توصيل مجاني للقاهرة والجيزة من 1,200 ج.م، والدفع عند الاستلام لو تحبي. |
| B1 EN (serum) | Less shine. More even-looking skin. | Clarity Serum: how it feels, and how to use it. |
| B1 AR | لمعان أقل. ولون بشرة أكثر تجانسًا. | سيروم كلاريتي: إحساسه على البشرة، وطريقة استخدامه. |
| B1d EN | High protection. Light on skin. | Daily Defense Sunscreen SPF 50+: how it feels, and how to use it. |
| B1d AR | حماية عالية، خفيفة على بشرتك. | واقي الشمس ديلي ديفنس SPF 50+: إحساسه على البشرة، وطريقة استخدامه. |
| B1m EN | Hydration without the heavy feel. | Daily Barrier Moisturizing Cream: how it feels, and how to use it. |
| B1m AR | ترطيب من غير إحساس تقيل. | كريم ديلي باريير المرطّب: إحساسه على البشرة، وطريقة استخدامه. |
| B1c EN | Fresh skin. Without the tight feeling. | Daily Reset Cleanser: how it feels, and how to use it. |
| B1c AR | بشرة نضيفة ومنتعشة، من غير إحساس الشد. | غسول ديلي ريست: إحساسه على البشرة، وطريقة استخدامه. |
| R1c EN | Keep your routine going | Your Daily Reset Cleanser may be close to finishing. Reorder it whenever you’re ready. |
| R1c AR | كمّلي روتينك من غير ما يقف | غالبًا الغسول بتاعك قرّب يخلص. اطلبيه تاني وقت ما تكوني جاهزة. |
| R1s EN | Keep your routine going | Your Clarity Serum may be close to finishing. Reorder it, or keep a spare. |
| R1s AR | كمّلي روتينك من غير ما يقف | غالبًا سيروم كلاريتي بتاعك قرّب يخلص. اطلبيه تاني، أو خلّي عندك عبوة زيادة. |
| R1m EN | Keep your routine going | Your Daily Barrier Moisturizing Cream may be close to finishing. Reorder it whenever you’re ready. |
| R1m AR | كمّلي روتينك من غير ما يقف | غالبًا الكريم المرطّب بتاعك قرّب يخلص. اطلبيه تاني وقت ما تكوني جاهزة. |
| R1d EN | Keep your routine going | Your Daily Defense Sunscreen may be close to finishing. Reorder it, or keep a spare. |
| R1d AR | كمّلي روتينك من غير ما يقف | غالبًا واقي الشمس بتاعك قرّب يخلص. اطلبيه تاني، أو خلّي عندك عبوة زيادة. |
| R2c EN | Your cleanser, when you need it | A gentle reminder. Free delivery in Cairo & Giza from EGP 1,200. |
| R2c AR | الغسول، وقت ما تحتاجيه | تذكير بسيط. وتوصيل مجاني للقاهرة والجيزة من 1,200 ج.م. |
| R2s EN | Your Clarity Serum, when you need it | A gentle reminder. Free delivery in Cairo & Giza from EGP 1,200. |
| R2s AR | سيروم كلاريتي، وقت ما تحتاجيه | تذكير بسيط. وتوصيل مجاني للقاهرة والجيزة من 1,200 ج.م. |
| R2m EN | Your moisturizer, when you need it | A gentle reminder. Free delivery in Cairo & Giza from EGP 1,200. |
| R2m AR | الكريم المرطّب، وقت ما تحتاجيه | تذكير بسيط. وتوصيل مجاني للقاهرة والجيزة من 1,200 ج.م. |
| R2d EN | Your sunscreen, when you need it | A gentle reminder. Free delivery in Cairo & Giza from EGP 1,200. |
| R2d AR | واقي الشمس، وقت ما تحتاجيه | تذكير بسيط. وتوصيل مجاني للقاهرة والجيزة من 1,200 ج.م. |
