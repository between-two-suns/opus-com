// Lifecycle email copy (EN + feminine Egyptian Arabic) and structure. Rendered by build.mjs.
// Approved site lines come from the theme locales (L.en / L.ar) so emails and website stay identical.
// Rules (content/retention/lifecycle-plan.md §2): no fake urgency, WELCOME75 has no end date, no duration claims,
// no review incentives, no "you need all four", recovery emails carry no discount.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const L = { en: JSON.parse(fs.readFileSync(path.join(ROOT, 'theme/locales/en.default.json'))), ar: JSON.parse(fs.readFileSync(path.join(ROOT, 'theme/locales/ar.json'))) };
const faq = (lang, k) => L[lang].faq.items[k];
const fill = (s) => s.replace('{{ main }}', '1–3').replace('{{ other }}', '3–5').replace(/\{\{ amount \}\}/g, '1,200').replace('{{ fee }}', '100');
const isoAr = (s) => s.replace(/(\d+%)/g, '⁦$1⁩');

const H = { c: 'daily-reset-cleanser', s: 'clarity-serum', m: 'daily-barrier-moisturizing-cream', d: 'daily-defense-sunscreen-spf-50' };
const STUDIO = { c: 'bts-daily-reset-cleanser-studio.jpg', s: 'bts-clarity-serum-studio.jpg', m: 'bts-daily-barrier-moisturizing-cream-studio.jpg', d: 'bts-daily-defense-sunscreen-spf-50-studio.jpg' };
const APPLY = { c: 'bts-daily-reset-cleanser-application-2.jpg', s: 'bts-clarity-serum-application-2.jpg', m: 'bts-daily-barrier-moisturizing-cream-application-2.jpg', d: 'bts-daily-defense-sunscreen-spf-50-application-2.jpg' };
const STEPN = { c: 1, s: 2, m: 3, d: 4 };

export const COPY = {
  en: {
    name: { c: 'Daily Reset Cleanser', s: 'Clarity Serum', m: 'Daily Barrier Moisturizing Cream', d: 'Daily Defense Sunscreen SPF 50+' },
    price: { c: 'EGP 399', s: 'EGP 499', m: 'EGP 449', d: 'EGP 499', full: 'EGP 1,699', trio: 'EGP 1,349', night: 'EGP 1,299', cpduo: 'EGP 949', core: 'EGP 849', spf2: 'EGP 899', srm2: 'EGP 899' },
    sets: { full: 'The Full Ritual', trio: 'The Clear & Protect Trio', night: 'The Night Ritual', cpduo: 'Clear & Protect Duo', core: 'The Core Duo', spf2: 'SPF Stock-Up', srm2: 'Serum Stock-Up' },
    step: L.en.product.step_name, line: (k) => L.en.copy.products[H[k]].headline, how: (k) => L.en.copy.products[H[k]].how,
    setLine: (h) => L.en.bundles.desc[h],
    tagline: 'fresh skin. always.', made: 'Made in Egypt', legal: "You're receiving this because you signed up at betweentwosuns.co. Unsubscribe · Our address (Shopify adds both automatically).",
    help: 'Questions? Reply to this email. A real person reads every one.',
    finder: 'Find your routine', shopAll: 'Shop all four', sets_: 'Shop the sets',
    reassure: [['Free delivery in Cairo & Giza', 'on orders of EGP 1,200 or more'], ['Cash on delivery', 'pay when your order arrives'], ['Made in Egypt', 'by Integrated Cosmetics Industries']],
    am: 'Morning:', pm: 'Evening:', amSteps: 'Cleanse → Treat → Moisturize → Protect', pmSteps: 'Cleanse → Treat → Moisturize', routineH: 'Your routine',
    spfAny: 'Whichever sunscreen you use, it goes on last, every morning.',
    qty: 'Qty 1',
  },
  ar: {
    name: { c: 'غسول ديلي ريست', s: 'سيروم كلاريتي', m: 'كريم ديلي باريير المرطّب', d: 'واقي الشمس ديلي ديفنس ⁦SPF 50+⁩' },
    price: { c: '399 ج.م', s: '499 ج.م', m: '449 ج.م', d: '499 ج.م', full: '1,699 ج.م', trio: '1,349 ج.م', night: '1,299 ج.م', cpduo: '949 ج.م', core: '849 ج.م', spf2: '899 ج.م', srm2: '899 ج.م' },
    sets: { full: 'الروتين الكامل', trio: 'ثلاثي الصفاء والحماية', night: 'روتين الليل', cpduo: 'ثنائي الصفاء والحماية', core: 'الثنائي الأساسي', spf2: 'عبوتين واقي شمس', srm2: 'عبوتين سيروم' },
    step: L.ar.product.step_name, line: (k) => L.ar.copy.products[H[k]].headline, how: (k) => L.ar.copy.products[H[k]].how,
    setLine: (h) => L.ar.bundles.desc[h],
    tagline: 'بشرة منتعشة. دايمًا.', made: 'صناعة مصرية', legal: 'وصلك الإيميل ده عشان اشتركتي على ⁦betweentwosuns.co⁩. إلغاء الاشتراك · عنواننا (Shopify بيضيفهم تلقائيًا).',
    help: 'عندك سؤال؟ ردّي على الإيميل ده، وفي حد مننا بيقرا كل رسالة.',
    finder: 'اكتشفي روتينك', shopAll: 'تسوّقي المنتجات الأربعة', sets_: 'تسوّقي المجموعات',
    reassure: [['توصيل مجاني للقاهرة والجيزة', 'للطلبات من 1,200 ج.م'], ['الدفع عند الاستلام', 'ادفعي لما طلبك يوصلك'], ['صناعة مصرية', 'في Integrated Cosmetics Industries']],
    am: 'الصبح:', pm: 'بالليل:', amSteps: 'تنظيف ← عناية ← ترطيب ← حماية', pmSteps: 'تنظيف ← عناية ← ترطيب', routineH: 'روتينك',
    spfAny: 'وأيًّا كان واقي الشمس اللي بتستخدميه، بيبقى آخر خطوة كل صبح.',
    qty: 'الكمية: 1',
  },
};

