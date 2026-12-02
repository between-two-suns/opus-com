> **Superseded on 2 Dec 2026 by `lifecycle-plan.md` (v2) and `email-copy.md`.** Kept for history.

# Between Two Suns — retention & conversion plan (EN + AR emails)

Written 2 December 2026 for launch in about a month. Source of truth for every marketing email: edit the copy here
first, then in Shopify. The order emails (confirmation, shipping, delivered) are separate: `notifications/`.

---

## 1. The plan in one page

**Goal:** turn visitors into first orders, first orders into a routine, and a routine into reorders, without
discounts doing all the work and without pressure tactics.

**Tools (all made by Shopify, no paid apps):**
- **Shopify Email** for the emails (built into admin; a free monthly allowance, then a small charge per email; Shopify shows the current price).
- **Shopify Flow** for the custom timings (reorder reminders, "complete your routine"). Free Shopify app.
- **Shopify Forms** or the theme's own sign-up (already on the site: footer + welcome card) for sign-ups.
- **Judge.me** (already installed) for review requests, once real orders exist.

**What already works on the site:** welcome card with WELCOME75 (EGP 75 off EGP 800+), sets priced below the singles,
free delivery in Cairo & Giza from EGP 1,200, cash on delivery, "Find your routine" in three questions, routine order
everywhere, branded order emails in both languages.

**The chain (10 automations, 21 emails):**

| # | Automation | Starts when | Emails | Stops when |
|---|---|---|---|---|
| 1 | Welcome | She signs up | 4 (now, day 2, day 5, day 9) | She orders |
| 2 | Browse reminder | She views a product, adds nothing | 1 (after 4 h) | She adds to bag or orders |
| 3 | Bag reminder | She adds to bag, doesn't start checkout | 1 (after 2 h) | She orders |
| 4 | Checkout recovery | She starts checkout, doesn't finish | 3 (1 h, 24 h, 72 h) | She orders |
| 5 | Getting started | Her first order is delivered | 2 (day 2, day 10) | — |
| 6 | Complete your routine | Day 14 after delivery, she doesn't have all four | 1 | She orders |
| 7 | Review request | Day 21 after delivery | 1 (Judge.me) | She reviews |
| 8 | Reorder reminders | By product (see timings) | 2 (reminder + 7 days later) | She reorders |
| 9 | Win-back | 75 days with no order | 2 (day 75, day 105) | She orders |
| 10 | Quiet list clean-up | No opens or clicks for 180 days | 1 | She clicks |

**Switch-on order:** before launch: 1, 4 (they matter from the first visitor). Launch week: 2, 3. After the first
deliveries: 5, 6, 8. After about ten delivered orders: 7. After three months: 9, 10.

---

## 2. Rules for every email

- **One email, one job, one button.** Short enough to read on a phone without scrolling much.
- **Voice:** the site's voice. Arabic: feminine Egyptian, Latin digits, "ج.م", "السلة". Step names Cleanse · Treat ·
  Moisturize · Protect / تنظيف · عناية · ترطيب · حماية.
- **No fake urgency:** no countdowns, "only 2 left", "ends tonight" or invented deadlines. WELCOME75 has no end date, so
  the emails never say it expires. If the owner adds an end date later, the emails can say the real date.
- **No new claims.** Only what's on the packs and the site. No "lasts about" figures (owner decision 2 Dec). Reorder
  timings are internal and never shown as product duration.
- **Discounts:** WELCOME75 only in the welcome emails and the first checkout reminder (to people who signed up). No codes
  in bag or checkout recovery by default, so customers don't learn to abandon for a discount. Win-back offer: owner's
  call (see 9).
