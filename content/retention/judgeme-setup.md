# Judge.me review request — free plan setup (owner decision 3 Dec 2026: free plan only, no paid subscription)

One review email per order, sent by Judge.me. Our RV design (review/emails/sheets/12-RV.jpg) is the visual reference.
The free plan can't reproduce all of it; this sheet says exactly what it can do, what it can't, and what we do instead.

**Sources:** Judge.me help centre, read 3 Dec 2026 (articles on request triggers, reminders 11792628, smart styling
templates 11887051, multi-language emails 8385584, bundles, request scheduling, blocklist). Items marked "check in
admin" were not stated on the pages read; they are not assumed.

## 1. What the free plan allows (facts)

| Need | Free plan | Paid (Awesome, $15/month): not used |
|---|---|---|
| Timing | Trigger on **Fulfilled** (also Created, Paid, Archived), wait 0–365 days. Separate waits per order type (domestic / international) | Trigger on **Delivered** (needs courier tracking), per-product timing |
| Reminders | **None** | Up to 3 |
| Editable text | The **email body**; type of review (product / store); tone of voice (English only); hide the star help text | Subject, preheader, title, star help text, star / button / in-email form choice |
| Two languages | **No.** One language for everyone (the store default, English) | "Multi-language emails": sends in her store language |
| Sets (bundles) | No bundle settings. Which product the request names for a set: **check with a test order** | Request reviews for the set or for each product in it |
| Logo, colours, font, footer | Global "Email styling" exists; which parts are free: **check in admin** | |
| Remove "Powered by Judge.me" | Not stated: **check in admin** | |
| Sender | Default `requests+<store>@judge.me`, name: **check in admin**. Custom sender address needs DNS records (DKIM, Return-Path). Reply-to: "Send replies to these emails" → hello@betweentwosuns.co | |
| Frequency | Skips a request if one went to the same customer in the last **7 days**; cooldown adjustable (1–365 days); "products per order" 1–7 | |
| Exclusions | Refunded or removed items are excluded; full refunds skipped; orders with an open return request excluded; unfulfilled orders never get one. **Cancelled after fulfilment: not stated** → ops rule below + test | |
| Photo and video reviews | Yes | |
| Unsubscribe | Link in every request; unsubscribed customers go on the blocklist (Settings → Request scheduling → Manage blocklist) | |
| Moderation / publishing | Auto-publish rules: **check in admin**. Our rule is fixed either way (below) | |
| Analytics | Per email: sent, delivered, opened, clicked, review written | |
| Star tap opens the form with that rating | Documented only for the paid "Stars" option. On free: **check with the test email** | Yes |
| Shopify Flow connection | No (Flow integration is paid) | Yes |

## 2. Settings to enter (Shopify admin → Apps → Judge.me → Settings)

| Setting | Value | Why |
|---|---|---|
| Request trigger | **Fulfilled** | Delivered is paid |
| Wait (domestic orders) | **18 days** | Target is 14 days after delivery; courier transit is 1–5 days, so most customers get it 13–17 days after delivery. Change to the courier's real median transit + 14 once known |
| Wait (international) | Leave as is (no international selling planned) | |
| Reminders | Off (not on free) | |
| Products per order | **1** (the first product) | One clear ask, one objective |
| Cooldown | **30 days** | A repeat customer isn't asked again within a month |
| Who can review | Verified buyers only, if the setting exists | Blocks fake reviews |
| Publishing | Publish every rating the same way (1 to 5). Never "auto-publish 4–5 only" | Anything else is review gating |
| Moderation | Reject only: not a buyer, insults, personal details, spam, off-topic. Never for a low rating. Reply politely to genuine complaints | Owner's rule |
| Incentives | None at launch | Owner's rule |
| Reply-to | hello@betweentwosuns.co | A real person reads replies |
| Logo / colours | Logo notifications/bts-email-logo.png · button #20233A, white text · stars #E8A33D · text #20233A · white background, if free styling allows | Matches our emails |

## 3. Wording on the free plan

Judge.me's own subject and title stay (not editable on free). The body is ours. Because the free plan sends one
language to everyone, the body carries both, English first (the store language), then Arabic:

> We’d love to hear about your experience. Your honest feedback helps others find what’s right for their skin.
>
> يهمنا نسمع رأيك. تجربتك بتساعد غيرك يختار اللي يناسب بشرته.

Honest score: this is a **6/10** experience for an Arabic customer (English subject and button, Arabic only in the
body). The RV design (EN or AR, short headline "How’s Clarity Serum working for you?" / «سيروم كلاريتي عامل معاكي
إيه؟») is what the paid plan or a later setup could show. If Arabic reviews come in low, that is the first thing to revisit.

## 4. Operations rule this depends on

Judge.me can't see the courier. So **a refused, returned or undelivered COD order must be cancelled (and refunded if
paid) in Shopify within 14 days of fulfilment**, before day 18. Test 3 below checks whether Judge.me then skips it.

## 5. Tests (owner, with a test order; send Claude screenshots)

1. **Basic:** fulfil a test order, temporarily set the wait to 0 days, check the email arrives, the product name is right,
   reply-to works, the unsubscribe link works. Set the wait back to 18.
2. **Stars:** tap 1 star and 5 stars: both must open the same form; note whether the rating is preselected.
3. **Cancelled after fulfilment:** fulfil, then cancel and refund: no request may arrive.
4. **Set order:** order The Core Duo: note which product the request names (the set, or one of its products).
5. **Frequency:** two orders from the same email within 7 days: only one request.
6. **Language:** order from the Arabic site: confirm the email is the English template with the bilingual body.