const foot = (c) => [{ type: 'support', text: c.help }, { type: 'footer', tagline: c.tagline, made: c.made, legal: c.legal }];
const prod = (c, k, o = {}) => ({ img: STUDIO[k], name: c.name[k], line: c.line(k), price: c.price[k], tag: `0${STEPN[k]} · ${c.step['s' + STEPN[k]]}`, ...o });
const tx = (lang, en, ar) => (lang === 'en' ? en : ar);

export const EMAILS = [
  // ───────── 1 · WELCOME (subscribed, no order; stops when she orders) ─────────
  {
    id: 'W1', name: 'Welcome · brand introduction', when: 'Welcome flow · immediately after sign-up. Stops if she orders.', design: true,
    copy: { en: { subject: 'Welcome to Between Two Suns', preview: 'Four steps, one routine, and EGP 75 off your first order.' }, ar: { subject: 'أهلًا بيكي في Between Two Suns', preview: 'أربع خطوات، روتين واحد، وخصم 75 ج.م على أول طلب.' } },
    modules: (lang, c) => [
      { type: 'image', src: 'bts-lineup-sky.jpg', alt: tx(lang, 'The four Between Two Suns steps against a blue sky', 'خطوات Between Two Suns الأربعة قدام سما زرقا'), full: true, pad: 20 },
      { type: 'hero', eyebrow: L[lang].sections.hero.eyebrow, title: tx(lang, 'Welcome to Between Two Suns', 'أهلًا بيكي في Between Two Suns'),
        text: tx(lang, 'Made in Egypt for the days that don’t slow down. Four skincare essentials to cleanse, treat, moisturize and protect — from the first sun to the second.', 'معمولة في مصر لأيامك المليانة حركة. أربع خطوات أساسية لتنظيف بشرتك، والعناية بيها، وترطيبها وحمايتها — من أول شمس لحد تاني شمس.') },
      { type: 'quote', eyebrow: tx(lang, 'What we believe', 'اللي مؤمنين بيه'), title: tx(lang, 'A routine, not a cabinet.', 'روتين، مش دولاب مليان منتجات.'),
        text: tx(lang, 'More products don’t automatically mean better skincare. We believe in clear steps, purposeful formulas and knowing why you’re using what you’re using.', 'مش كل ما المنتجات تزيد، العناية تبقى أحسن. إحنا مؤمنين بخطوات واضحة، وتركيبات ليها هدف، وإنك تبقي عارفة بتستخدمي كل منتج ليه.') },
      { type: 'offer', label: tx(lang, 'Your welcome offer', 'هدية الترحيب'), code: 'WELCOME75',
        terms: tx(lang, 'EGP 75 off your first order of EGP 800 or more. Enter the code at checkout, using the email you signed up with.', 'خصم 75 ج.م على أول طلب من 800 ج.م أو أكتر. اكتبي الكود وقت إتمام الطلب، بنفس الإيميل اللي اشتركتي بيه.') },
      { type: 'text', h: tx(lang, 'Not sure where to start?', 'مش عارفة تبدئي منين؟'), p: tx(lang, 'Answer three quick questions and we’ll show you the steps that suit your skin.', 'جاوبي على تلات أسئلة سريعة، وهنقولك الخطوات اللي تناسب بشرتك.'), button: c.finder },
      { type: 'reassure', rows: c.reassure },
      ...foot(c),
    ],
  },
  {
    id: 'W2', name: 'Welcome · brand storytelling (climate)', when: 'Welcome flow · day 2. Stops if she orders.', design: true,
    copy: { en: { subject: 'Your skin goes through a lot in one day', preview: 'Why we made a routine that keeps up with yours.' }, ar: { subject: 'بشرتك بتعدّي على كتير في يوم واحد', preview: 'ليه عملنا روتين يواكب يومك.' } },
    modules: (lang, c) => [
      { type: 'image', src: 'bts-portrait-window-wide.jpg', alt: tx(lang, 'Woman by a sunlit window in Cairo', 'ست جنب شبّاك فيه شمس في القاهرة'), full: true, pad: 20 },
      { type: 'hero', eyebrow: tx(lang, 'Why Between Two Suns', 'ليه Between Two Suns؟'), title: tx(lang, 'From the first sun to the second.', 'من أول شمس لحد تاني شمس.'),
        text: tx(lang, 'Your day doesn’t happen in one place, one temperature or one kind of weather. And taking care of your skin shouldn’t mean planning your whole day around it.', 'يومك مش كله في مكان واحد، ولا في نفس الجو. والعناية ببشرتك مش المفروض تخلّيكي تغيّري يومك عشانها.') },
      { type: 'text', p: [tx(lang, 'Between Two Suns is built around the moments in between — the commute, the office, the heat, the evening out and everything that makes a day yours.', 'Between Two Suns اتعملت لكل اللحظات اللي بين أول اليوم وآخره: المشاوير، الشغل، الحر، الخروجات، وكل التفاصيل اللي بتكوّن يومك.'), tx(lang, '<strong>Skincare for the life you’re already living.</strong>', '<strong>عناية ببشرتك تناسب الحياة اللي بتعيشيها فعلًا.</strong>')] },
      { type: 'quote', eyebrow: tx(lang, 'Climate-adapted skincare', 'عناية متكيّفة مع المناخ'), title: L[lang].sections.climate_switch.lines.humidity, text: L[lang].sections.climate_switch.lines.heat },
      { type: 'steps', h: tx(lang, 'Light textures. Four steps.', 'قوام خفيف. أربع خطوات.'), rows: ['c', 's', 'm', 'd'].map((k) => ({ step: STEPN[k], label: c.step['s' + STEPN[k]], name: c.name[k], line: c.line(k) })) },
      { type: 'text', p: tx(lang, 'Use all four or start with one. Each step works on its own, and they’re made to work together.', 'استخدمي الأربعة أو ابدئي بخطوة واحدة. كل خطوة بتشتغل لوحدها، ومعمولين كمان يشتغلوا مع بعض.'), button: tx(lang, 'Read our story', 'اعرفي حكايتنا') },
      ...foot(c),
    ],
  },
  {
    id: 'W3', name: 'Welcome · find your starting point (sets)', when: 'Welcome flow · day 5. Stops if she orders. With a routine-finder result, the matching set leads (variants below).', design: true,
    copy: { en: { subject: 'Where to start, based on your skin', preview: 'Three easy starting points, and why sets cost less.' }, ar: { subject: 'تبدئي منين؟ حسب بشرتك', preview: 'تلات بدايات سهلة، وليه المجموعات سعرها أقل.' } },
    modules: (lang, c) => [
      { type: 'hero', eyebrow: tx(lang, 'Find your starting point', 'نقطة البداية'), title: tx(lang, 'Start with what your skin needs.', 'ابدئي باللي بشرتك محتاجاه.'),
        text: tx(lang, 'Every set is a ready-made routine, and costs less than the same products bought separately.', 'كل مجموعة روتين جاهز، وسعرها أقل من نفس المنتجات لو اشتريتي كل واحد لوحده.') },
      { type: 'cards', items: [
        { img: 'bts-the-core-duo.jpg', tag: tx(lang, 'Excess oil and shine', 'للدهون واللمعان'), name: c.sets.core, line: c.setLine('the-core-duo'), price: c.price.core },
        { img: 'bts-clear-protect-duo.jpg', tag: tx(lang, 'Dark spots and sun', 'للتصبغات والشمس'), name: c.sets.cpduo, line: c.setLine('clear-protect-duo'), price: c.price.cpduo, alt: c.sets.cpduo },
        { img: 'bts-the-night-ritual.jpg', tag: tx(lang, 'Evenings', 'لروتين الليل'), name: c.sets.night, line: c.setLine('the-night-ritual'), price: c.price.night },
        { img: 'bts-the-full-ritual.jpg', tag: tx(lang, 'The whole routine', 'للروتين كله'), name: c.sets.full, line: c.setLine('the-full-ritual'), price: c.price.full },
      ] },
      { type: 'text', p: tx(lang, 'The Full Ritual, The Night Ritual and The Clear & Protect Trio also qualify for free delivery in Cairo & Giza.', 'الروتين الكامل وروتين الليل وثلاثي الصفاء والحماية كمان بيوصلوا للتوصيل المجاني في القاهرة والجيزة.'), muted: true, size: 15, button: c.sets_, link: tx(lang, 'Not sure? Find your routine', 'مش متأكدة؟ اكتشفي روتينك') },
      ...foot(c),
    ],
    variants: [
      ['Finder result: oil & shine', 'The Core Duo leads; then Night Ritual, Full Ritual', 'الثنائي الأساسي في الأول، وبعده روتين الليل والروتين الكامل'],
      ['Finder result: dark spots / tone', 'Clear & Protect Duo leads; then the Trio, Full Ritual', 'ثنائي الصفاء والحماية في الأول، وبعده الثلاثي والروتين الكامل'],
      ['Finder result: full routine', 'The Full Ritual leads; then the Trio, Night Ritual', 'الروتين الكامل في الأول، وبعده الثلاثي وروتين الليل'],
      ['No result', 'As designed (four cards)', 'زي التصميم (أربع كروت)'],
    ],
  },
  {
    id: 'W4', name: 'Welcome · good questions, straight answers', when: 'Welcome flow · day 9. Only if still no order.', design: false,
    copy: { en: { subject: 'Good questions, straight answers', preview: 'Skin type, delivery, paying on arrival and more.' }, ar: { subject: 'أسئلة مهمة، وإجابات واضحة', preview: 'نوع البشرة، والتوصيل، والدفع عند الاستلام، وأكتر.' } },
    modules: (lang, c) => [
      { type: 'hero', eyebrow: tx(lang, 'Before you choose', 'قبل ما تختاري'), title: tx(lang, 'Good questions. Straight answers.', 'أسئلة مهمة. وإجابات واضحة.') },
      { type: 'faq', items: ['skin_type', 'all_four', 'delivery_time', 'cod', 'made'].map((k) => [faq(lang, k).q, fill(faq(lang, k).a)]) },
      { type: 'offer', label: tx(lang, 'Your welcome offer', 'هدية الترحيب'), code: 'WELCOME75', terms: tx(lang, 'EGP 75 off your first order of EGP 800 or more.', 'خصم 75 ج.م على أول طلب من 800 ج.م أو أكتر.') },
      { type: 'text', p: '', button: c.finder },
      ...foot(c),
    ],
  },
  // ───────── 2 · BROWSE (subscribers; viewed a product, no add to bag) ─────────
  {
    id: 'B1', name: 'Browse recovery · product education', when: '4 hours after viewing a product. Stops if she adds it to the bag, starts checkout or orders; never sent while bag or checkout recovery is running. One variant per product.', design: true,
    copy: { en: { subject: 'Still deciding on Clarity Serum?', preview: 'What it does, how it feels, and how to tell if it suits you.' }, ar: { subject: 'لسه بتفكّري في سيروم كلاريتي؟', preview: 'بيعمل إيه، وإحساسه على البشرة، وإزاي تعرفي إذا كان مناسب ليكي.' } },
    modules: (lang, c) => [
      { type: 'image', src: APPLY.s, alt: tx(lang, 'Clarity Serum in use', 'سيروم كلاريتي وهو بيتحط'), pad: 20 },
      { type: 'hero', eyebrow: tx(lang, '02 · Treat', '02 · عناية'), title: tx(lang, 'Still deciding on Clarity Serum?', 'لسه بتفكّري في سيروم كلاريتي؟'), text: c.line('s') },
      { type: 'faq', items: [
        [tx(lang, 'What’s in it', 'فيه إيه'), tx(lang, '5% Niacinamide and 3% Tranexamic Acid for excess oil, dark spots and uneven tone, with Hyaluronic Acid for hydration.', isoAr('5% نياسيناميد و3% ترانيكساميك أسيد للدهون الزايدة والتصبغات ولون البشرة غير الموحّد، مع الهيالورونيك أسيد للترطيب.'))],
        [tx(lang, 'How it feels', 'إحساسه على البشرة'), tx(lang, 'A lightweight serum that absorbs without the heavy feel.', 'سيروم خفيف بيتشرّب من غير إحساس تقيل.')],
        [tx(lang, 'How to use it', 'طريقة الاستخدام'), c.how('s')],
      ] },
      { type: 'products', items: [prod(c, 's', { cta: tx(lang, 'See the details', 'شوفي التفاصيل') })] },
      { type: 'text', p: tx(lang, 'Not sure it suits your skin? Three quick questions will tell you.', 'مش متأكدة إنه مناسب لبشرتك؟ تلات أسئلة سريعة هتقولك.'), button: c.finder, ghost: true },
      ...foot(c),
    ],
  },
  // ───────── 3 · BAG (subscribers; added to bag, no checkout) ─────────
  {
    id: 'C1', name: 'Bag recovery', when: '2 hours after adding to the bag. Stops when checkout starts or she orders.', design: false,
    copy: { en: { subject: 'Your bag, whenever you’re ready', preview: 'Free delivery in Cairo & Giza from EGP 1,200. Pay on arrival if you prefer.' }, ar: { subject: 'سلّتك، وقت ما تكوني جاهزة', preview: 'توصيل مجاني للقاهرة والجيزة من 1,200 ج.م، والدفع عند الاستلام لو تحبي.' } },
    modules: (lang, c) => [
      { type: 'hero', title: tx(lang, 'Ready when you are.', 'وقت ما تكوني جاهزة.'), text: tx(lang, 'Here’s what you picked.', 'دي المنتجات اللي اخترتيها.') },
      { type: 'lines', items: [{ img: STUDIO.d, name: c.name.d, qty: c.qty, price: c.price.d }, { img: STUDIO.s, name: c.name.s, qty: c.qty, price: c.price.s }] },
      { type: 'reassure', rows: c.reassure.slice(0, 2) },
      { type: 'text', p: '', button: tx(lang, 'Go to my bag', 'روحي للسلة') },
      ...foot(c),
    ],
  },
  // ───────── 4 · CHECKOUT RECOVERY (highest-priority marketing flow) ─────────
  {
    id: 'K1', name: 'Checkout recovery 1 · help', when: '1 hour after an unfinished checkout. Stops when she orders.', design: true,
    copy: { en: { subject: 'Need a hand with your order?', preview: 'Pick up where you left off, or reply and we’ll help.' }, ar: { subject: 'محتاجة مساعدة في طلبك؟', preview: 'كمّلي من مكان ما وقفتي، أو ردّي علينا وهنساعدك.' } },
    modules: (lang, c) => [
      { type: 'hero', eyebrow: tx(lang, 'Your checkout', 'إتمام الطلب'), title: tx(lang, 'Pick up where you left off.', 'كمّلي من مكان ما وقفتي.'),
        text: tx(lang, 'Your details are still in your checkout. If something didn’t work, reply to this email and we’ll sort it out with you.', 'بياناتك لسه موجودة في صفحة إتمام الطلب. ولو حصلت أي مشكلة، ردّي على الإيميل ده وهنحلّها معاكي.'), button: tx(lang, 'Return to checkout', 'ارجعي لإتمام الطلب') },
      { type: 'lines', items: [{ img: 'bts-the-full-ritual.jpg', name: c.sets.full, qty: c.qty, price: c.price.full }] },
      { type: 'reassure', rows: c.reassure.slice(0, 2) },
      ...foot(c),
    ],
  },
  {
    id: 'K2', name: 'Checkout recovery 2 · pay on arrival', when: '24 hours after an unfinished checkout. Stops when she orders.', design: false,
    copy: { en: { subject: 'Pay when your order arrives', preview: 'Cash on delivery, with no extra charge.' }, ar: { subject: 'ادفعي لما طلبك يوصلك', preview: 'الدفع عند الاستلام، من غير رسوم إضافية.' } },
    modules: (lang, c) => [
      { type: 'hero', title: tx(lang, 'No card needed.', 'مش محتاجة كارت.'), text: tx(lang, 'Choose cash on delivery at checkout and pay when your order reaches you. There’s no extra charge for it.', 'اختاري الدفع عند الاستلام وقت إتمام الطلب، وادفعي لما الطلب يوصلك. ومن غير أي رسوم إضافية.'), button: tx(lang, 'Return to checkout', 'ارجعي لإتمام الطلب') },
      { type: 'lines', items: [{ img: 'bts-the-full-ritual.jpg', name: c.sets.full, qty: c.qty, price: c.price.full }] },
      { type: 'faq', items: ['delivery_cost', 'delivery_time'].map((k) => [faq(lang, k).q, fill(faq(lang, k).a)]) },
      ...foot(c),
    ],
  },
  {
    id: 'K3', name: 'Checkout recovery 3 · last answers', when: '72 hours after an unfinished checkout. Last reminder for that checkout.', design: false,
    copy: { en: { subject: 'A few answers before you decide', preview: 'Returns, ingredients and who to ask.' }, ar: { subject: 'شوية إجابات قبل ما تقرّري', preview: 'الاسترجاع، والمكوّنات، وتسألي مين.' } },
    modules: (lang, c) => [
      { type: 'hero', title: tx(lang, 'Questions before you order?', 'عندك أسئلة قبل ما تطلبي؟') },
      { type: 'faq', items: [[faq(lang, 'returns').q, tx(lang, 'You can return unopened products within 14 days of delivery, and we replace or refund damaged, defective or incorrect products at no additional shipping cost to you.', 'تقدري ترجّعي المنتجات اللي متفتحتش خلال 14 يوم من الاستلام، والمنتجات التالفة أو المعيبة أو الغلط بنستبدلها أو نرجّعلك فلوسها من غير أي تكلفة شحن زيادة.')], [faq(lang, 'inci').q, fill(faq(lang, 'inci').a)], [faq(lang, 'sensitive').q, faq(lang, 'sensitive').a]] },
      { type: 'text', p: tx(lang, 'This is our last reminder about this checkout.', 'ده آخر تذكير مننا بالطلب ده.'), muted: true, size: 15, button: tx(lang, 'Return to checkout', 'ارجعي لإتمام الطلب') },
      ...foot(c),
    ],
  },
  // ───────── 5 · POST-PURCHASE EDUCATION (verified delivery only) ─────────
  {
    id: 'P1', name: 'Getting started · by what she bought', when: 'Day of verified delivery, or the next morning. One variant per product or set (only the steps she bought). Never on fulfilment alone.', design: true,
    copy: { en: { subject: 'How to start with your Full Ritual', preview: 'Morning and evening, in the right order.' }, ar: { subject: 'إزاي تبدئي الروتين الكامل', preview: 'الصبح وبالليل، بالترتيب الصح.' } },
    modules: (lang, c) => [
      { type: 'image', src: 'bts-the-full-ritual.jpg', alt: c.sets.full, pad: 20 },
      { type: 'hero', eyebrow: tx(lang, 'Your order has arrived', 'طلبك وصل'), title: tx(lang, 'Here’s how to start.', 'إزاي تبدئي.') },
      { type: 'routine', h: c.routineH, am: c.am, pm: c.pm, amSteps: c.amSteps, pmSteps: c.pmSteps },
      { type: 'steps', rows: ['c', 's', 'm', 'd'].map((k) => ({ step: STEPN[k], label: c.step['s' + STEPN[k]], name: c.name[k], line: c.how(k) })) },
      { type: 'text', p: tx(lang, 'New to a product? Introduce one at a time and patch test first if your skin is sensitive.', 'أول مرة تستخدمي المنتج؟ ابدئي بمنتج واحد كل مرة، وجرّبيه الأول لو بشرتك حساسة.'), muted: true, size: 15, link: tx(lang, 'Read the full how-to', 'اقري طريقة الاستخدام كاملة') },
      ...foot(c),
    ],
    variants: [
      ['Cleanser only', 'Cleanser how-to + “Whichever sunscreen you use, it goes on last, every morning.”', 'طريقة استخدام الغسول + «وأيًّا كان واقي الشمس اللي بتستخدميه، بيبقى آخر خطوة كل صبح.»'],
      ['Serum only / Serum Stock-Up', 'Serum how-to (a few drops, after cleansing, before moisturizer) + the sunscreen line', 'طريقة استخدام السيروم + سطر واقي الشمس'],
      ['Moisturizer only', 'Moisturizer how-to (after serum, sunscreen after it in the morning) + the sunscreen line', 'طريقة استخدام المرطّب + سطر واقي الشمس'],
      ['Sunscreen only / SPF Stock-Up', 'Sunscreen how-to: face and neck, last step every morning, reapply every 2 hours', 'طريقة استخدام واقي الشمس: الوش والرقبة، آخر خطوة كل صبح، وجدّديه كل ساعتين'],
      ['Duos, Trio, Night Ritual', 'Only the steps inside the set, in routine order (+ the sunscreen line if the set has none)', 'الخطوات اللي في المجموعة بس، بترتيب الروتين (+ سطر واقي الشمس لو المجموعة مفيهاش)'],
      ['Full Ritual', 'As designed', 'زي التصميم'],
    ],
  },
  {
    id: 'P2', name: 'Check-in', when: '10 days after verified delivery.', design: false,
    copy: { en: { subject: 'How’s your skin feeling?', preview: 'A quick check-in, and help if you need it.' }, ar: { subject: 'بشرتك عاملة إيه؟', preview: 'سؤال سريع، ومساعدة لو محتاجاها.' } },
    modules: (lang, c) => [
      { type: 'hero', title: tx(lang, 'Ten days in.', 'عدّى عشر أيام.'), text: tx(lang, 'How is your routine going? If anything is unclear — the order, the amount, how it feels — reply to this email. We read every message and we answer.', 'روتينك ماشي إزاي؟ لو في أي حاجة مش واضحة — الترتيب، أو الكمية، أو إحساسها على بشرتك — ردّي على الإيميل ده. بنقرا كل رسالة وبنرد.') },
      { type: 'quote', eyebrow: tx(lang, 'One habit worth keeping', 'عادة تستاهل تفضل معاكي'), title: tx(lang, 'Sunscreen, last, every morning.', 'واقي الشمس، آخر خطوة، كل صبح.'), text: tx(lang, 'And again every 2 hours when you’re out.', 'وجدّديه كل ساعتين وإنتي برّه.') },
      ...foot(c),
    ],
  },
  // ───────── 6 · COMPLEMENT (day 14, she doesn't own a step) ─────────
  {
    id: 'X1', name: 'A step to complement your routine', when: '14 days after verified delivery, if her orders don’t include a step. One recommendation, chosen by what she bought (variants).', design: false,
    copy: { en: { subject: 'A step to complement your routine', preview: 'Made to work with what you already use.' }, ar: { subject: 'خطوة تكمّل روتينك', preview: 'معمولة تشتغل مع اللي بتستخدميه.' } },
    modules: (lang, c) => [
      { type: 'hero', eyebrow: tx(lang, 'For your routine', 'لروتينك'), title: tx(lang, 'A step to complement your routine.', 'خطوة تكمّل روتينك.'),
        text: tx(lang, 'Already have a sunscreen you love? Keep it. If you’re looking for one that feels light and leaves no white cast, this is ours.', 'عندك واقي شمس بتحبيه؟ خليكي عليه. ولو بتدوّري على واحد خفيف ومش بيسيب أثر أبيض، ده بتاعنا.') },
      { type: 'products', big: true, items: [prod(c, 'd', { cta: tx(lang, 'See the details', 'شوفي التفاصيل') })] },
      ...foot(c),
    ],
    variants: [
      ['Bought serum or cleanser, no sunscreen', 'Daily Defense SPF 50+ (as designed)', 'ديلي ديفنس ⁦SPF 50+⁩ (زي التصميم)'],
      ['Bought serum, no moisturizer', 'Daily Barrier Moisturizing Cream: “Already have a moisturizer you like? Keep it. If you want hydration without the heavy feel, this is ours.”', 'كريم ديلي باريير: «عندك مرطّب بتحبيه؟ خليكي عليه. ولو عايزة ترطيب من غير إحساس تقيل، ده بتاعنا.»'],
      ['Bought sunscreen only', 'Clarity Serum: “If excess oil or dark spots are on your mind, this is the step we made for them.”', 'سيروم كلاريتي: «لو الدهون الزايدة أو التصبغات شاغلينك، دي الخطوة اللي عملناها ليهم.»'],
      ['Owns all four', 'Not sent', 'مش بيتبعت'],
    ],
  },
  // ───────── 7 · REVIEW REQUEST (Judge.me, verified delivery) ─────────
  {
    id: 'RV', name: 'Review request (Judge.me)', when: 'Judge.me, after verified delivery: cleanser and sunscreen ~day 14, cream ~day 21, serum and sets ~day 30 if Judge.me allows per-product timing; otherwise one delay of 21 days.', design: true,
    copy: { en: { subject: 'How is Clarity Serum working for you?', preview: 'Your honest review helps other women choose.' }, ar: { subject: 'تجربتك مع سيروم كلاريتي عاملة إيه؟', preview: 'رأيك الصريح بيساعد غيرك تختار.' } },
    modules: (lang, c) => [
      { type: 'image', src: APPLY.s, alt: tx(lang, 'Clarity Serum in use', 'سيروم كلاريتي وهو بيتحط'), pad: 20 },
      { type: 'hero', eyebrow: tx(lang, 'Your review', 'رأيك'), title: tx(lang, 'Tell us honestly.', 'قوليلنا رأيك بصراحة.'),
        text: tx(lang, 'Your review helps other women decide whether Clarity Serum is right for them. Whatever your experience, we’d like to hear it, and we read every one.', 'رأيك بيساعد غيرك تعرف إذا كان سيروم كلاريتي مناسب ليها. يهمنا نعرف رأيك بكل صراحة، وبنقرا كل رأي.') },
      { type: 'rating', note: tx(lang, 'Tap a number to start (1 = not for me, 5 = love it)', 'اضغطي على رقم عشان تبدئي (1 = مش مناسب ليا، 5 = حبيته جدًا)') },
      { type: 'text', p: '', button: tx(lang, 'Write a review', 'اكتبي رأيك') },
      ...foot(c),
    ],
  },
  // ───────── 8 · REPLENISHMENT (by product, units and delivered date) ─────────
  {
    id: 'R1', name: 'Restock reminder · by product', when: 'Internal timing from delivered date × units (sunscreen 28, serum 35, cream 35, cleanser 60 days per unit). Stops if she reorders that product.', design: true,
    copy: { en: { subject: 'Time to restock your sunscreen?', preview: 'Reorder your Daily Defense SPF 50+, or keep a spare.' }, ar: { subject: 'وقت تجدّدي واقي الشمس؟', preview: 'اطلبي ديلي ديفنس ⁦SPF 50+⁩ تاني، أو خلّي معاكي واحد احتياطي.' } },
    modules: (lang, c) => [
      { type: 'image', src: APPLY.d, alt: tx(lang, 'Daily Defense Sunscreen SPF 50+ in use', 'واقي الشمس ديلي ديفنس وهو بيتحط'), pad: 20 },
      { type: 'hero', eyebrow: tx(lang, 'Your routine', 'روتينك'), title: tx(lang, 'Running low on sunscreen?', 'واقي الشمس قرّب يخلص؟'),
        text: tx(lang, 'If your Daily Defense SPF 50+ is getting low, restock before your mornings skip their last step.', 'لو واقي الشمس ديلي ديفنس ⁦SPF 50+⁩ قرّب يخلص، جدّديه قبل ما الصبح يفوّت آخر خطوة.') },
      { type: 'products', items: [
        prod(c, 'd', { tag: tx(lang, 'Your usual', 'منتجك المعتاد'), line: tx(lang, '50 g', '50 جم'), cta: tx(lang, 'Reorder', 'اطلبيه تاني') }),
        { img: 'bts-spf-stock-up.jpg', tag: tx(lang, 'Keep a spare', 'واحد احتياطي'), name: c.sets.spf2, line: tx(lang, 'Two packs, for less than buying each one separately.', 'وفّري مع عبوتين واقي شمس بدل ما تشتري كل عبوة لوحدها.'), price: c.price.spf2, cta: tx(lang, 'See the Stock-Up', 'شوفي العبوتين') },
      ] },
      ...foot(c),
    ],
    variants: [
      ['Serum', 'Clarity Serum + Serum Stock-Up', 'سيروم كلاريتي + عبوتين سيروم'],
      ['Cream', 'Daily Barrier Moisturizing Cream only (no Stock-Up exists)', 'كريم ديلي باريير بس (مفيش عبوتين)'],
      ['Cleanser', 'Daily Reset Cleanser only', 'غسول ديلي ريست بس'],
      ['From a set', 'Only the product that is due, never the whole set again', 'المنتج اللي قرّب يخلص بس، مش المجموعة كلها'],
    ],
  },
  {
    id: 'R2', name: 'Restock reminder 2', when: '7 days after R1, only if she hasn’t reordered that product.', design: false,
    copy: { en: { subject: 'Your sunscreen, when you need it', preview: 'A gentle reminder. Free delivery in Cairo & Giza from EGP 1,200.' }, ar: { subject: 'واقي الشمس، وقت ما تحتاجيه', preview: 'تذكير بسيط. وتوصيل مجاني للقاهرة والجيزة من 1,200 ج.م.' } },
    modules: (lang, c) => [
      { type: 'hero', title: tx(lang, 'A gentle reminder.', 'تذكير بسيط.'), text: tx(lang, 'In case your Daily Defense SPF 50+ is nearly finished, it’s here whenever you’re ready.', 'لو واقي الشمس ديلي ديفنس ⁦SPF 50+⁩ خلاص قرّب يخلص، موجود وقت ما تكوني جاهزة.') },
      { type: 'products', items: [prod(c, 'd', { cta: tx(lang, 'Reorder', 'اطلبيه تاني') })] },
      { type: 'reassure', rows: c.reassure.slice(0, 2) },
      ...foot(c),
    ],
  },
  // ───────── 9 · WIN-BACK (no discount at launch) ─────────
  {
    id: 'WB1', name: 'Win-back · first-time customer', when: 'No second order: her product window + 30 days (e.g. ~day 60 after a sunscreen, ~day 90 after a cleanser).', design: false,
    copy: { en: { subject: 'How did your routine go?', preview: 'We’d love to know, and we’re here if you need anything.' }, ar: { subject: 'روتينك كان عامل إيه؟', preview: 'حابين نعرف، وموجودين لو محتاجة أي حاجة.' } },
    modules: (lang, c) => [
      { type: 'hero', title: tx(lang, 'We’d love to know how it went.', 'حابين نعرف التجربة كانت إزاي.'), text: tx(lang, 'If your routine worked for you, your products are below whenever you need them. If something didn’t, reply and tell us. We read every message.', 'لو الروتين عجبك، منتجاتك موجودة تحت وقت ما تحتاجيها. ولو في حاجة ماعجبتكيش، ردّي وقوليلنا. بنقرا كل رسالة.') },
      { type: 'products', items: [prod(c, 's', { cta: tx(lang, 'Reorder', 'اطلبيه تاني') })] },
      ...foot(c),
    ],
  },
  {
    id: 'WB2', name: 'Win-back · repeat customer', when: 'Repeat customer past her usual reorder gap + 30 days.', design: false,
    copy: { en: { subject: 'Your usual, whenever you need it', preview: 'Everything you reorder, in one place.' }, ar: { subject: 'منتجاتك المعتادة، وقت ما تحتاجيها', preview: 'كل اللي بتطلبيه، في مكان واحد.' } },
    modules: (lang, c) => [
      { type: 'hero', title: tx(lang, 'Your usual, ready when you are.', 'منتجاتك المعتادة، جاهزة وقت ما تحبي.') },
      { type: 'products', items: [prod(c, 'd', { cta: tx(lang, 'Reorder', 'اطلبيه تاني') }), prod(c, 's', { cta: tx(lang, 'Reorder', 'اطلبيه تاني') })] },
      { type: 'reassure', rows: c.reassure.slice(0, 2) },
      ...foot(c),
    ],
  },
  // ───────── 10 · LIST CARE ─────────
  {
    id: 'S1', name: 'Staying in touch (list care)', when: 'Subscribers with no clicks, orders or visits in 180 days. Those who don’t click are moved out of routine marketing; their consent record is not changed.', design: false,
    copy: { en: { subject: 'Would you like to keep hearing from us?', preview: 'One tap keeps our emails coming.' }, ar: { subject: 'تحبي تفضلي على تواصل معانا؟', preview: 'ضغطة واحدة وإيميلاتنا تفضل توصلك.' } },
    modules: (lang, c) => [
      { type: 'hero', title: tx(lang, 'Would you like to keep hearing from us?', 'تحبي تفضلي على تواصل معانا؟'),
        text: tx(lang, 'We’d rather send our emails to people who enjoy them. If you’d like to stay, tap below. If not, there’s nothing to do: we’ll send fewer emails from now on, and you can unsubscribe at any time.', 'إحنا بنفضّل نبعت إيميلاتنا للي بتستمتع بيها. لو حابة تفضلي معانا، اضغطي تحت. ولو لأ، مش محتاجة تعملي حاجة: هنقلّل الإيميلات من دلوقتي، وتقدري تلغي الاشتراك في أي وقت.'), button: tx(lang, 'Yes, keep me in touch', 'أيوه، خلّيني على تواصل') },
      ...foot(c),
    ],
  },
];
