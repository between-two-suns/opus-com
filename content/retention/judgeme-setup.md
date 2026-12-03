# Judge.me review request — setup sheet (owner decision 3 Dec 2026: Judge.me sends the review email)

One review email per order, sent by Judge.me. Our design (review/emails/sheets/12-RV.jpg) is the style guide. Some
options below may depend on the Judge.me plan; where a setting isn't available, skip it and tell Claude.

## Where
Shopify admin → **Apps → Judge.me** → **Settings** (or **Emails / Requests**) → **Review request email**.

## Settings
| Setting | Value | Why |
|---|---|---|
| Send | **21 days after fulfilment** (one delay for all products, until delivery events from the courier exist; then switch to "after delivery" if offered) | Delivery takes 1–5 days, then about two weeks of use |
| Per-product timing (if your plan has it) | Cleanser & sunscreen 14 days · cream 21 · serum & sets 30 (after delivery) | Faster for products you judge on texture, later for tone |
| Reminder | 1 reminder, 7 days later, only if no review | Not pushy |
| Who can review | **Verified buyers only** (turn off the public "Write a review" form for non-buyers if the setting exists) | Blocks fake and competitor reviews |
| Auto-publish | **Publish all ratings the same way** (1 to 5 stars). Never "auto-publish 4–5 stars only" | Anything else is review gating |
| Moderation | Reject only: not a buyer, insults, personal details, spam, off-topic. Never for a low rating. Reply politely to genuine complaints | Owner's rule (DECISIONS 430) |
| Incentives | None (no discount for reviews) | Keeps reviews honest |
| Logo | The email logo (notifications/bts-email-logo.png) | Same as our other emails |
| Colours | Button #20233A (navy) with white text · stars #E8A33D · text #20233A · background white | Matches the design |
| Language | Arabic version for customers who shop in Arabic, if Judge.me offers it (check "Languages") | One language per customer |

## Wording (owner's final brief, 3 Dec)
| | English | Arabic |
|---|---|---|
| Subject | How’s your skin getting on with {product}? | تجربتك مع {product} عاملة إيه؟ |
| Heading | How’s your skin getting on with {product}? | تجربتك مع {product} عاملة إيه؟ |
| Body | We’d love to hear about your experience. Your honest feedback helps others find what’s right for their skin. | يهمنا نسمع رأيك. تجربتك بتساعد غيرك يختار اللي يناسب بشرته. |
| Under the stars | Tap a star to share your experience. | اختاري تقييمك وشاركينا تجربتك. |
| Button | Write a review | اكتبي رأيك |

Grammar note for Arabic: «تجربتك مع … عاملة إيه؟» works for every product name, so one Arabic version covers all four
products and the sets.

({product} = Judge.me's product-name field.)

## Check after setting it up
Send yourself a test from Judge.me, open it on your phone in both languages, tap a low star and a high star: both
must open the same review form, with the star you tapped already selected. Check that the product name in the subject
is the one you ordered. Send Claude a screenshot of the email and of the form. (Our design preview cannot prove this:
Judge.me builds the real email and the star links.)