- **Consent:** marketing emails only to people who agreed (the site's sign-up and checkout box). Every marketing email
  has Shopify's unsubscribe link (automatic). Order emails are not marketing.
- **Language:** Shopify Email sends one version per automation. Build each automation twice (EN and AR) with the
  condition "customer language is Arabic / English" (the site records the language she shopped in), or ask Claude to set
  it up in Flow. Until then, English with an Arabic line is acceptable for the welcome email only.
- **Look:** Shopify Email's brand settings: logo `notifications/bts-email-logo.png` (156 px), white background, text
  #20233A, button #20233A with white text, accent colours from the packs (mint #7DB993, blue #89C3C8, lilac #D7A6DA,
  orange #FFA37B). Same look as the order emails.
- **Sender:** "Between Two Suns", reply-to hello@betweentwosuns.co. Replies go to a real inbox someone reads.

---

## 3. On-site conversion: what to add (ranked)

1. **Sign-up capture is the base of everything.** It's on the site (welcome card + footer). Check the sign-up rate
   weekly; typical good range for beauty is 2–5% of visitors.
2. **Routine finder → email.** Offer "Email me my routine" on the finder result (one field). Starts the welcome flow with
   her result. Small theme job (Claude), after launch week.
3. **Bag reassurance.** Already shows free delivery progress and cash on delivery. Keep it.
4. **Reviews.** After the first deliveries (automation 7). No stand-ins.
5. **Thank-you page.** Shopify lets the order-status page show "How to start" (same block as the emails). Optional.

---

## 4. The emails

Links are relative to betweentwosuns.co. The Arabic site adds `/ar` (for example `/ar/pages/routines`).

### Automation 1 — Welcome (signed up, no order yet)

**W1 · immediately**

| | English | Arabic |
|---|---|---|
| Subject | Your EGP 75 is here | خصم 75 ج.م مستنيكي |
| Preview | For your first order of EGP 800 or more, plus where to start. | على أول طلب من 800 ج.م، وكمان تعرفي تبدئي منين. |
| Headline | Welcome. Here's where to start. | أهلًا بيكي. ابدئي من هنا. |
| Body | Four steps, made in Egypt, built around one idea: fresh skin without a complicated routine. | أربع خطوات صناعة مصرية، معمولين على فكرة واحدة: بشرة منتعشة من غير روتين معقّد. |
| Code box | **WELCOME75** · EGP 75 off your first order of EGP 800 or more. Enter it at checkout. | **WELCOME75** · خصم 75 ج.م على أول طلب من 800 ج.م أو أكتر. اكتبيه وقت إتمام الطلب. |
| Line | Not sure where to start? Three quick questions and you'll know. | مش متأكدة تبدئي منين؟ تلات أسئلة سريعة وهتعرفي. |
| Button | Find your routine → /pages/routines | اكتشفي روتينك |
| Footer | Free delivery in Cairo & Giza on orders of EGP 1,200 or more · Cash on delivery available | توصيل مجاني للقاهرة والجيزة من 1,200 ج.م · الدفع عند الاستلام متاح |

**W2 · day 2**

| | English | Arabic |
|---|---|---|
| Subject | Four steps. That's the whole routine. | أربع خطوات. وده الروتين كله. |
| Preview | What each one does, and the order to use them. | كل خطوة بتعمل إيه، وترتيب استخدامها. |
| Headline | Less to figure out. More to feel good about. | روتين أبسط. وإحساس أحسن ببشرتك. |
| Step 01 | **Cleanse** · Daily Reset Cleanser. Clean skin. Not that tight, stripped feeling. | **تنظيف** · غسول ديلي ريست. بشرة نضيفة ومنتعشة، من غير إحساس الشد. |
| Step 02 | **Treat** · Clarity Serum. 5% Niacinamide + 3% Tranexamic Acid for excess oil, dark spots and uneven tone. | **عناية** · سيروم كلاريتي. ⁦5%⁩ نياسيناميد + ⁦3%⁩ ترانيكساميك أسيد للدهون الزايدة والتصبغات ولون البشرة غير الموحّد. |
| Step 03 | **Moisturize** · Daily Barrier Moisturizing Cream. Your skin needs moisture. Not the extra weight. | **ترطيب** · كريم ديلي باريير المرطّب. بشرتك محتاجة ترطيب، مش إحساس تقيل. |
| Step 04 | **Protect** · Daily Defense Sunscreen SPF 50+. Sun protection without the sunscreen feeling. | **حماية** · واقي الشمس ديلي ديفنس ⁦SPF 50+⁩. حماية من الشمس من غير الإحساس التقيل. |
| Line | Morning: all four, sunscreen last. Evening: the first three. | الصبح: الأربعة، وواقي الشمس آخر خطوة. بالليل: أول تلاتة. |
| Button | Shop all four → /collections/all | تسوّقي المنتجات الأربعة |

**W3 · day 5**

| | English | Arabic |
|---|---|---|
| Subject | The easier way to start | أسهل طريقة تبدئي بيها |
| Preview | Sets put the steps together, for less than buying them one by one. | المجموعات بتجمع الخطوات مع بعض، بسعر أقل من شراء كل منتج لوحده. |
| Headline | Pick a set. Skip the guesswork. | اختاري مجموعة. ومن غير حيرة. |
| Body | Each set is a ready routine, priced below the same products bought separately. | كل مجموعة روتين جاهز، وسعرها أقل من نفس المنتجات لو اشتريتيها لوحدها. |
| List | **The Full Ritual** · all four steps · EGP 1,699 · **The Clear & Protect Trio** · cleanser, serum, sunscreen · EGP 1,349 · **The Core Duo** · cleanser + serum · EGP 849 | **الروتين الكامل** · الخطوات الأربعة · 1,699 ج.م · **ثلاثي الصفاء والحماية** · غسول وسيروم وواقي شمس · 1,349 ج.م · **الثنائي الأساسي** · غسول + سيروم · 849 ج.م |
| Line | The Full Ritual and the Trio also reach free delivery in Cairo & Giza. | الروتين الكامل والثلاثي كمان بيوصلوا للتوصيل المجاني في القاهرة والجيزة. |
| Button | Shop the sets → /pages/sets | تسوّقي المجموعات |

**W4 · day 9 (only if still no order)**

| | English | Arabic |
|---|---|---|
| Subject | Still thinking it over? | لسه بتفكّري؟ |
| Preview | Answers to the questions we hear most. | إجابات على أكتر أسئلة بتوصلنا. |
| Headline | Good questions. Straight answers. | أسئلة مهمة. وإجابات واضحة. |
| Q1 | **Which skin is it for?** Cleanser and moisturizer: oily to combination. Sunscreen: all skin types. Serum: excess oil, dark spots, uneven tone. | **مناسب لأي بشرة؟** الغسول والمرطّب: البشرة الدهنية والمختلطة. واقي الشمس: كل أنواع البشرة. السيروم: الدهون الزايدة والتصبغات ولون البشرة غير الموحّد. |
| Q2 | **Do I need all four?** Not necessarily. Start with what your skin needs and build from there. All four are made to work together if you want the complete routine. | **لازم الأربعة؟** مش لازم. ابدئي باللي بشرتك محتاجاه، وكمّلي روتينك خطوة بخطوة. والأربع منتجات معمولين يشتغلوا مع بعض لو حابة الروتين الكامل. |
| Q3 | **How do I pay?** Cash on delivery is available; every payment method on offer is shown at checkout before you confirm. | **أدفع إزاي؟** الدفع عند الاستلام متاح، وكل طرق الدفع المتاحة بتظهر وقت إتمام الطلب قبل ما تأكّدي. |
| Q4 | **Where is it made?** In Egypt, by Integrated Cosmetics Industries. | **بتتصنع فين؟** في مصر، بتصنّعها شركة Integrated Cosmetics Industries. |
| Line | Your code WELCOME75 is still waiting: EGP 75 off your first order of EGP 800 or more. | الكود WELCOME75 لسه مستنيكي: خصم 75 ج.م على أول طلب من 800 ج.م أو أكتر. |
| Button | Find your routine → /pages/routines | اكتشفي روتينك |

> Q2–Q4 use the site's FAQ answers word for word ("all_four", "payment", "made"); if the FAQ changes, change these.

### Automation 2 — Browse reminder (viewed a product, nothing in bag; subscribers only)

**B1 · after 4 hours** (Shopify Email puts the product she viewed in the email automatically)

| | English | Arabic |
|---|---|---|
| Subject | Still on your mind? | لسه في بالك؟ |
| Preview | Here's the one you were looking at. | ده المنتج اللي كنتي بتتفرّجي عليه. |
| Headline | You were looking at this. | كنتي بتتفرّجي على ده. |
| Body | [product block] Want to know if it fits your routine? Three questions and you'll know. | [المنتج] عايزة تعرفي إذا كان مناسب لروتينك؟ تلات أسئلة وهتعرفي. |
| Button | See it again (product link) · second link: Find your routine | شوفيه تاني · اكتشفي روتينك |

### Automation 3 — Bag reminder (added to bag, no checkout; subscribers only)

**C1 · after 2 hours**

| | English | Arabic |
|---|---|---|
| Subject | Your bag is saved | سلّتك محفوظة |
| Preview | Everything's where you left it. | كل حاجة زي ما سبتيها. |
| Headline | Your bag is waiting. | سلّتك مستنياكي. |
| Body | [bag items] Free delivery in Cairo & Giza from EGP 1,200, and you can pay cash on delivery. | [منتجات السلة] توصيل مجاني للقاهرة والجيزة من 1,200 ج.م، وتقدري تدفعي كاش عند الاستلام. |
| Button | Back to your bag → (Shopify's cart link) | ارجعي للسلة |

### Automation 4 — Checkout recovery (started checkout, didn't finish)

Shopify sends these to customers who gave their email at checkout. Choose "subscribers only" if unsure; Shopify's
automation settings show the options.

**K1 · after 1 hour**

| | English | Arabic |
|---|---|---|
| Subject | Did something stop you? | في حاجة وقّفتك؟ |
| Preview | Your order is saved. Finish it in one tap. | طلبك محفوظ. كمّليه بضغطة واحدة. |
| Headline | Your order is saved. | طلبك محفوظ. |
| Body | [items] If something went wrong at checkout, just reply to this email and we'll help. | [المنتجات] لو حصلت مشكلة وقت إتمام الطلب، ردّي على الإيميل ده وهنساعدك. |
| Button | Finish my order → (checkout link) | كمّلي طلبك |

**K2 · after 24 hours**

| | English | Arabic |
|---|---|---|
| Subject | Pay when it arrives | ادفعي لما يوصلك |
| Preview | Cash on delivery is available. | الدفع عند الاستلام متاح. |
| Headline | No card needed. | مش محتاجة كارت. |
| Body | [items] Choose cash on delivery at checkout and pay when your order reaches you. Delivery in Cairo & Giza is free on orders of EGP 1,200 or more. | [المنتجات] اختاري الدفع عند الاستلام وقت إتمام الطلب، وادفعي لما الطلب يوصلك. والتوصيل مجاني للقاهرة والجيزة على الطلبات من 1,200 ج.م. |
| Button | Finish my order | كمّلي طلبك |

**K3 · after 72 hours**

| | English | Arabic |
|---|---|---|
| Subject | Your order is still saved | طلبك لسه محفوظ |
| Preview | Plus our returns, in one line. | ومعاه سياسة الاسترجاع في سطر واحد. |
| Headline | Still here when you're ready. | موجود وقت ما تكوني جاهزة. |
| Body | [items] You can return unopened products within 14 days of delivery. Details on our Returns page. | [المنتجات] تقدري ترجّعي المنتجات اللي ما اتفتحتش خلال 14 يوم من الاستلام. التفاصيل في صفحة الاسترجاع. |
| Button | Finish my order · link: Returns → /pages/returns | كمّلي طلبك · سياسة الاسترجاع |

> The 14-day / unopened line is the Returns policy's own sentence (`content/policies/ret_en.html`). If the policy changes, change K3.

### Automation 5 — Getting started (first order delivered)

**P1 · 2 days after delivery**

| | English | Arabic |
|---|---|---|
| Subject | How to get the most from your routine | إزاي تستفيدي من روتينك |
| Preview | The order, the amounts, and the one step not to skip. | الترتيب، والكمية، والخطوة اللي ماتتنسيش. |
| Headline | Here's how to start. | ابدئي كده. |
| Body | **Cleanse:** 1–2 pumps on wet skin, then rinse. **Treat:** a few drops on clean, dry face and neck. **Moisturize:** 1–2 pumps, after serum. **Protect:** every morning, last, face and neck. Reapply every 2 hours. | **تنظيف:** 1–2 ضغطة على بشرة مبلولة، وبعدين اشطفي. **عناية:** كام نقطة على وش ورقبة نضاف وناشفين. **ترطيب:** 1–2 ضغطة بعد السيروم. **حماية:** كل صبح، آخر خطوة، على الوش والرقبة. وجدّديه كل ساعتين. |
| Line | Using only some of the steps? Keep the same order and skip the ones you don't have. | بتستخدمي جزء من الخطوات بس؟ خلّي نفس الترتيب وفوّتي اللي مش عندك. |
| Button | Your routine questions, answered → /pages/faq | أسئلتك عن الروتين وإجاباتها |

**P2 · 10 days after delivery**

| | English | Arabic |
|---|---|---|
| Subject | How's it going? | إيه الأخبار؟ |
| Preview | A quick check-in, and a sunscreen habit that helps. | سؤال سريع، وعادة صغيرة مع واقي الشمس بتفرق. |
| Headline | Ten days in. How does your skin feel? | عدّى 10 أيام. بشرتك عاملة إيه؟ |
| Body | Questions about your routine? Reply to this email; a real person reads every one. One habit worth keeping: sunscreen every morning, and again every 2 hours when you're out. | عندك أسئلة عن روتينك؟ ردّي على الإيميل ده، وفي حد حقيقي بيقرا كل رسالة. وعادة تستاهل تفضل معاكي: واقي الشمس كل صبح، وجدّديه كل ساعتين وإنتي برّه. |
| Button | Write to us → mailto:hello@betweentwosuns.co | ابعتيلنا |

### Automation 6 — Complete your routine (14 days after delivery, she doesn't own all four)

Built in Shopify Flow: it checks what she bought and fills in the missing step(s). One email.

| | English | Arabic |
|---|---|---|
| Subject | The step your routine is missing | الخطوة اللي ناقصة روتينك |
| Preview | Built to work together, in one order. | معمولين يشتغلوا مع بعض، بترتيب واحد. |
| Headline | Your routine, one step further. | روتينك، خطوة كمان. |
| Body (missing sunscreen) | You've got the routine started. The last morning step is sunscreen: Daily Defense SPF 50+, lightweight, no white cast. | بدأتي روتينك. وآخر خطوة في الصبح هي واقي الشمس: ديلي ديفنس ⁦SPF 50+⁩، خفيف ومن غير أثر أبيض. |
| Body (missing serum) | The Treat step is Clarity Serum: 5% Niacinamide + 3% Tranexamic Acid, after cleansing, before moisturizer. | خطوة العناية هي سيروم كلاريتي: ⁦5%⁩ نياسيناميد + ⁦3%⁩ ترانيكساميك أسيد، بعد الغسول وقبل المرطّب. |
| Body (missing moisturizer) | Moisturize comes after serum: Daily Barrier Moisturizing Cream, hydration without the heavy feel. | الترطيب بييجي بعد السيروم: كريم ديلي باريير المرطّب، ترطيب من غير إحساس تقيل. |
| Body (missing cleanser) | Every routine starts clean: Daily Reset Cleanser, 1–2 pumps morning and night. | كل روتين بيبدأ ببشرة نضيفة: غسول ديلي ريست، 1–2 ضغطة الصبح وبالليل. |
| Button | Add it to my routine (product link) | ضيفيه لروتينك |

### Automation 7 — Review request (21 days after delivery, Judge.me)

| | English | Arabic |
|---|---|---|
| Subject | How was it, honestly? | كانت تجربتك إزاي، بصراحة؟ |
| Preview | Two minutes. It helps the next person choose. | دقيقتين. وبيساعدوا اللي بعدك تختار. |
| Headline | Tell us what you think. | قوليلنا رأيك. |
| Body | Good or not so good, an honest review helps other women choose. Every review is published as written. | حلو أو مش أوي، رأيك الصريح بيساعد غيرك تختار. وكل الآراء بتتنشر زي ما هي. |
| Button | Write a review | اكتبي رأيك |

> No reward for reviews (keeps them honest and avoids disclosure rules). "Published as written" only if the owner
> publishes all reviews, including critical ones; otherwise remove that sentence.

### Automation 8 — Reorder reminders (by product, Shopify Flow)

Internal timings, from the pack directions; adjust after real reorder data (Analytics → Reports → "Customers over
time" and time between orders). Never shown to customers as a duration.

| Product | Reminder after delivery | Suggest |
|---|---|---|
| Daily Defense Sunscreen SPF 50+ | day 28 | SPF Stock-Up |
| Clarity Serum | day 35 | Serum Stock-Up |
| Daily Barrier Moisturizing Cream | day 35 | the cream |
| Daily Reset Cleanser | day 60 | the cleanser |
| A set | the earliest of its products | the same set |

**R1 · reminder** (one email per product; the sunscreen version below; swap the product name and link)

| | English | Arabic |
|---|---|---|
| Subject | Running low on sunscreen? | واقي الشمس قرّب يخلص؟ |
| Preview | Reorder in a tap, or keep a spare ready. | اطلبيه تاني بضغطة، أو خلّي معاكي عبوة احتياطية. |
| Headline | Don't let the last step run out. | ماتخلّيش آخر خطوة تخلص. |
| Body | If your Daily Defense SPF 50+ is getting low, reorder now so your mornings don't skip a step. The SPF Stock-Up gives you two, for less than two bought separately. | لو واقي الشمس ديلي ديفنس ⁦SPF 50+⁩ قرّب يخلص، اطلبيه دلوقتي عشان الصبح مايفوّتش خطوة. وعبوتين واقي شمس بسعر أقل من عبوتين لوحدهم. |
| Button | Reorder · second link: SPF Stock-Up | اطلبيه تاني · عبوتين واقي شمس |

**R2 · 7 days after R1, only if no reorder**

| | English | Arabic |
|---|---|---|
| Subject | A quick reminder about your routine | تذكير سريع بروتينك |
| Preview | Your usual, one tap away. | منتجك المعتاد، على بُعد ضغطة. |
| Headline | Your usual, ready when you are. | منتجك المعتاد، جاهز وقت ما تحبي. |
| Body | [product block] Free delivery in Cairo & Giza from EGP 1,200. | [المنتج] توصيل مجاني للقاهرة والجيزة من 1,200 ج.م. |
| Button | Reorder | اطلبيه تاني |

### Automation 9 — Win-back (no order for 75 days)

**WB1 · day 75**

| | English | Arabic |
|---|---|---|
| Subject | It's been a while | بقالنا فترة |
| Preview | What's new, and what's worth restocking. | الجديد، واللي يستاهل تجدّديه. |
| Headline | We saved your routine. | روتينك لسه هنا. |
| Body | Your last order: [products]. If your routine slipped, start again with one step. Sunscreen is the one not to skip. | آخر طلب ليكي: [المنتجات]. لو الروتين وقف، ابدئي تاني بخطوة واحدة. وواقي الشمس هو الخطوة اللي ماتتنسيش. |
| Button | Shop again → /collections/all | تسوّقي تاني |

**WB2 · day 105, only if no order** (owner decision: send without an offer, or add a one-time code such as EGP 75 off
EGP 800+; never pretend the offer is limited if it isn't)

| | English | Arabic |
|---|---|---|
| Subject | Still here when you need us | موجودين وقت ما تحتاجينا |
| Preview | Your routine, a tap away. | روتينك على بُعد ضغطة. |
| Headline | Ready when you are. | جاهزين وقت ما تكوني جاهزة. |
| Body | [optional code line] Free delivery in Cairo & Giza from EGP 1,200. Cash on delivery available. | [سطر الكود لو موجود] توصيل مجاني للقاهرة والجيزة من 1,200 ج.م. والدفع عند الاستلام متاح. |
| Button | Shop now | تسوّقي دلوقتي |

### Automation 10 — Quiet list clean-up (no opens or clicks for 180 days)

| | English | Arabic |
|---|---|---|
| Subject | Do you still want our emails? | لسه عايزة إيميلاتنا؟ |
| Preview | One click keeps you on the list. | ضغطة واحدة وتفضلي معانا. |
| Headline | Stay or go, your call. | تفضلي ولا تمشي؟ القرار ليكي. |
| Body | We only want to email people who want to hear from us. Tap below to stay. If not, we'll stop in 14 days. | إحنا عايزين نبعت بس للي حابة تسمع مننا. اضغطي تحت عشان تفضلي. ولو لأ، هنوقف الإيميلات بعد 14 يوم. |
| Button | Keep me on the list | خليني معاكم |

Then: Flow removes marketing consent for anyone who didn't click. This keeps delivery into the inbox healthy.

---

## 5. Setting it up (owner's clicks, about 2 hours in total; Claude can help with any step)

1. **Brand:** Shopify admin → Marketing → Automations (or Shopify Email) → Brand settings: logo, colours (section 2),
   sender name "Between Two Suns", reply-to hello@betweentwosuns.co.
2. **Welcome (automation 1):** Marketing → Automations → Create automation → "Welcome new subscribers". Set the waits
   to 0 / 2 / 5 / 9 days, paste W1–W4 from section 4, add the exit "Customer placed an order". Turn on.
3. **Checkout recovery (4):** Create automation → "Recover abandoned checkout". Three emails at 1 h / 24 h / 72 h.
4. **Bag and browse (2, 3):** "Recover abandoned cart" and "Recover abandoned product browse" templates.
5. **5, 6, 8, 9, 10:** Claude builds these in Shopify Flow on request (they need conditions on what she bought).
   Install the free **Shopify Flow** app first: Apps → Shopify App Store → "Shopify Flow" (by Shopify) → Install.
6. **Arabic versions:** duplicate each automation, add the condition "Customer locale is ar" to the Arabic one and
   "is not ar" to the English one, and paste the Arabic column.
7. **Test:** sign up with a test address, start a checkout and leave it, and check each email arrives on a phone in
   both languages.

---

## 6. How we'll know it works (check weekly)

| Measure | Where | A healthy start |
|---|---|---|
| Sign-up rate | Analytics → Reports → Sessions vs new subscribers | 2–5% of visitors |
| Welcome flow orders | Marketing → Automations → Welcome → orders | 5–10% of sign-ups order |
| Checkout recovery | Marketing → Automations → checkout → orders | 5–15% of abandoned checkouts recovered |
| Repeat customers | Analytics → Reports → "Returning customer rate" | 20–30% by 3 months is good for skincare |
| Unsubscribes | each email's report | under 0.5% per email |

These ranges are typical for small skincare brands, not promises. After 4–6 weeks of real data, change one thing at a
time (a subject line, a timing) and compare.

---

## 7. The order emails we already have (checked 2 Dec)

Installed in Shopify in both languages and identical to `notifications/`: order confirmation, shipping confirmation,
delivered. Score: **8.5/10.** Clear, on-brand, right routine order, cash-on-delivery reminder, no promises.

To improve:
1. **Order cancelled** and **Refund** emails are still Shopify's defaults. With cash on delivery, refunds go by
   InstaPay, so the refund email should say so. Claude can brand both (EN + AR) like the others.
2. Delivered email: add one line pointing to P1 ("We'll send you a short how-to in two days") once automation 5 is on.
3. `notifications/README.md` says "gender-neutral Arabic"; the emails are already feminine (owner rule). README fixed.
4. Once the courier is chosen: if it has tracking, the shipping email's "Track your order" uses it automatically; if
   not, the button opens the order page (already handled).
