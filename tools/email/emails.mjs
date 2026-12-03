// Lifecycle email copy (EN + feminine Egyptian Arabic) and composition, v3 (DECISIONS 436, 438). Rendered by build.mjs.
// Approved site lines come from the theme locales (L.en / L.ar) so emails and website stay identical.
// Rules (content/retention/lifecycle-plan.md §2): no fake urgency, WELCOME75 has no end date, no duration claims,
// no review incentives, no "you need all four", recovery emails carry no discount, one main action per email.
// Photos: E('<slot>') = Shopify File bts-email-<slot>.jpg (approved photos cut to fixed shapes; replace in Files).
// Links: U(lang, path) → {{SITE}}/ar/... ({{ shop.url }} in paste files). Review requests are sent by Judge.me
// (owner, 3 Dec): RV here is the style and wording guide for Judge.me's own email.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const L = { en: JSON.parse(fs.readFileSync(path.join(ROOT, 'theme/locales/en.default.json'))), ar: JSON.parse(fs.readFileSync(path.join(ROOT, 'theme/locales/ar.json'))) };
const PACK = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(ROOT, 'content/products.json'))).products.map((p) => [p.handle, p]));
const faq = (lang, k) => L[lang].faq.items[k];
const fill = (s) => s.replace('{{ main }}', '1–3').replace('{{ other }}', '3–5').replace(/\{\{ amount \}\}/g, '1,200').replace('{{ fee }}', '100');
const iso = (s) => s.replace(/(\d+(?:–\d+)?%?)/g, '⁦$1⁩'); // keep numbers, ranges and % the right way round in Arabic
const E = (slot) => `bts-email-${slot}.jpg`;
const U = (lang, p) => `{{SITE}}${lang === 'ar' ? '/ar' : ''}${p}`;

const H = { c: 'daily-reset-cleanser', s: 'clarity-serum', m: 'daily-barrier-moisturizing-cream', d: 'daily-defense-sunscreen-spf-50' };
const SLOT = { c: 'cleanser', s: 'serum', m: 'cream', d: 'sunscreen' };
const STEPN = { c: 1, s: 2, m: 3, d: 4 };

export const COPY = {
  en: {
    name: { c: 'Daily Reset Cleanser', s: 'Clarity Serum', m: 'Daily Barrier Moisturizing Cream', d: 'Daily Defense Sunscreen SPF 50+' },
    price: { c: 'EGP 399', s: 'EGP 499', m: 'EGP 449', d: 'EGP 499', full: 'EGP 1,699', trio: 'EGP 1,349', night: 'EGP 1,299', cpduo: 'EGP 949', core: 'EGP 849', spf2: 'EGP 899', srm2: 'EGP 899' },
    save: (n) => `Save EGP ${n}`,
    sets: { full: 'The Full Ritual', trio: 'The Clear & Protect Trio', night: 'The Night Ritual', cpduo: 'Clear & Protect Duo', core: 'The Core Duo', spf2: 'SPF Stock-Up', srm2: 'Serum Stock-Up' },
    step: L.en.product.step_name, line: (k) => L.en.copy.products[H[k]].headline, how: (k) => L.en.copy.products[H[k]].how,
    badges: (k) => PACK[H[k]].badges.map((b) => b.en), hero: (k) => PACK[H[k]].hero_ingredients.en,
    setLine: (h) => L.en.bundles.desc[h],
    tagline: 'fresh skin. always.', made: 'Made in Egypt',
    help: 'Questions? Just reply — a real person reads every message.',
    finder: 'Find your routine', shop: 'Shop now', sets_: 'See all sets', checkout: 'Complete your order',
    reassure: [['Free delivery in Cairo & Giza', 'on orders of EGP 1,200 or more'], ['Cash on delivery', 'pay when your order arrives']],
    morning: 'Morning', evening: 'Evening', yours: 'yours', own: 'your own',
    qty: 'Qty 1',
  },
  ar: {
    name: { c: 'غسول ديلي ريست', s: 'سيروم كلاريتي', m: 'كريم ديلي باريير المرطّب', d: 'واقي الشمس ديلي ديفنس ⁦SPF 50+⁩' },
    price: { c: '399 ج.م', s: '499 ج.م', m: '449 ج.م', d: '499 ج.م', full: '1,699 ج.م', trio: '1,349 ج.م', night: '1,299 ج.م', cpduo: '949 ج.م', core: '849 ج.م', spf2: '899 ج.م', srm2: '899 ج.م' },
    save: (n) => `وفّري ${n} ج.م`,
    sets: { full: 'الروتين الكامل', trio: 'ثلاثي الصفاء والحماية', night: 'روتين الليل', cpduo: 'ثنائي الصفاء والحماية', core: 'الثنائي الأساسي', spf2: 'عبوتين واقي شمس', srm2: 'عبوتين سيروم' },
    step: L.ar.product.step_name, line: (k) => L.ar.copy.products[H[k]].headline, how: (k) => iso(L.ar.copy.products[H[k]].how),
    badges: (k) => PACK[H[k]].badges.map((b) => b.ar), hero: (k) => PACK[H[k]].hero_ingredients.ar,
    setLine: (h) => L.ar.bundles.desc[h],
    tagline: 'بشرة منتعشة. دايمًا.', made: 'صناعة مصرية',
    help: 'عندك سؤال؟ ردّي على الإيميل ده، وفي حد مننا بيقرا كل رسالة.',
    finder: 'اكتشفي روتينك', shop: 'تسوّقي دلوقتي', sets_: 'شوفي كل المجموعات', checkout: 'كمّلي طلبك',
    reassure: [['توصيل مجاني للقاهرة والجيزة', 'للطلبات من 1,200 ج.م'], ['الدفع عند الاستلام', 'ادفعي لما طلبك يوصلك']],
    morning: 'الصبح', evening: 'بالليل', yours: 'بتاعك', own: 'اللي بتستخدميه',
    qty: 'الكمية: 1',
  },
};

