// Lifecycle email copy (EN + feminine Egyptian Arabic) and composition, v2 (DECISIONS 436). Rendered by build.mjs.
// Approved site lines come from the theme locales (L.en / L.ar) so emails and website stay identical.
// Rules (content/retention/lifecycle-plan.md §2): no fake urgency, WELCOME75 has no end date, no duration claims,
// no review incentives, no "you need all four", recovery emails carry no discount, one main action per email.
// Photos: E('<slot>') = Shopify File bts-email-<slot>.jpg (approved photos cut to fixed shapes; replace in Files).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const L = { en: JSON.parse(fs.readFileSync(path.join(ROOT, 'theme/locales/en.default.json'))), ar: JSON.parse(fs.readFileSync(path.join(ROOT, 'theme/locales/ar.json'))) };
const faq = (lang, k) => L[lang].faq.items[k];
const fill = (s) => s.replace('{{ main }}', '1–3').replace('{{ other }}', '3–5').replace(/\{\{ amount \}\}/g, '1,200').replace('{{ fee }}', '100');
const isoAr = (s) => s.replace(/(\d+%)/g, '⁦$1⁩');
const E = (slot) => `bts-email-${slot}.jpg`;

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
    setLine: (h) => L.en.bundles.desc[h],
    tagline: 'fresh skin. always.', made: 'Made in Egypt',
    help: 'Questions? Reply to this email. A real person reads every one.',
    finder: 'Find your routine', shop: 'Shop now', sets_: 'Shop the sets', checkout: 'Complete your order',
    reassure: [['Free delivery in Cairo & Giza', 'on orders of EGP 1,200 or more'], ['Cash on delivery', 'pay when your order arrives']],
    morning: 'Morning', evening: 'Evening',
    qty: 'Qty 1',
  },
  ar: {
    name: { c: 'غسول ديلي ريست', s: 'سيروم كلاريتي', m: 'كريم ديلي باريير المرطّب', d: 'واقي الشمس ديلي ديفنس ⁦SPF 50+⁩' },
    price: { c: '399 ج.م', s: '499 ج.م', m: '449 ج.م', d: '499 ج.م', full: '1,699 ج.م', trio: '1,349 ج.م', night: '1,299 ج.م', cpduo: '949 ج.م', core: '849 ج.م', spf2: '899 ج.م', srm2: '899 ج.م' },
    save: (n) => `وفّري ${n} ج.م`,
    sets: { full: 'الروتين الكامل', trio: 'ثلاثي الصفاء والحماية', night: 'روتين الليل', cpduo: 'ثنائي الصفاء والحماية', core: 'الثنائي الأساسي', spf2: 'عبوتين واقي شمس', srm2: 'عبوتين سيروم' },
    step: L.ar.product.step_name, line: (k) => L.ar.copy.products[H[k]].headline, how: (k) => L.ar.copy.products[H[k]].how,
    setLine: (h) => L.ar.bundles.desc[h],
    tagline: 'بشرة منتعشة. دايمًا.', made: 'صناعة مصرية',
    help: 'عندك سؤال؟ ردّي على الإيميل ده، وفي حد مننا بيقرا كل رسالة.',
    finder: 'اكتشفي روتينك', shop: 'تسوّقي دلوقتي', sets_: 'تسوّقي المجموعات', checkout: 'كمّلي طلبك',
    reassure: [['توصيل مجاني للقاهرة والجيزة', 'للطلبات من 1,200 ج.م'], ['الدفع عند الاستلام', 'ادفعي لما طلبك يوصلك']],
    morning: 'الصبح', evening: 'بالليل',
    qty: 'الكمية: 1',
  },
};

const foot = (c) => [{ type: 'support', text: c.help }, { type: 'footer', tagline: c.tagline, made: c.made }];
const tx = (lang, en, ar) => (lang === 'en' ? en : ar);
const stepRows = (c, keys, line = 'how') => keys.map((k) => ({ step: STEPN[k], label: c.step['s' + STEPN[k]], name: c.name[k], line: c[line](k) }));

export const EMAILS = [
  // ═════════ A · EDITORIAL ═════════
  {
    id: 'W1', name: 'Welcome · brand introduction', family: 'A editorial', when: 'Welcome flow · immediately after sign-up. Stops if she orders.',
    copy: { en: { subject: 'Welcome to Between Two Suns', preview: 'Your EGP 75 welcome offer is inside, plus where to start.' }, ar: { subject: 'أهلًا بيكي في Between Two Suns', preview: 'جوّه هدية ترحيب بخصم 75 ج.م، ومنين تبدئي.' } },
    modules: (lang, c) => [
      { type: 'photo', src: E('welcome-hero'), alt: tx(lang, 'Woman on a sunlit terrace', 'ست على تراس فيه شمس') },
      { type: 'head', eyebrow: L[lang].sections.hero.eyebrow, rule: '#89C3C8', title: tx(lang, 'Welcome to Between Two Suns', 'أهلًا بيكي في Between Two Suns'),
        lead: tx(lang, 'Made in Egypt for the days that don’t slow down. Four skincare essentials to cleanse, treat, moisturize and protect — from the first sun to the second.', 'معمولة في مصر لأيامك المليانة حركة. أربع خطوات أساسية لتنظيف بشرتك، والعناية بيها، وترطيبها وحمايتها — من أول شمس لحد تاني شمس.') },
      { type: 'offer', label: tx(lang, 'Your welcome offer', 'هدية الترحيب'), code: 'WELCOME75', terms: tx(lang, 'EGP 75 off your first order of EGP 800 or more. Enter it at checkout with the email you signed up with.', 'خصم 75 ج.م على أول طلب من 800 ج.م أو أكتر. اكتبيه وقت إتمام الطلب بنفس الإيميل اللي اشتركتي بيه.'), button: c.shop },
      { type: 'photo', src: E('welcome-ritual'), inset: true, pad: 36, alt: c.sets.full },
      { type: 'quote', color: '#7DB993', eyebrow: tx(lang, 'What we believe', 'اللي مؤمنين بيه'), title: tx(lang, 'A routine, not a cabinet.', 'روتين بسيط، مش رف مليان منتجات.'),
        text: tx(lang, 'More products don’t automatically mean better skincare. We believe in clear steps, purposeful formulas and knowing why you’re using what you’re using.', 'مش كل ما المنتجات تزيد، العناية تبقى أحسن. إحنا مؤمنين بخطوات واضحة، وتركيبات ليها هدف، وإنك تبقي عارفة بتستخدمي كل منتج ليه.') },
      { type: 'text', pad: 32, h: tx(lang, 'Not sure where to start?', 'مش عارفة تبدئي منين؟'), p: tx(lang, 'Three quick questions, and we’ll show you the steps that suit your skin.', 'تلات أسئلة سريعة، وهنقولك الخطوات اللي تناسب بشرتك.'), button: c.finder, ghost: true },
      { type: 'reassure', rows: c.reassure },
      ...foot(c),
    ],
  },
  {
    id: 'W2', name: 'Welcome · brand story (climate)', family: 'A editorial', when: 'Welcome flow · day 2. Stops if she orders.',
    copy: { en: { subject: 'Your skin goes through a lot in one day', preview: 'Why we made a routine that keeps up with yours.' }, ar: { subject: 'بشرتك بتعدّي على كتير في يوم واحد', preview: 'ليه عملنا روتين يواكب يومك.' } },
    modules: (lang, c) => [
      { type: 'photo', src: E('story-hero'), alt: tx(lang, 'Woman on a balcony on a humid evening', 'ست في البلكونة في ليلة رطبة') },
      { type: 'head', eyebrow: tx(lang, 'Why Between Two Suns', 'ليه Between Two Suns؟'), rule: '#FFA37B', title: tx(lang, 'From the first sun to the second.', 'من أول شمس لحد تاني شمس.'),
        lead: tx(lang, 'Your day doesn’t happen in one place, one temperature or one kind of weather. Taking care of your skin shouldn’t mean planning your whole day around it.', 'يومك مش كله في مكان واحد، ولا في نفس الجو. والعناية ببشرتك مش المفروض تخلّيكي تغيّري يومك عشانها.') },
      { type: 'quote', color: '#89C3C8', title: L[lang].sections.climate_switch.lines.humidity },
      { type: 'strip', items: [
        { src: E('story-sun'), alt: '', caption: L[lang].sections.climate_switch.lines.sun },
        { src: E('story-heat'), alt: '', caption: L[lang].sections.climate_switch.lines.heat },
        { src: E('story-ac'), alt: '', caption: L[lang].sections.climate_switch.lines.ac },
      ] },
      { type: 'steps', pad: 36, h: tx(lang, 'Light textures. Four steps.', 'قوام خفيف. أربع خطوات.'), rows: stepRows(c, ['c', 's', 'm', 'd'], 'line') },
      { type: 'text', p: tx(lang, 'Use all four, or start with the step your skin needs most.', 'استخدمي الأربعة، أو ابدئي بالخطوة اللي بشرتك محتاجاها أكتر.'), muted: true, size: 15, button: tx(lang, 'Read our story', 'اعرفي حكايتنا') },
      ...foot(c),
    ],
  },
  {
    id: 'W4', name: 'Welcome · good questions, straight answers', family: 'A editorial', when: 'Welcome flow · day 9. Only if still no order.',
    copy: { en: { subject: 'Good questions, straight answers', preview: 'Skin type, delivery, paying on arrival and more.' }, ar: { subject: 'أسئلة مهمة، وإجابات واضحة', preview: 'نوع البشرة، والتوصيل، والدفع عند الاستلام، وأكتر.' } },
    modules: (lang, c) => [
      { type: 'photo', src: E('questions-hero'), alt: tx(lang, 'Woman by a sunlit window', 'ست جنب شبّاك فيه شمس') },
      { type: 'head', eyebrow: tx(lang, 'Before you choose', 'قبل ما تختاري'), rule: '#D7A6DA', title: tx(lang, 'Good questions. Straight answers.', 'أسئلة مهمة. وإجابات واضحة.') },
      { type: 'faq', items: ['skin_type', 'all_four', 'delivery_time', 'cod', 'made'].map((k) => [faq(lang, k).q, fill(faq(lang, k).a)]) },
      { type: 'offer', label: tx(lang, 'Your welcome offer', 'هدية الترحيب'), code: 'WELCOME75', terms: tx(lang, 'EGP 75 off your first order of EGP 800 or more.', 'خصم 75 ج.م على أول طلب من 800 ج.م أو أكتر.'), button: c.shop },
      { type: 'text', center: true, p: '', button: c.finder, ghost: true },
      ...foot(c),
    ],
  },
  // ═════════ D · COMMERCE ═════════
  {
    id: 'W3', name: 'Welcome · find your starting point (sets)', family: 'D commerce', when: 'Welcome flow · day 5. Stops if she orders. With a routine-finder result, her matching set comes first (variants).',
    copy: { en: { subject: 'Where to start, based on your skin', preview: 'Four ready routines, each for less than buying separately.' }, ar: { subject: 'تبدئي منين؟ حسب بشرتك', preview: 'أربع روتينات جاهزة، كل واحد بسعر أقل من الشراء لوحده.' } },
    modules: (lang, c) => [
      { type: 'head', eyebrow: tx(lang, 'Find your starting point', 'نقطة البداية'), rule: '#7DB993', title: tx(lang, 'Start with what your skin needs.', 'ابدئي باللي بشرتك محتاجاه.'),
        lead: tx(lang, 'Each set is a ready routine, priced below the same products bought separately.', 'كل مجموعة روتين جاهز، وسعرها أقل من نفس المنتجات لو اشتريتي كل واحد لوحده.') },
      { type: 'grid', items: [
        { src: E('set-core-duo'), tag: tx(lang, 'Excess oil & shine', 'للدهون واللمعان'), name: c.sets.core, line: c.setLine('the-core-duo'), price: c.price.core, save: c.save(49), cta: c.shop },
        { src: E('set-clear-protect-duo'), tag: tx(lang, 'Dark spots & sun', 'للتصبغات والشمس'), name: c.sets.cpduo, line: c.setLine('clear-protect-duo'), price: c.price.cpduo, save: c.save(49), cta: c.shop },
        { src: E('set-night-ritual'), tag: tx(lang, 'Your evenings', 'لروتين الليل'), name: c.sets.night, line: c.setLine('the-night-ritual'), price: c.price.night, save: c.save(48), cta: c.shop },
        { src: E('set-full-ritual'), tag: tx(lang, 'The whole routine', 'للروتين كله'), name: c.sets.full, line: c.setLine('the-full-ritual'), price: c.price.full, save: c.save(147), cta: c.shop },
      ] },
      { type: 'text', center: true, pad: 12, p: tx(lang, 'The Night Ritual and The Full Ritual also qualify for free delivery in Cairo & Giza.', 'روتين الليل والروتين الكامل كمان بيوصلوا للتوصيل المجاني في القاهرة والجيزة.'), muted: true, size: 14, button: c.sets_, link: tx(lang, 'Not sure? Find your routine', 'مش متأكدة؟ اكتشفي روتينك') },
      ...foot(c),
    ],
    variants: [
      ['Finder: oil & shine', 'The Core Duo first, then Night Ritual, Full Ritual', 'الثنائي الأساسي في الأول، وبعده روتين الليل والروتين الكامل'],
      ['Finder: dark spots / tone', 'Clear & Protect Duo first, then the Trio, Full Ritual', 'ثنائي الصفاء والحماية في الأول، وبعده الثلاثي والروتين الكامل'],
      ['Finder: full routine', 'The Full Ritual first, then the Trio, Night Ritual', 'الروتين الكامل في الأول، وبعده الثلاثي وروتين الليل'],
      ['No result', 'As designed', 'زي التصميم'],
    ],
  },
  {
    id: 'C1', name: 'Bag recovery', family: 'D commerce', when: '2 hours after adding to the bag (subscribers). Stops when checkout starts or she orders.',
    copy: { en: { subject: 'Your bag, whenever you’re ready', preview: 'Free delivery in Cairo & Giza from EGP 1,200. Pay on arrival if you prefer.' }, ar: { subject: 'سلّتك، وقت ما تكوني جاهزة', preview: 'توصيل مجاني للقاهرة والجيزة من 1,200 ج.م، والدفع عند الاستلام لو تحبي.' } },
    modules: (lang, c) => [
      { type: 'head', title: tx(lang, 'Ready when you are.', 'وقت ما تكوني جاهزة.'), lead: tx(lang, 'Here’s what you picked.', 'دي المنتجات اللي اخترتيها.'), size: 40 },
      { type: 'lines', items: [{ src: E('sunscreen-studio'), name: c.name.d, qty: c.qty, price: c.price.d }, { src: E('serum-studio'), name: c.name.s, qty: c.qty, price: c.price.s }] },
      { type: 'text', p: '', button: tx(lang, 'Go to my bag', 'روحي للسلة') },
      { type: 'reassure', rows: c.reassure },
      ...foot(c),
    ],
  },
  {
    id: 'K1', name: 'Checkout recovery 1 · help', family: 'D commerce', when: '1 hour after an unfinished checkout. Stops when she orders.',
    copy: { en: { subject: 'Need a hand with your order?', preview: 'Pick up where you left off, or reply and we’ll help.' }, ar: { subject: 'محتاجة مساعدة في طلبك؟', preview: 'كمّلي من مكان ما وقفتي، أو ردّي علينا وهنساعدك.' } },
    modules: (lang, c) => [
      { type: 'head', eyebrow: tx(lang, 'Your checkout', 'إتمام الطلب'), title: tx(lang, 'Pick up where you left off.', 'كمّلي من مكان ما وقفتي.'), size: 40,
        lead: tx(lang, 'If something didn’t work at checkout, reply to this email and we’ll sort it out with you.', 'لو حصلت أي مشكلة وقت إتمام الطلب، ردّي على الإيميل ده وهنحلّها معاكي.'), button: c.checkout },
      { type: 'lines', items: [{ src: E('set-full-ritual'), name: c.sets.full, qty: c.qty, price: c.price.full }] },
      { type: 'reassure', rows: c.reassure },
      ...foot(c),
    ],
  },
  {
    id: 'K2', name: 'Checkout recovery 2 · pay on arrival', family: 'D commerce', when: '24 hours after an unfinished checkout. Stops when she orders.',
    copy: { en: { subject: 'Pay when your order arrives', preview: 'Cash on delivery, with no extra charge.' }, ar: { subject: 'ادفعي لما طلبك يوصلك', preview: 'الدفع عند الاستلام، من غير رسوم إضافية.' } },
    modules: (lang, c) => [
      { type: 'head', title: tx(lang, 'No card needed.', 'مش محتاجة كارت.'), size: 40, lead: tx(lang, 'Choose cash on delivery at checkout and pay when your order reaches you, with no extra charge.', 'اختاري الدفع عند الاستلام وقت إتمام الطلب، وادفعي لما الطلب يوصلك، من غير أي رسوم إضافية.'), button: c.checkout },
      { type: 'lines', items: [{ src: E('set-full-ritual'), name: c.sets.full, qty: c.qty, price: c.price.full }] },
      { type: 'faq', items: ['delivery_cost', 'delivery_time'].map((k) => [faq(lang, k).q, fill(faq(lang, k).a)]) },
      ...foot(c),
    ],
  },
  {
    id: 'K3', name: 'Checkout recovery 3 · last answers', family: 'D commerce', when: '72 hours after an unfinished checkout. Last reminder for that checkout.',
    copy: { en: { subject: 'A few answers before you decide', preview: 'Returns, ingredients and who to ask.' }, ar: { subject: 'شوية إجابات قبل ما تقرّري', preview: 'الاسترجاع، والمكوّنات، وتسألي مين.' } },
    modules: (lang, c) => [
      { type: 'head', title: tx(lang, 'Questions before you order?', 'عندك أسئلة قبل ما تطلبي؟'), size: 40 },
      { type: 'faq', items: [[faq(lang, 'returns').q, tx(lang, 'You can return unopened products within 14 days of delivery, and we replace or refund damaged, defective or incorrect products at no additional shipping cost to you.', 'تقدري ترجّعي المنتجات اللي متفتحتش خلال 14 يوم من الاستلام، والمنتجات التالفة أو المعيبة أو الغلط بنستبدلها أو نرجّعلك فلوسها من غير أي تكلفة شحن زيادة.')], [faq(lang, 'inci').q, fill(faq(lang, 'inci').a)], [faq(lang, 'sensitive').q, faq(lang, 'sensitive').a]] },
      { type: 'text', p: tx(lang, 'This is our last reminder about this checkout.', 'ده آخر تذكير مننا بالطلب ده.'), muted: true, size: 15, button: c.checkout },
      ...foot(c),
    ],
  },
  {
    id: 'R1', name: 'Restock reminder · by product', family: 'D commerce', when: 'From verified delivery × units (sunscreen 28, serum 35, cream 35, cleanser 60 days per unit; internal, never shown). Stops if she reorders that product.',
    copy: { en: { subject: 'Running low on sunscreen?', preview: 'Reorder your Daily Defense SPF 50+, or keep a spare.' }, ar: { subject: 'واقي الشمس قرّب يخلص؟', preview: 'اطلبي ديلي ديفنس ⁦SPF 50+⁩ تاني، أو خلّي معاكي واحد احتياطي.' } },
    modules: (lang, c) => [
      { type: 'head', eyebrow: tx(lang, 'Your routine', 'روتينك'), rule: '#FFA37B', title: tx(lang, 'Running low on sunscreen?', 'واقي الشمس قرّب يخلص؟'), size: 42,
        lead: tx(lang, 'If your Daily Defense SPF 50+ is getting low, restock before your mornings skip their last step.', 'لو واقي الشمس ديلي ديفنس ⁦SPF 50+⁩ قرّب يخلص، جدّديه قبل ما الصبح يفوّت آخر خطوة.'), button: tx(lang, 'Reorder sunscreen', 'اطلبي واقي الشمس تاني') },
      { type: 'grid', pad: 32, items: [
        { src: E('sunscreen-studio'), tag: tx(lang, 'Your usual', 'منتجك المعتاد'), name: c.name.d, line: tx(lang, '50 g', '50 جم'), price: c.price.d, cta: tx(lang, 'Reorder', 'اطلبيه تاني') },
        { src: E('set-spf-stock-up'), tag: tx(lang, 'Keep a spare', 'واحد احتياطي'), name: c.sets.spf2, line: tx(lang, 'Two packs, 50 g each.', 'عبوتين، كل واحدة 50 جم.'), price: c.price.spf2, save: c.save(99), cta: tx(lang, 'See the Stock-Up', 'شوفي العبوتين') },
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
      { type: 'head', title: tx(lang, 'A gentle reminder.', 'تذكير بسيط.'), size: 40, lead: tx(lang, 'In case your Daily Defense SPF 50+ is nearly finished, it’s here whenever you’re ready.', 'لو واقي الشمس ديلي ديفنس ⁦SPF 50+⁩ قرّب يخلص، موجود وقت ما تكوني جاهزة.') },
      { type: 'product', step: 4, src: E('sunscreen-studio'), tag: c.step.s4, name: c.name.d, price: c.price.d, cta: tx(lang, 'Reorder', 'اطلبيه تاني') },
      { type: 'reassure', rows: c.reassure },
      ...foot(c),
    ],
  },
  {
    id: 'WB2', name: 'Win-back · repeat customer', family: 'D commerce', when: 'Repeat customer past her usual reorder gap + 30 days. No discount at launch.',
    copy: { en: { subject: 'Your usual, whenever you need it', preview: 'Everything you reorder, in one place.' }, ar: { subject: 'منتجاتك المعتادة، وقت ما تحتاجيها', preview: 'كل اللي بتطلبيه، في مكان واحد.' } },
    modules: (lang, c) => [
      { type: 'head', title: tx(lang, 'Your usual, ready when you are.', 'منتجاتك المعتادة، جاهزة وقت ما تحبي.'), size: 40 },
      { type: 'grid', items: [
        { src: E('sunscreen-studio'), name: c.name.d, price: c.price.d, cta: tx(lang, 'Reorder', 'اطلبيه تاني') },
        { src: E('serum-studio'), name: c.name.s, price: c.price.s, cta: tx(lang, 'Reorder', 'اطلبيه تاني') },
      ] },
      { type: 'reassure', rows: c.reassure },
      ...foot(c),
    ],
  },
  // ═════════ B · PRODUCT SPOTLIGHT ═════════
  {
    id: 'B1', name: 'Browse recovery · product spotlight', family: 'B product', when: '4 hours after viewing a product (subscribers). Stops if she adds it, starts checkout or orders; never while bag or checkout recovery runs. One version per product.',
    copy: { en: { subject: 'Still deciding on Clarity Serum?', preview: '5% Niacinamide + 3% Tranexamic Acid, in a lightweight serum.' }, ar: { subject: 'لسه بتفكّري في سيروم كلاريتي؟', preview: isoAr('5% نياسيناميد + 3% ترانيكساميك أسيد، في سيروم خفيف.') } },
    modules: (lang, c) => [
      { type: 'spotlight', step: 2, src: E('serum-studio'), alt: c.name.s, eyebrow: tx(lang, '02 · Treat', '02 · عناية'), title: tx(lang, 'Still deciding on Clarity Serum?', 'لسه بتفكّري في سيروم كلاريتي؟'), lead: c.line('s'),
        stats: [['5%', tx(lang, 'Niacinamide', 'نياسيناميد')], ['3%', tx(lang, 'Tranexamic Acid', 'ترانيكساميك أسيد')]], button: tx(lang, 'See Clarity Serum', 'شوفي سيروم كلاريتي') },
      { type: 'photo', src: E('serum-applied'), inset: true, pad: 32, alt: tx(lang, 'Clarity Serum being applied', 'سيروم كلاريتي وهو بيتحط') },
      { type: 'faq', items: [
        [tx(lang, 'How it feels', 'إحساسه على البشرة'), tx(lang, 'A lightweight serum, with Hyaluronic Acid for hydration without the heavy feel.', 'سيروم خفيف، فيه هيالورونيك أسيد للترطيب من غير إحساس تقيل.')],
        [tx(lang, 'How to use it', 'طريقة الاستخدام'), c.how('s')],
      ] },
      { type: 'text', p: tx(lang, 'Not sure it suits your skin? Three quick questions will tell you.', 'مش متأكدة إنه مناسب لبشرتك؟ تلات أسئلة سريعة هتقولك.'), muted: true, size: 15, link: c.finder },
      ...foot(c),
    ],
    variants: [
      ['Cleanser', 'Green panel · cleanser-studio + cleanser-applied · numbers: 1–2 pumps · AM + PM', 'غسول · 1–2 ضغطة · الصبح وبالليل'],
      ['Moisturizer', 'Lilac panel · cream-studio + cream-applied · Ceramides + Zinc PCA (no numbers)', 'كريم · سيراميدات + زنك PCA'],
      ['Sunscreen', 'Orange panel · sunscreen-studio + sunscreen-applied · SPF 50+ · every 2 hours', 'واقي الشمس · ⁦SPF 50+⁩ · كل ساعتين'],
    ],
  },
  {
    id: 'X1', name: 'A step to complement your routine', family: 'B product', when: '14 days after verified delivery, if her orders don’t include a step. One recommendation by what she bought (variants).',
    copy: { en: { subject: 'A step to complement your routine', preview: 'Made to work with what you already use.' }, ar: { subject: 'خطوة تكمّل روتينك', preview: 'معمولة تشتغل مع اللي بتستخدميه.' } },
    modules: (lang, c) => [
      { type: 'photo', src: E('complement-sunscreen'), alt: tx(lang, 'Sunscreen on the face in the sun', 'واقي شمس على الوش في الشمس') },
      { type: 'head', eyebrow: tx(lang, 'For your routine', 'لروتينك'), rule: '#FFA37B', title: tx(lang, 'A step to complement your routine.', 'خطوة تكمّل روتينك.'),
        lead: tx(lang, 'Already have a sunscreen you love? Keep it. If you’re looking for one that feels light and leaves no white cast, this is ours.', 'عندك واقي شمس بتحبيه؟ خليكي عليه. ولو بتدوّري على واحد خفيف ومش بيسيب أثر أبيض، ده بتاعنا.') },
      { type: 'product', step: 4, src: E('sunscreen-studio'), tag: c.step.s4, name: c.name.d, price: c.price.d, cta: tx(lang, 'See the details', 'شوفي التفاصيل') },
      ...foot(c),
    ],
    variants: [
      ['Serum or cleanser, no sunscreen', 'Daily Defense SPF 50+ (as designed)', 'ديلي ديفنس ⁦SPF 50+⁩ (زي التصميم)'],
      ['Serum, no moisturizer', 'Cream: “Already have a moisturizer you like? Keep it. If you want hydration without the heavy feel, this is ours.”', 'الكريم: «عندك مرطّب بتحبيه؟ خليكي عليه. ولو عايزة ترطيب من غير إحساس تقيل، ده بتاعنا.»'],
      ['Sunscreen only', 'Serum: “If excess oil or dark spots are on your mind, this is the step we made for them.”', 'السيروم: «لو الدهون الزايدة أو التصبغات شاغلينك، دي الخطوة اللي عملناها ليهم.»'],
      ['Owns all four', 'Not sent', 'مش بيتبعت'],
    ],
  },
  // ═════════ C · ROUTINE GUIDE ═════════
  {
    id: 'P1', name: 'Getting started · by what she bought', family: 'C routine', when: 'Day of verified delivery, or the next morning. One version per product or set (only the steps she bought). Never on fulfilment alone.',
    copy: { en: { subject: 'How to start with your Full Ritual', preview: 'Morning and evening, in the right order.' }, ar: { subject: 'إزاي تبدئي الروتين الكامل', preview: 'الصبح وبالليل، بالترتيب الصح.' } },
    modules: (lang, c) => [
      { type: 'head', eyebrow: tx(lang, 'Your order has arrived', 'طلبك وصل'), rule: '#7DB993', title: tx(lang, 'Here’s how to start.', 'إزاي تبدئي.'), lead: tx(lang, 'Keep this email: it’s your routine, morning and evening.', 'احتفظي بالإيميل ده: ده روتينك، الصبح وبالليل.') },
      { type: 'ampm', cols: [
        { src: E('routine-morning'), alt: tx(lang, 'The morning routine', 'روتين الصبح'), label: c.morning, steps: [[1, c.step.s1], [2, c.step.s2], [3, c.step.s3], [4, tx(lang, 'Protect · last step', 'حماية · آخر خطوة')]] },
        { src: E('routine-evening'), alt: tx(lang, 'The evening routine', 'روتين الليل'), label: c.evening, steps: [[1, c.step.s1], [2, c.step.s2], [3, c.step.s3]] },
      ], note: tx(lang, 'Reapply sunscreen every 2 hours when you’re out.', 'جدّدي واقي الشمس كل ساعتين وإنتي برّه.') },
      { type: 'steps', pad: 28, h: tx(lang, 'Each step, simply', 'كل خطوة ببساطة'), rows: stepRows(c, ['c', 's', 'm', 'd']) },
      { type: 'text', p: tx(lang, 'New to a product? Introduce one at a time, and patch test first if your skin is sensitive.', 'أول مرة تستخدمي المنتج؟ ابدئي بمنتج واحد كل مرة، وجرّبيه الأول لو بشرتك حساسة.'), muted: true, size: 14 },
      ...foot(c),
    ],
    variants: [
      ['Cleanser only', 'Cleanser how-to + “Whichever sunscreen you use, it goes on last, every morning.”', 'طريقة استخدام الغسول + «وأيًّا كان واقي الشمس اللي بتستخدميه، بيبقى آخر خطوة كل صبح.»'],
      ['Serum only / Serum Stock-Up', 'Serum how-to + the sunscreen line', 'طريقة استخدام السيروم + سطر واقي الشمس'],
      ['Moisturizer only', 'Moisturizer how-to + the sunscreen line', 'طريقة استخدام المرطّب + سطر واقي الشمس'],
      ['Sunscreen only / SPF Stock-Up', 'Sunscreen how-to: face and neck, last step every morning, reapply every 2 hours', 'واقي الشمس: الوش والرقبة، آخر خطوة كل صبح، وجدّديه كل ساعتين'],
      ['Duos, Trio, Night Ritual', 'Only the steps in the set, in routine order (+ the sunscreen line if the set has none)', 'الخطوات اللي في المجموعة بس، بترتيب الروتين (+ سطر واقي الشمس لو مفيش)'],
      ['Full Ritual', 'As designed', 'زي التصميم'],
    ],
  },
  {
    id: 'P2', name: 'Check-in', family: 'A editorial', when: '10 days after verified delivery.',
    copy: { en: { subject: 'How’s your skin feeling?', preview: 'A quick check-in, and help if you need it.' }, ar: { subject: 'بشرتك عاملة إيه؟', preview: 'سؤال سريع، ومساعدة لو محتاجاها.' } },
    modules: (lang, c) => [
      { type: 'photo', src: E('checkin-hero'), alt: '' },
      { type: 'head', title: tx(lang, 'Ten days in.', 'عدّى عشر أيام.'), lead: tx(lang, 'How is your routine going? If anything is unclear — the order, the amount, how it feels — reply to this email. We read every message, and we answer.', 'روتينك ماشي إزاي؟ لو في أي حاجة مش واضحة — الترتيب، أو الكمية، أو إحساسها على بشرتك — ردّي على الإيميل ده. بنقرا كل رسالة وبنرد.') },
      { type: 'quote', color: '#FFA37B', eyebrow: tx(lang, 'One habit worth keeping', 'عادة تستاهل تفضل معاكي'), title: tx(lang, 'Sunscreen, last, every morning.', 'واقي الشمس، آخر خطوة، كل صبح.'), text: tx(lang, 'And again every 2 hours when you’re out.', 'وجدّديه كل ساعتين وإنتي برّه.') },
      ...foot(c),
    ],
  },
  {
    id: 'RV', name: 'Review request (Judge.me)', family: 'A editorial', when: 'Judge.me, after verified delivery: cleanser and sunscreen ~day 14, cream ~day 21, serum and sets ~day 30 if per-product timing is available; otherwise one 21-day delay.',
    copy: { en: { subject: 'How is Clarity Serum working for you?', preview: 'Your honest review helps other women choose.' }, ar: { subject: 'تجربتك مع سيروم كلاريتي عاملة إيه؟', preview: 'رأيك الصريح بيساعد غيرك تختار.' } },
    modules: (lang, c) => [
      { type: 'photo', src: E('review-hero'), alt: tx(lang, 'Woman by a sunlit window', 'ست جنب شبّاك فيه شمس') },
      { type: 'head', eyebrow: tx(lang, 'Your review', 'رأيك'), rule: '#89C3C8', title: tx(lang, 'Tell us honestly.', 'قوليلنا رأيك بصراحة.'),
        lead: tx(lang, 'Your review helps other women decide whether Clarity Serum is right for them. Whatever your experience, we’d like to hear it, and we read every one.', 'رأيك بيساعد غيرك تعرف إذا كان سيروم كلاريتي مناسب ليها. يهمنا نعرف رأيك بكل صراحة، وبنقرا كل رأي.') },
      { type: 'rating', note: tx(lang, 'Tap a number to start (1 = not for me, 5 = love it)', 'اضغطي على رقم عشان تبدئي (1 = مش مناسب ليا، 5 = حبيته جدًا)') },
      { type: 'text', center: true, p: '', button: tx(lang, 'Write a review', 'اكتبي رأيك') },
      ...foot(c),
    ],
  },
  {
    id: 'WB1', name: 'Win-back · first-time customer', family: 'A editorial', when: 'No second order: her product window + 30 days (about day 60 after a sunscreen, day 90 after a cleanser). No discount at launch.',
    copy: { en: { subject: 'How did your routine go?', preview: 'We’d love to know, and we’re here if you need anything.' }, ar: { subject: 'روتينك كان عامل إيه؟', preview: 'حابين نعرف، وموجودين لو محتاجة أي حاجة.' } },
    modules: (lang, c) => [
      { type: 'photo', src: E('winback-hero'), alt: tx(lang, 'Walking past a sunlit stone wall', 'ماشية جنب حيطة حجر فيها شمس') },
      { type: 'head', title: tx(lang, 'We’d love to know how it went.', 'حابين نعرف التجربة كانت إزاي.'), lead: tx(lang, 'If your routine worked for you, your products are below whenever you need them. If something didn’t, reply and tell us. We read every message.', 'لو الروتين عجبك، منتجاتك موجودة تحت وقت ما تحتاجيها. ولو في حاجة ماعجبتكيش، ردّي وقوليلنا. بنقرا كل رسالة.') },
      { type: 'product', step: 2, src: E('serum-studio'), tag: c.step.s2, name: c.name.s, price: c.price.s, cta: tx(lang, 'Reorder', 'اطلبيه تاني') },
      ...foot(c),
    ],
  },
  {
    id: 'S1', name: 'Staying in touch (list care)', family: 'A editorial', when: 'Subscribers with no clicks, orders or visits in 180 days. Those who don’t click move out of routine marketing; their consent record is not changed.',
    copy: { en: { subject: 'Would you like to keep hearing from us?', preview: 'One tap keeps our emails coming.' }, ar: { subject: 'تحبي تفضلي على تواصل معانا؟', preview: 'ضغطة واحدة وإيميلاتنا تفضل توصلك.' } },
    modules: (lang, c) => [
      { type: 'photo', src: E('listcare-hero'), alt: '' },
      { type: 'head', title: tx(lang, 'Would you like to keep hearing from us?', 'تحبي تفضلي على تواصل معانا؟'), size: 40,
        lead: tx(lang, 'We’d rather send our emails to people who enjoy them. If you’d like to stay, tap below. If not, there’s nothing to do: we’ll send fewer emails from now on, and you can unsubscribe at any time.', 'إحنا بنفضّل نبعت إيميلاتنا للي بتستمتع بيها. لو حابة تفضلي معانا، اضغطي تحت. ولو لأ، مش محتاجة تعملي حاجة: هنقلّل الإيميلات من دلوقتي، وتقدري تلغي الاشتراك في أي وقت.'), button: tx(lang, 'Yes, keep me in touch', 'أيوه، خلّيني على تواصل') },
      ...foot(c),
    ],
  },
];