const foot = (c) => [{ type: 'footer', help: c.help, tagline: c.tagline, made: c.made }];
const tx = (lang, en, ar) => (lang === 'en' ? en : ar);
const stepRows = (c, keys, line = 'how', thumbs) => keys.map((k) => ({ step: STEPN[k], label: c.step['s' + STEPN[k]], name: c.name[k], line: c[line](k), thumb: thumbs ? E(`${SLOT[k]}-studio`) : undefined }));

// product spotlight (B family): one per product, each with its own content (owner: B1 is the benchmark)
const SPOT = {
  s: (lang, c) => ({ stats: [['5%', tx(lang, 'Niacinamide', 'نياسيناميد')], ['3%', tx(lang, 'Tranexamic Acid', 'ترانيكساميك أسيد')]],
    feel: tx(lang, 'A lightweight serum, with Hyaluronic Acid for hydration without the heavy feel.', 'سيروم خفيف، فيه هيالورونيك أسيد للترطيب من غير إحساس تقيل.') }),
  c: (lang, c) => ({ chips: c.badges('c'), feel: tx(lang, 'A gel cleanser with Zinc PCA, Panthenol and Centella that removes excess oil without that tight, stripped feeling.', 'غسول جل فيه زنك PCA وبانثينول وسنتيلا، بيشيل الدهون الزايدة من غير إحساس الشدّ.') }),
  m: (lang, c) => ({ chips: c.badges('m'), feel: tx(lang, 'A lightweight cream with Ceramides, Niacinamide and Zinc PCA: hydration without the extra weight.', 'كريم خفيف فيه سيراميدات ونياسيناميد وزنك PCA: ترطيب من غير إحساس تقيل.') }),
  d: (lang, c) => ({ stats: [['SPF 50+', tx(lang, 'Broad-spectrum', 'حماية واسعة الطيف')], ['UVA + UVB', tx(lang, 'Filters', 'فلاتر')]], chips: c.badges('d'),
    feel: tx(lang, 'Lightweight and fast-absorbing, with an invisible finish. The last step every morning.', 'خفيف وبيتشرب بسرعة، ومش بيبان على بشرتك. آخر خطوة كل صبح.') }),
};
const spotlight = (k, id) => ({
  id, name: `Browse recovery · product spotlight (${({ c: 'cleanser', s: 'serum', m: 'moisturizer', d: 'sunscreen' })[k]})`, family: 'B product',
  when: '4 hours after viewing this product (subscribers). Stops if she adds it, starts checkout or orders; never while bag or checkout recovery runs.',
  copy: {
    en: { subject: `Still deciding on ${COPY.en.name[k]}?`, preview: { s: '5% Niacinamide + 3% Tranexamic Acid, in a lightweight serum.', c: 'Clean skin. Not that tight, stripped feeling.', m: 'Your skin needs moisture. Not the extra weight.', d: 'Sun protection without the sunscreen feeling.' }[k] },
    ar: { subject: `عايزة تعرفي أكتر عن ${COPY.ar.name[k]}؟`, preview: { s: iso('5% نياسيناميد + 3% ترانيكساميك أسيد، في سيروم خفيف.'), c: 'بشرة نضيفة ومنتعشة، من غير إحساس الشد.', m: 'بشرتك محتاجة ترطيب، مش إحساس تقيل.', d: 'حماية من الشمس من غير الإحساس التقيل.' }[k] },
  },
  modules: (lang, c) => {
    const x = SPOT[k](lang, c);
    return [
      { type: 'spotlight', step: STEPN[k], src: E(`${SLOT[k]}-studio`), alt: c.name[k], eyebrow: `0${STEPN[k]} · ${c.step['s' + STEPN[k]]}`,
        title: tx(lang, `Still deciding on ${c.name[k]}?`, `عايزة تعرفي أكتر عن ${c.name[k]}؟`), lead: c.line(k), stats: x.stats, chips: x.chips,
        button: tx(lang, `See ${c.name[k].replace(' SPF 50+', '')}`, 'شوفي التفاصيل'), href: U(lang, `/products/${H[k]}`) },
      { type: 'photo', src: E(`${SLOT[k]}-applied`), inset: true, pad: 28, alt: tx(lang, `${c.name[k]} being applied`, `${c.name[k]} وهو بيتحط`) },
      { type: 'faq', items: [[tx(lang, 'How it feels', 'إحساسه على البشرة'), x.feel], [tx(lang, 'How to use it', 'طريقة الاستخدام'), c.how(k)]] },
      { type: 'text', p: tx(lang, 'Not sure where it fits in your routine? Answer three quick questions to find your starting point.', 'مش عارفة مكانه في روتينك؟ جاوبي على ⁦3⁩ أسئلة سريعة واكتشفي أنسب نقطة بداية ليكي.'), muted: true, size: 15, link: c.finder, linkHref: U(lang, '/pages/routines') },
      ...foot(c),
    ];
  },
});

// getting started (C family): personalised by what she bought; 'mine' = steps she bought
const getStarted = (id, mine, label) => ({
  id, name: `Getting started · ${label}`, family: 'C routine',
  when: 'Day of verified delivery, or the next morning. Never on fulfilment alone. One version per product or set.',
  copy: {
    en: { subject: mine.length === 4 ? 'How to start with your Full Ritual' : `How to start with your ${COPY.en.name[mine[0]]}`, preview: 'Morning and evening, in the right order.' },
    ar: { subject: mine.length === 4 ? 'إزاي تبدئي الروتين الكامل' : `إزاي تبدئي ${COPY.ar.name[mine[0]]}`, preview: 'الصبح وبالليل، بالترتيب الصح.' },
  },
  modules: (lang, c) => {
    const st = (k) => [STEPN[k], mine.includes(k) ? c.name[k].replace(' SPF 50+', '').replace(' ⁦SPF 50+⁩', '') : c.step['s' + STEPN[k]], mine.includes(k) ? '' : 'other'];
    const legend = mine.length < 4 ? tx(lang, ` Your ${mine.map((k) => c.name[k]).join(' and ')} is in bold; the grey steps are the ones you already use.`, ` ${mine.map((k) => c.name[k]).join(' و')} مكتوب بالأسود، والخطوات الرمادي هي اللي بتستخدميها من روتينك.`) : '';
    return [
      { type: 'head', pad: 28, eyebrow: tx(lang, 'Your order has arrived', 'طلبك وصل'), rule: '#7DB993', size: 40, title: tx(lang, 'Let’s start your routine.', 'خلّينا نبدأ روتينك.'),
        lead: tx(lang, 'Keep this email to come back to how to use your products, morning and evening.', 'احتفظي بالإيميل ده عشان ترجعي لطريقة استخدام منتجاتك، الصبح وبالليل.') },
      { type: 'ampm2', cols: [
        { src: E('routine-morning'), alt: tx(lang, 'The morning routine', 'روتين الصبح'), label: c.morning, steps: ['c', 's', 'm', 'd'].map(st) },
        { src: E('routine-evening'), alt: tx(lang, 'The evening routine', 'روتين الليل'), label: c.evening, steps: ['c', 's', 'm'].map(st) },
      ], note: tx(lang, 'Sunscreen goes on last every morning. Reapply every 2 hours.', 'واقي الشمس آخر خطوة كل صبح. وجدّديه كل ساعتين.') + legend },
      { type: 'steps', pad: 24, h: mine.length === 1 ? tx(lang, 'How to use it', 'طريقة الاستخدام') : tx(lang, 'How to use each one', 'طريقة استخدام كل منتج'), rows: stepRows(c, mine, 'how', true) },
      { type: 'text', p: tx(lang, 'New to a product? Introduce one at a time, and patch test first if your skin is sensitive.', 'أول مرة تستخدمي المنتج؟ ابدئي بمنتج واحد كل مرة، وجرّبيه الأول لو بشرتك حساسة.'), muted: true, size: 14 },
      ...foot(c),
    ];
  },
});

export const EMAILS = [
  // ═════════ A · EDITORIAL ═════════
  {
    id: 'W1', name: 'Welcome · brand introduction', family: 'A editorial', when: 'Welcome flow · immediately after sign-up. Stops if she orders.',
    copy: { en: { subject: 'Welcome to Between Two Suns', preview: 'Your EGP 75 welcome offer is inside, plus where to start.' }, ar: { subject: 'أهلًا بيكي في Between Two Suns', preview: 'جوّه هدية ترحيب بخصم 75 ج.م، ومنين تبدئي.' } },
    modules: (lang, c) => [
      { type: 'photo', src: E('welcome-ritual'), alt: tx(lang, 'The Full Ritual: all four steps on a sunlit terrace', 'الروتين الكامل: الخطوات الأربعة على تراس فيه شمس') },
      { type: 'head', pad: 28, eyebrow: L[lang].sections.hero.eyebrow, rule: '#89C3C8', title: tx(lang, 'Welcome to Between Two Suns.', 'أهلًا بيكي في Between Two Suns.'),
        lead: tx(lang, 'Made in Egypt for the days that don’t slow down. Four skincare essentials to cleanse, treat, moisturize and protect — from the first sun to the second.', 'معمولة في مصر لأيامك المليانة حركة. أربع خطوات أساسية لتنظيف بشرتك، والعناية بيها، وترطيبها وحمايتها — من أول شمس لحد تاني شمس.') },
      { type: 'offer', label: tx(lang, 'Your welcome offer', 'هدية الترحيب'), code: 'WELCOME75', terms: tx(lang, 'EGP 75 off your first order of EGP 800 or more. The button below applies it for you.', 'خصم 75 ج.م على أول طلب ليكي من 800 ج.م أو أكتر. الزرار اللي تحت بيضيف الخصم تلقائيًا.'), button: c.shop, href: U(lang, `/discount/WELCOME75?redirect=${lang === 'ar' ? '/ar' : ''}/collections/all`) },
      { type: 'quote', color: '#7DB993', eyebrow: tx(lang, 'What we believe', 'اللي مؤمنين بيه'), title: tx(lang, 'A routine, not a cabinet.', 'روتين بسيط، مش رف مليان منتجات.'), text: L[lang].about2.v2_routine_text },
      { type: 'text', pad: 28, h: tx(lang, 'Not sure where to start?', 'مش عارفة تبدئي منين؟'), p: tx(lang, 'Three quick questions, and we’ll show you a good starting point.', 'تلات أسئلة سريعة، وهنوريكي أنسب نقطة بداية ليكي.'), button: c.finder, href: U(lang, '/pages/routines'), ghost: true },
      { type: 'reassure', rows: c.reassure },
      ...foot(c),
    ],
  },
  {
    id: 'W2', name: 'Welcome · brand story (climate)', family: 'A editorial', when: 'Welcome flow · day 2. Stops if she orders.',
    copy: { en: { subject: 'Your skin goes through a lot in one day', preview: 'Why we made a routine that keeps up with yours.' }, ar: { subject: 'بشرتك بتعدّي على كتير في يوم واحد', preview: 'ليه عملنا روتين يواكب يومك.' } },
    modules: (lang, c) => [
      { type: 'photo', src: E('story-hero'), alt: tx(lang, 'Woman on a balcony on a humid evening', 'ست في البلكونة في ليلة رطبة') },
      { type: 'head', pad: 28, eyebrow: tx(lang, 'Why Between Two Suns', 'ليه Between Two Suns؟'), rule: '#FFA37B', title: tx(lang, 'From the first sun to the second.', 'من أول شمس لحد تاني شمس.'),
        lead: tx(lang, 'Your day doesn’t happen in one place, one temperature or one kind of weather. Taking care of your skin shouldn’t mean planning your whole day around it.', 'يومك مش كله في مكان واحد، ولا في نفس الجو. والعناية ببشرتك مش المفروض تخلّيكي تغيّري يومك عشانها.') },
      { type: 'quote', color: '#89C3C8', title: tx(lang, L.en.sections.climate_switch.lines.humidity, 'الرطوبة تقيلة كفاية. روتينك مش لازم يكون تقيل زيها.'), text: L[lang].sections.climate_switch.lines.heat },
      { type: 'grid', pad: 24, items: [
        { src: E('story-sun'), name: L[lang].sections.climate_switch.lines.sun },
        { src: E('story-ac'), name: L[lang].sections.climate_switch.lines.ac },
      ].map((x) => ({ ...x, price: '' })) },
      { type: 'steps', pad: 28, h: tx(lang, 'Light textures. Four steps.', 'قوام خفيف. أربع خطوات.'), rows: stepRows(c, ['c', 's', 'm', 'd'], 'line', true) },
      { type: 'text', p: tx(lang, 'Use all four, or start with the step your skin needs most.', 'استخدمي الأربعة، أو ابدئي بالخطوة اللي بشرتك محتاجاها أكتر.'), muted: true, size: 15, button: tx(lang, 'Read our story', 'اعرفي حكايتنا'), href: U(lang, '/pages/about') },
      ...foot(c),
    ],
  },
  {
    id: 'W4', name: 'Welcome · good questions, straight answers', family: 'A editorial', when: 'Welcome flow · day 9. Only if still no order.',
    copy: { en: { subject: 'Good questions, straight answers', preview: 'Skin type, delivery, paying on arrival and more.' }, ar: { subject: 'أسئلة مهمة، وإجابات واضحة', preview: 'نوع البشرة، والتوصيل، والدفع عند الاستلام، وأكتر.' } },
    modules: (lang, c) => [
      { type: 'head', pad: 28, eyebrow: tx(lang, 'Before you choose', 'قبل ما تختاري'), rule: '#D7A6DA', title: tx(lang, 'Good questions. Straight answers.', 'أسئلة مهمة. وإجابات واضحة.'), size: 40 },
      { type: 'faq', items: ['skin_type', 'all_four', 'delivery_time', 'cod', 'made'].map((k) => [faq(lang, k).q, fill(faq(lang, k).a)]) },
      { type: 'offer', label: tx(lang, 'Your welcome offer', 'هدية الترحيب'), code: 'WELCOME75', terms: tx(lang, 'EGP 75 off your first order of EGP 800 or more.', 'خصم 75 ج.م على أول طلب ليكي من 800 ج.م أو أكتر.'), button: c.shop, href: U(lang, `/discount/WELCOME75?redirect=${lang === 'ar' ? '/ar' : ''}/collections/all`) },
      ...foot(c),
    ],
  },
  {
    id: 'P2', name: 'Check-in', family: 'A editorial', when: '10 days after verified delivery.',
    copy: { en: { subject: 'How’s your skin feeling?', preview: 'A quick check-in, and help if you need it.' }, ar: { subject: 'بشرتك عاملة إيه؟', preview: 'سؤال سريع، ومساعدة لو محتاجاها.' } },
    modules: (lang, c) => [
      { type: 'photo', src: E('checkin-hero'), inset: true, pad: 8, alt: '' },
      { type: 'head', pad: 24, title: tx(lang, 'Ten days in.', 'عدّى عشر أيام.'), size: 40, lead: tx(lang, 'How is your routine going? If anything is unclear — the order, the amount, how it feels — reply to this email. We read every message, and we answer.', 'روتينك ماشي إزاي؟ لو في أي حاجة مش واضحة — الترتيب، أو الكمية، أو إحساسها على بشرتك — ردّي على الإيميل ده. بنقرا كل رسالة وبنرد.') },
      { type: 'quote', color: '#FFA37B', eyebrow: tx(lang, 'One habit worth keeping', 'عادة تستاهل تفضل معاكي'), title: tx(lang, 'Sunscreen, last, every morning.', 'واقي الشمس، آخر خطوة، كل صبح.'), text: tx(lang, 'Reapply every 2 hours.', 'وجدّديه كل ساعتين.') },
      ...foot(c),
    ],
  },
  {
    id: 'RV', name: 'Review request · style guide for Judge.me', family: 'A editorial', when: 'Sent by Judge.me (owner, 3 Dec), after verified delivery; one email per order. Copy, colours and layout to enter in Judge.me’s review-request settings.',
    copy: { en: { subject: 'How is Clarity Serum working for you?', preview: 'Your honest feedback helps others choose.' }, ar: { subject: 'كانت تجربتك إيه مع سيروم كلاريتي؟', preview: 'رأيك الصريح بيساعد غيرك تختار.' } },
    modules: (lang, c) => [
      { type: 'product', pad: 24, step: 2, src: E('serum-studio'), tag: c.step.s2, name: c.name.s },
      { type: 'head', pad: 24, title: tx(lang, 'We’d love your honest feedback.', 'يهمنا نعرف رأيك.'), size: 38,
        lead: tx(lang, 'How has Clarity Serum been working for you? Your experience can help others decide whether it’s right for their routine. Whatever your experience, we’d love to hear it.', 'كانت تجربتك إيه مع سيروم كلاريتي؟ رأيك ممكن يساعد غيرك يختار المنتج المناسب لروتينه. سواء تجربتك كانت إيجابية أو لأ، يهمنا نسمع منك.') },
      { type: 'rating', href: '#', note: tx(lang, 'Tap a star to start. Every rating opens the same review form.', 'اضغطي على نجمة عشان تبدئي. كل التقييمات بتفتح نفس صفحة الرأي.') },
      { type: 'text', center: true, p: '', button: tx(lang, 'Write a review', 'اكتبي رأيك') },
      ...foot(c),
    ],
  },
  {
    id: 'WB1', name: 'Win-back · first-time customer', family: 'A editorial', when: 'No second order: her product window + 30 days (about day 60 after a sunscreen, day 90 after a cleanser). No discount at launch.',
    copy: { en: { subject: 'How did your routine go?', preview: 'We’d love to know, and we’re here if you need anything.' }, ar: { subject: 'روتينك كان عامل إيه؟', preview: 'حابين نعرف، وموجودين لو محتاجة أي حاجة.' } },
    modules: (lang, c) => [
      { type: 'photo', src: E('winback-hero'), inset: true, pad: 8, alt: '' },
      { type: 'head', pad: 24, size: 38, title: tx(lang, 'We’d love to know how it went.', 'حابين نعرف التجربة كانت إزاي.'), lead: tx(lang, 'If your routine worked for you, your products are below whenever you need them. If something didn’t, reply and tell us. We read every message.', 'لو الروتين عجبك، منتجاتك موجودة تحت وقت ما تحتاجيها. ولو في حاجة ماعجبتكيش، ردّي وقوليلنا. بنقرا كل رسالة.') },
      { type: 'rows', items: [{ src: E('serum-studio'), tag: c.step.s2, name: c.name.s, price: c.price.s, cta: tx(lang, 'Reorder', 'اطلبيه تاني'), href: U(lang, '/products/clarity-serum') }] },
      ...foot(c),
    ],
  },
  {
    id: 'S1', name: 'Staying in touch (list care)', family: 'A editorial', when: 'Subscribers with no clicks, orders or visits in 180 days. Those who don’t click move out of routine marketing; their consent record is not changed.',
    copy: { en: { subject: 'Would you like to keep hearing from us?', preview: 'One tap keeps our emails coming.' }, ar: { subject: 'تحبي تفضلي على تواصل معانا؟', preview: 'ضغطة واحدة وإيميلاتنا تفضل توصلك.' } },
    modules: (lang, c) => [
      { type: 'photo', src: E('listcare-hero'), alt: '' },
      { type: 'head', pad: 28, title: tx(lang, 'Would you like to keep hearing from us?', 'تحبي تفضلي على تواصل معانا؟'), size: 38,
        lead: tx(lang, 'We’d rather send our emails to people who enjoy them. If you’d like to stay, tap below. If not, there’s nothing to do: we’ll send fewer emails from now on, and you can unsubscribe at any time.', 'إحنا بنفضّل نبعت إيميلاتنا للي بتستمتع بيها. لو حابة تفضلي معانا، اضغطي تحت. ولو لأ، مش محتاجة تعملي حاجة: هنقلّل الإيميلات من دلوقتي، وتقدري تلغي الاشتراك في أي وقت.'), button: tx(lang, 'Yes, keep me in touch', 'أيوه، خلّيني على تواصل') },
      ...foot(c),
    ],
  },
  // ═════════ D · COMMERCE ═════════
  {
    id: 'W3', name: 'Welcome · find your starting point (sets)', family: 'D commerce', when: 'Welcome flow · day 5. Stops if she orders. Featured set = The Clear & Protect Trio (morning essentials: cleanse, treat, protect; covers the most common needs — oil, tone, sun — and still qualifies for free delivery after WELCOME75). With a routine-finder result, her matching set is featured instead (variants).',
    copy: { en: { subject: 'Where to start, based on your skin', preview: 'Ready routines, each for less than buying separately.' }, ar: { subject: 'تبدئي منين؟ حسب بشرتك', preview: 'روتينات جاهزة، كل واحد بسعر أقل من الشراء لوحده.' } },
    modules: (lang, c) => [
      { type: 'head', pad: 28, eyebrow: tx(lang, 'Find your starting point', 'نقطة البداية'), rule: '#7DB993', title: tx(lang, 'Start with what your skin needs.', 'ابدئي باللي بشرتك محتاجاه.'), size: 40,
        lead: tx(lang, 'Each set gives you ready steps for your routine, for less than buying the same products separately.', 'كل مجموعة فيها خطوات جاهزة لروتينك، بسعر أقل من شراء نفس المنتجات بشكل منفصل.') },
      { type: 'feature', src: E('set-clear-protect-trio'), tag: tx(lang, 'Most of what your mornings need', 'أساسيات الصبح'), name: c.sets.trio, line: c.setLine('the-clear-protect-trio'), price: c.price.trio, save: c.save(48), button: tx(lang, 'Shop the Trio', 'تسوّقي الثلاثي'), href: U(lang, '/products/the-clear-protect-trio') },
      { type: 'rows', pad: 24, items: [
        { src: E('set-core-duo'), tag: tx(lang, 'Excess oil & shine', 'للدهون واللمعان'), name: c.sets.core, price: c.price.core, save: c.save(49), cta: c.shop, href: U(lang, '/products/the-core-duo') },
        { src: E('set-clear-protect-duo'), tag: tx(lang, 'Dark spots & sun protection', 'للتصبغات والحماية من الشمس'), name: c.sets.cpduo, price: c.price.cpduo, save: c.save(49), cta: c.shop, href: U(lang, '/products/clear-protect-duo') },
        { src: E('set-full-ritual'), tag: tx(lang, 'The whole routine', 'للروتين كله'), name: c.sets.full, price: c.price.full, save: c.save(147), cta: c.shop, href: U(lang, '/products/the-full-ritual') },
      ] },
      { type: 'text', pad: 20, p: tx(lang, 'Free delivery in Cairo & Giza on orders of EGP 1,200 or more, after discounts.', 'التوصيل مجاني للقاهرة والجيزة للطلبات من 1,200 ج.م أو أكتر بعد الخصم.'), muted: true, size: 14, link: c.sets_, linkHref: U(lang, '/pages/sets') },
      ...foot(c),
    ],
    variants: [
      ['Finder: oil & shine', 'Featured: The Core Duo; rows: Trio, Night Ritual, Full Ritual', 'المميز: الثنائي الأساسي؛ وتحته الثلاثي وروتين الليل والروتين الكامل'],
      ['Finder: dark spots / tone', 'Featured: Clear & Protect Duo; rows: Trio, Core Duo, Full Ritual', 'المميز: ثنائي الصفاء والحماية؛ وتحته الثلاثي والثنائي الأساسي والروتين الكامل'],
      ['Finder: full routine', 'Featured: The Full Ritual; rows: Trio, Night Ritual, Core Duo', 'المميز: الروتين الكامل؛ وتحته الثلاثي وروتين الليل والثنائي الأساسي'],
      ['No result', 'As designed', 'زي التصميم'],
    ],
  },
  {
    id: 'C1', name: 'Bag recovery', family: 'D commerce', when: '2 hours after adding to the bag (subscribers). Stops when checkout starts or she orders. Products come from Shopify’s dynamic bag section.',
    copy: { en: { subject: 'Your bag, whenever you’re ready', preview: 'Free delivery in Cairo & Giza from EGP 1,200. Pay on arrival if you prefer.' }, ar: { subject: 'سلّتك، وقت ما تكوني جاهزة', preview: 'توصيل مجاني للقاهرة والجيزة من 1,200 ج.م، والدفع عند الاستلام لو تحبي.' } },
    modules: (lang, c) => [
      { type: 'head', pad: 28, title: tx(lang, 'Ready when you are.', 'وقت ما تكوني جاهزة.'), lead: tx(lang, 'Here’s what you picked.', 'دي المنتجات اللي اخترتيها.'), size: 38 },
      { type: 'lines', items: [{ src: E('sunscreen-studio'), name: c.name.d, qty: c.qty, price: c.price.d }, { src: E('serum-studio'), name: c.name.s, qty: c.qty, price: c.price.s }] },
      { type: 'text', p: '', button: tx(lang, 'Go to my bag', 'روحي للسلة'), href: U(lang, '/cart') },
      { type: 'reassure', rows: c.reassure },
      ...foot(c),
    ],
  },
  {
    id: 'K1', name: 'Checkout recovery 1', family: 'D commerce', when: '1 hour after an unfinished checkout. Stops when she orders. Products and the checkout link come from Shopify’s dynamic checkout section.',
    copy: { en: { subject: 'Your order is ready when you are', preview: 'Pick up where you left off, whenever you like.' }, ar: { subject: 'كمّلي طلبك وقت ما تحبي', preview: 'ترجعي تكمّلي طلبك وقت ما تكوني جاهزة.' } },
    modules: (lang, c) => [
      { type: 'head', pad: 28, eyebrow: tx(lang, 'Your checkout', 'إتمام الطلب'), title: tx(lang, 'Pick up where you left off.', 'كمّلي طلبك وقت ما تحبي.'), size: 38,
        lead: tx(lang, 'Still thinking it over? You can return to your checkout whenever you’re ready. If you need a hand, just reply to this email.', 'لسه بتفكّري؟ تقدري ترجعي تكمّلي طلبك وقت ما تكوني جاهزة. ولو محتاجة مساعدة، ردّي على الإيميل ده.'), button: c.checkout },
      { type: 'lines', items: [{ src: E('set-full-ritual'), name: c.sets.full, qty: c.qty, price: c.price.full }] },
      { type: 'reassure', rows: c.reassure },
      ...foot(c),
    ],
  },
  {
    id: 'K2', name: 'Checkout recovery 2 · pay on arrival', family: 'D commerce', when: '24 hours after an unfinished checkout. Stops when she orders.',
    copy: { en: { subject: 'Pay when your order arrives', preview: 'Cash on delivery, with no extra charge.' }, ar: { subject: 'ادفعي لما طلبك يوصلك', preview: 'الدفع عند الاستلام، من غير رسوم إضافية.' } },
    modules: (lang, c) => [
      { type: 'head', pad: 28, title: tx(lang, 'No card needed.', 'مش محتاجة كارت.'), size: 38, lead: tx(lang, 'Choose cash on delivery at checkout and pay when your order reaches you, with no extra charge.', 'اختاري الدفع عند الاستلام وقت إتمام الطلب، وادفعي لما الطلب يوصلك، من غير أي رسوم إضافية.'), button: c.checkout },
      { type: 'lines', items: [{ src: E('set-full-ritual'), name: c.sets.full, qty: c.qty, price: c.price.full }] },
      { type: 'faq', items: ['delivery_cost', 'delivery_time'].map((k) => [faq(lang, k).q, fill(faq(lang, k).a)]) },
      ...foot(c),
    ],
  },
  {
    id: 'K3', name: 'Checkout recovery 3 · last answers', family: 'D commerce', when: '72 hours after an unfinished checkout. Last reminder for that checkout.',
    copy: { en: { subject: 'A few answers before you decide', preview: 'Returns, ingredients and who to ask.' }, ar: { subject: 'شوية إجابات قبل ما تقرّري', preview: 'الاسترجاع، والمكوّنات، وتسألي مين.' } },
    modules: (lang, c) => [
      { type: 'head', pad: 28, title: tx(lang, 'Questions before you order?', 'عندك أسئلة قبل ما تطلبي؟'), size: 38 },
      { type: 'faq', items: [[faq(lang, 'returns').q, tx(lang, 'You can return unopened products within 14 days of delivery, and we replace or refund damaged, defective or incorrect products at no additional shipping cost to you.', 'تقدري ترجّعي المنتجات اللي متفتحتش خلال 14 يوم من الاستلام، والمنتجات التالفة أو المعيبة أو الغلط بنستبدلها أو نرجّعلك فلوسها من غير أي تكلفة شحن زيادة.')], [faq(lang, 'inci').q, fill(faq(lang, 'inci').a)], [faq(lang, 'sensitive').q, faq(lang, 'sensitive').a]] },
      { type: 'text', p: tx(lang, 'This is our last reminder about this checkout.', 'ده آخر تذكير مننا بالطلب ده.'), muted: true, size: 15, button: c.checkout },
      ...foot(c),
    ],
  },
  {
    id: 'R1', name: 'Restock reminder · by product', family: 'D commerce', when: 'From verified delivery × units (sunscreen 28, serum 35, cream 35, cleanser 60 days per unit; internal, never shown). Stops if she reorders that product.',
    copy: { en: { subject: 'Running low on sunscreen?', preview: 'Reorder your Daily Defense SPF 50+, or keep a spare.' }, ar: { subject: 'واقي الشمس قرّب يخلص؟', preview: 'اطلبي ديلي ديفنس ⁦SPF 50+⁩ تاني، أو خلّي عندك واحد احتياطي.' } },
    modules: (lang, c) => [
      { type: 'head', pad: 28, eyebrow: tx(lang, 'Your routine', 'روتينك'), rule: '#FFA37B', title: tx(lang, 'Running low on sunscreen?', 'واقي الشمس قرّب يخلص؟'), size: 40,
        lead: tx(lang, 'If your Daily Defense Sunscreen SPF 50+ is getting low, now might be a good time to restock.', 'لو واقي الشمس بتاعك قرّب يخلص، ممكن يكون ده الوقت المناسب إنك تطلبيه تاني.'), button: tx(lang, 'Reorder sunscreen', 'اطلبي واقي الشمس تاني'), href: U(lang, '/products/daily-defense-sunscreen-spf-50') },
      { type: 'rows', pad: 24, items: [
        { src: E('sunscreen-studio'), tag: tx(lang, 'Your usual', 'منتجك المعتاد'), name: c.name.d, line: tx(lang, '50 g', '50 جم'), price: c.price.d, cta: tx(lang, 'Reorder', 'اطلبيه تاني'), href: U(lang, '/products/daily-defense-sunscreen-spf-50') },
        { src: E('set-spf-stock-up'), tag: tx(lang, 'Keep a spare', 'خلّي عندك واحد احتياطي'), name: c.sets.spf2, line: tx(lang, 'Two packs, 50 g each.', 'عبوتين، كل واحدة 50 جم.'), price: c.price.spf2, save: c.save(99), cta: tx(lang, 'Shop the SPF Stock-Up', 'تسوّقي عبوتين واقي شمس'), href: U(lang, '/products/spf-stock-up') },
      ] },
      { type: 'reassure', rows: c.reassure },
      ...foot(c),
    ],
    variants: [
      ['Serum', 'Clarity Serum + Serum Stock-Up (save EGP 99)', 'سيروم كلاريتي + عبوتين سيروم (وفّري 99 ج.م)'],
      ['Cream', 'Daily Barrier Moisturizing Cream only (no Stock-Up exists)', 'كريم ديلي باريير بس (مفيش عبوتين)'],
      ['Cleanser', 'Daily Reset Cleanser only', 'غسول ديلي ريست بس'],
      ['From a set', 'Only the product that is due, never the whole set again', 'المنتج اللي قرّب يخلص بس، مش المجموعة كلها'],
    ],
  },
  {
    id: 'R2', name: 'Restock reminder 2', family: 'D commerce', when: '7 days after R1, only if she hasn’t reordered that product.',
    copy: { en: { subject: 'Your sunscreen, when you need it', preview: 'A gentle reminder. Free delivery in Cairo & Giza from EGP 1,200.' }, ar: { subject: 'واقي الشمس، وقت ما تحتاجيه', preview: 'تذكير بسيط. وتوصيل مجاني للقاهرة والجيزة من 1,200 ج.م.' } },
    modules: (lang, c) => [
      { type: 'head', pad: 28, title: tx(lang, 'A gentle reminder.', 'تذكير بسيط.'), size: 38, lead: tx(lang, 'In case your Daily Defense Sunscreen SPF 50+ is nearly finished, it’s here whenever you’re ready.', 'لو واقي الشمس بتاعك قرّب يخلص، موجود وقت ما تكوني جاهزة.') },
      { type: 'rows', items: [{ src: E('sunscreen-studio'), tag: c.step.s4, name: c.name.d, price: c.price.d, cta: tx(lang, 'Reorder', 'اطلبيه تاني'), href: U(lang, '/products/daily-defense-sunscreen-spf-50') }] },
      { type: 'reassure', rows: c.reassure },
      ...foot(c),
    ],
  },
  {
    id: 'WB2', name: 'Win-back · repeat customer', family: 'D commerce', when: 'Repeat customer past her usual reorder gap + 30 days. No discount at launch.',
    copy: { en: { subject: 'Your usual, whenever you need it', preview: 'Everything you reorder, in one place.' }, ar: { subject: 'منتجاتك المعتادة، وقت ما تحتاجيها', preview: 'كل اللي بتطلبيه، في مكان واحد.' } },
    modules: (lang, c) => [
      { type: 'head', pad: 28, title: tx(lang, 'Your usual, ready when you are.', 'منتجاتك المعتادة، جاهزة وقت ما تحبي.'), size: 38 },
      { type: 'rows', items: [
        { src: E('sunscreen-studio'), tag: c.step.s4, name: c.name.d, price: c.price.d, cta: tx(lang, 'Reorder', 'اطلبيه تاني'), href: U(lang, '/products/daily-defense-sunscreen-spf-50') },
        { src: E('serum-studio'), tag: c.step.s2, name: c.name.s, price: c.price.s, cta: tx(lang, 'Reorder', 'اطلبيه تاني'), href: U(lang, '/products/clarity-serum') },
      ] },
      { type: 'reassure', rows: c.reassure },
      ...foot(c),
    ],
  },
  // ═════════ B · PRODUCT SPOTLIGHT (one per product) ═════════
  spotlight('s', 'B1'), spotlight('c', 'B1c'), spotlight('m', 'B1m'), spotlight('d', 'B1d'),
  {
    id: 'X1', name: 'A step to complement your routine', family: 'B product', when: '14 days after verified delivery, if her orders don’t include a step. One recommendation by what she bought (variants).',
    copy: { en: { subject: 'A step to complement your routine', preview: 'Made to work with what you already use.' }, ar: { subject: 'خطوة تكمّل روتينك', preview: 'معمولة تشتغل مع اللي بتستخدميه.' } },
    modules: (lang, c) => [
      { type: 'spotlight', step: 4, src: E('complement-sunscreen'), alt: tx(lang, 'Sunscreen on the face in the sun', 'واقي شمس على الوش في الشمس'), eyebrow: tx(lang, 'For your routine', 'لروتينك'), title: tx(lang, 'A step to complement your routine.', 'خطوة تكمّل روتينك.'),
        lead: tx(lang, 'Already have a sunscreen you love? Keep it. If you’re looking for one that feels light and leaves no white cast, this is ours.', 'عندك واقي شمس بتحبيه؟ خليكي عليه. ولو بتدوّري على واحد خفيف ومش بيسيب أثر أبيض، ده بتاعنا.'), chips: c.badges('d'), button: tx(lang, 'See Daily Defense', 'شوفي التفاصيل'), href: U(lang, '/products/daily-defense-sunscreen-spf-50') },
      ...foot(c),
    ],
    variants: [
      ['Serum or cleanser, no sunscreen', 'Daily Defense SPF 50+ (as designed)', 'ديلي ديفنس ⁦SPF 50+⁩ (زي التصميم)'],
      ['Serum, no moisturizer', 'Cream: “Already have a moisturizer you like? Keep it. If you want hydration without the heavy feel, this is ours.”', 'الكريم: «عندك مرطّب بتحبيه؟ خليكي عليه. ولو عايزة ترطيب من غير إحساس تقيل، ده بتاعنا.»'],
      ['Sunscreen only', 'Serum: “If excess oil or dark spots are on your mind, this is the step we made for them.”', 'السيروم: «لو الدهون الزايدة أو التصبغات شاغلينك، دي الخطوة اللي عملناها ليهم.»'],
      ['Owns all four', 'Not sent', 'مش بيتبعت'],
    ],
  },
  // ═════════ C · ROUTINE GUIDE (by purchase) ═════════
  getStarted('P1', ['c', 's', 'm', 'd'], 'Full Ritual'),
  getStarted('P1s', ['s'], 'Clarity Serum only'),
];
