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
const money = (lang, n) => (lang === 'ar' ? `${n} ج.م` : `EGP ${n}`); // never a bare number for a price (DECISIONS 459)
const fill = (s, lang) => s.replace('{{ main }}', '1–3').replace('{{ other }}', '3–5').replace(/\{\{ amount \}\}/g, money(lang, '1,200')).replace('{{ fee }}', money(lang, '100'));
const iso = (s) => s.replace(/(\d+(?:–\d+)?%?)/g, '⁦$1⁩'); // keep numbers, ranges and % the right way round in Arabic
const E = (slot) => `bts-email-${slot}.jpg`;
const U = (lang, p) => `{{SITE}}${lang === 'ar' ? '/ar' : ''}${p}`;

const H = { c: 'daily-reset-cleanser', s: 'clarity-serum', m: 'daily-barrier-moisturizing-cream', d: 'daily-defense-sunscreen-spf-50' };
const SLOT = { c: 'cleanser', s: 'serum', m: 'cream', d: 'sunscreen' };
// Whole-bottle pack shots (same files as the order emails), so no bottle is ever cropped (DECISIONS 455).
const FRONT = { c: 'bts-daily-reset-cleanser-front.png', s: 'bts-clarity-serum-front.png', m: 'bts-daily-barrier-moisturizing-cream-front.png', d: 'bts-daily-defense-sunscreen-spf-50-front.png' };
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
    help: ['Questions? Just reply to this email.', 'A real person reads every message.'],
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
    help: ['عندك سؤال؟ ردّي على الإيميل ده.', 'في حد مننا بيقرا كل رسالة.'],
    finder: 'اكتشفي روتينك', shop: 'تسوّقي دلوقتي', sets_: 'شوفي كل المجموعات', checkout: 'كمّلي طلبك',
    reassure: [['توصيل مجاني للقاهرة والجيزة', 'للطلبات من ⁦1,200⁩ ج.م'], ['الدفع عند الاستلام', 'ادفعي لما طلبك يوصلك']],
    morning: 'الصبح', evening: 'بالليل', yours: 'بتاعك', own: 'اللي بتستخدميه',
    qty: 'الكمية: 1',
  },
};

const foot = (c) => [{ type: 'footer', help: c.help, tagline: c.tagline, made: c.made }];
const tx = (lang, en, ar) => (lang === 'en' ? en : ar);
const BTS = (lang) => (lang === 'ar' ? '⁦Between Two Suns⁩' : 'Between Two Suns'); // isolated so it never flips or splits in Arabic
const short = (n) => n.replace(' SPF 50+', '').replace(' ⁦SPF 50+⁩', ''); // names inside lists and buttons
const list = (lang, xs) => (xs.length < 2 ? xs.join('') : tx(lang, `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`, `${xs.slice(0, -1).join('، ')} و${xs.at(-1)}`));
const stepRows = (c, keys, line = 'how', thumbs) => keys.map((k) => ({ step: STEPN[k], label: c.step['s' + STEPN[k]], name: c.name[k], line: c[line](k), thumb: thumbs ? FRONT[k] : undefined }));

// product spotlight (B family): one per product, each with its own content (owner: B1 is the benchmark).
// Round 4 (owner's brief, 3 Dec): benefit headline instead of "Still deciding on …", product name as the eyebrow,
// a product link near the end beside the finder link. Serum lead stays the site line (owner decided twice: keep it).
const BENEFIT = {
  c: ['Fresh skin. Without the tight feeling.', 'بشرة نضيفة ومنتعشة، من غير إحساس الشد.'],
  s: ['Less shine. More even-looking skin.', 'لمعان أقل. ولون بشرة أكثر تجانسًا.'],
  m: ['Hydration without the heavy feel.', 'ترطيب من غير إحساس تقيل.'],
  d: ['High protection. Light on skin.', 'حماية عالية، خفيفة على بشرتك.'],
};
// lead under the headline: the site's product line, except the cleanser, whose line repeats the new headline
const LEAD = { c: ['A gel cleanser that washes off oil and the day, and keeps your skin hydrated.', 'جل منظّف بيشيل الدهون وتعب اليوم، ويحافظ على ترطيب بشرتك.'],
  // sunscreen: the site line is the same as "How it feels" below, so the lead says when to use it instead (DECISIONS 459)
  d: ['The last step every morning, to protect your skin from the sun.', 'آخر خطوة كل صبح، عشان تحمي بشرتك من الشمس.'] };
// key ingredients: the same pill line as the product page (copy.products.<handle>.ingredients), not big numbers
const ACTIVES = { c: ['Zinc PCA + Centella', 'زنك PCA + سنتيلا'], s: ['5% Niacinamide + 3% Tranexamic Acid', '⁦5%⁩ نياسيناميد + ⁦3%⁩ ترانيكساميك أسيد'],
  m: ['Ceramides + Zinc PCA', 'سيراميدات + زنك PCA'], d: ['UVA + UVB Filters', 'فلاتر UVA + UVB'] };
const SPOT = {
  s: (lang, c) => ({
    feel: tx(lang, 'A lightweight serum, with Hyaluronic Acid for hydration without the heavy feel.', 'سيروم خفيف، فيه هيالورونيك أسيد للترطيب من غير إحساس تقيل.') }),
  // cleanser chip in Arabic: the owner's wording for "Non-stripping" (email only; the site shows the pack wording)
  c: (lang, c) => ({ chips: c.badges('c').map((b) => (b === 'لا يجرّد البشرة' ? 'من غير إحساس بالجفاف أو الشد' : b)), feel: tx(lang, 'A gel cleanser with Zinc PCA, Panthenol and Centella that removes excess oil without that tight, stripped feeling.', 'غسول جل فيه زنك PCA وبانثينول وسنتيلا، بيشيل الدهون الزايدة من غير إحساس بالجفاف أو الشد.') }),
  m: (lang, c) => ({ chips: c.badges('m'), feel: tx(lang, 'A lightweight cream with Ceramides, Niacinamide and Zinc PCA: hydration without the extra weight.', 'كريم خفيف فيه سيراميدات ونياسيناميد وزنك PCA: ترطيب من غير إحساس تقيل.') }),
  d: (lang, c) => ({ chips: c.badges('d'),
    feel: tx(lang, 'Lightweight and fast-absorbing, with an invisible finish.', 'خفيف وبيتشرب بسرعة، ومش بيبان على بشرتك.') }),
};
const spotlight = (k, id) => ({
  id, name: `Browse recovery · product spotlight (${({ c: 'cleanser', s: 'serum', m: 'moisturizer', d: 'sunscreen' })[k]})`, family: 'B product',
  when: '4 hours after viewing this product (subscribers). Stops if she adds it, starts checkout or orders; never while bag or checkout recovery runs.',
  copy: {
    en: { subject: BENEFIT[k][0], preview: `${COPY.en.name[k]}: how it feels, and how to use it.` },
    ar: { subject: BENEFIT[k][1], preview: `${COPY.ar.name[k]}: إحساسه على البشرة، وطريقة استخدامه.` },
  },
  modules: (lang, c) => {
    const x = SPOT[k](lang, c);
    return [
      { type: 'spotlight', step: STEPN[k], src: E(`${SLOT[k]}-studio`), alt: c.name[k], eyebrow: c.name[k],
        title: tx(lang, ...BENEFIT[k]), lead: LEAD[k] ? tx(lang, ...LEAD[k]) : c.line(k), actives: tx(lang, ...ACTIVES[k]), chips: x.chips,
        button: tx(lang, 'See the details', 'شوفي التفاصيل'), href: U(lang, `/products/${H[k]}`) },
      { type: 'photo', src: E(`${SLOT[k]}-applied`), inset: true, pad: 28, alt: tx(lang, `${c.name[k]} being applied`, `${c.name[k]} وهو بيتحط`) },
      { type: 'faq', items: [[tx(lang, 'How it feels', 'إحساسه على البشرة'), x.feel], [tx(lang, 'How to use it', 'طريقة الاستخدام'), c.how(k)]] },
      { type: 'text', p: tx(lang, 'Not sure where it fits in your routine? Answer three quick questions to find your starting point.', 'مش عارفة مكانه في روتينك؟ جاوبي على ⁦3⁩ أسئلة سريعة واكتشفي أنسب نقطة بداية ليكي.'), muted: true, size: 15,
        link: c.finder, linkHref: U(lang, '/pages/routines'), link2: tx(lang, `Shop ${short(c.name[k])} · ${c.price[k]}`, `تسوّقي ${short(c.name[k])} · ${c.price[k]}`), link2Href: U(lang, `/products/${H[k]}`) },
      ...foot(c),
    ];
  },
});

// restock (D family): one R1 and one R2 per product (DECISIONS 465). Flow picks the version from the product that is due.
const RNOUN = { d: ['sunscreen', 'واقي الشمس'], s: ['Clarity Serum', 'سيروم كلاريتي'], m: ['moisturizer', 'الكريم المرطّب'], c: ['cleanser', 'الغسول'] };
const RSIZE = { d: ['50 g', '⁦50⁩ جم'], s: ['30 mL', '⁦30⁩ مل'], m: ['50 g', '⁦50⁩ جم'], c: ['200 mL', '⁦200⁩ مل'] };
const RSTOCK = { d: ['spf2', 'set-spf-stock-up', 'spf-stock-up'], s: ['srm2', 'set-serum-stock-up', 'serum-stock-up'] };
const RRULE = { c: '#7DB993', s: '#89C3C8', m: '#D7A6DA', d: '#FFA37B' };
const restock1 = (k) => {
  const [en, ar] = RNOUN[k];
  return {
    id: `R1${k}`, name: `Restock reminder · ${SLOT[k]}`, family: 'D commerce',
    when: 'The morning her estimated date for this product arrives (delivery × units: sunscreen 28, serum 35, cream 35, cleanser 60 days per unit; internal, never shown). A new delivered order of that product moves the date (Flow swaps the bts-r1 customer tag).',
    copy: { en: { subject: 'Keep your routine going', preview: `Your ${short(COPY.en.name[k])} may be close to finishing.${RSTOCK[k] ? ' Reorder it, or keep a spare.' : ' Reorder it whenever you’re ready.'}` },
      ar: { subject: 'كمّلي روتينك من غير ما يقف', preview: `غالبًا ${ar} بتاعك قرّب يخلص.${RSTOCK[k] ? ' اطلبيه تاني، أو خلّي عندك عبوة زيادة.' : ' اطلبيه تاني وقت ما تكوني جاهزة.'}` } },
    modules: (lang, c) => [
      { type: 'head', pad: 28, eyebrow: tx(lang, 'Your routine', 'روتينك'), rule: RRULE[k], title: tx(lang, 'Keep your routine going.', 'كمّلي روتينك.'), size: 40,
        lead: tx(lang, `Your ${c.name[k]} may be close to finishing by now. Reorder it today, so your routine doesn’t have to pause.`, `غالبًا ${ar} بتاعك قرّب يخلص دلوقتي. اطلبيه تاني، عشان روتينك ما يقفش.`) },
      { type: 'rows', pad: 24, items: [
        { src: E(`${SLOT[k]}-studio`), tag: tx(lang, 'Your usual', 'منتجك'), name: c.name[k], line: tx(lang, `One pack, ${RSIZE[k][0]}`, `عبوة واحدة، ${RSIZE[k][1]}`), price: c.price[k], cta: tx(lang, 'Reorder', 'اطلبيه تاني'), href: U(lang, `/products/${H[k]}`) },
        ...(RSTOCK[k] ? [{ src: E(RSTOCK[k][1]), tag: tx(lang, 'Keep a spare', 'خلّي عندك عبوة زيادة'), name: c.sets[RSTOCK[k][0]], line: tx(lang, `Two packs, ${RSIZE[k][0]} each`, `عبوتين، ${RSIZE[k][1]} لكل عبوة`), price: c.price[RSTOCK[k][0]], save: c.save(99), cta: tx(lang, 'Shop the Stock-Up', 'تسوّقي العبوتين'), href: U(lang, `/products/${RSTOCK[k][2]}`) }] : []),
      ] },
      { type: 'reassure', rows: c.reassure },
      ...foot(c),
    ],
  };
};
const restock2 = (k) => {
  const [en, ar] = RNOUN[k];
  return {
    id: `R2${k}`, name: `Restock reminder 2 · ${SLOT[k]}`, family: 'D commerce',
    when: '7 days after R1, only if no new order of that product was delivered since (bts-r2-<product>-wait tag).',
    copy: { en: { subject: `Your ${en}, when you need it`, preview: 'A gentle reminder. Free delivery in Cairo & Giza from EGP 1,200.' }, ar: { subject: `${ar}، وقت ما تحتاجيه`, preview: 'تذكير بسيط. وتوصيل مجاني للقاهرة والجيزة من 1,200 ج.م.' } },
    modules: (lang, c) => [
      { type: 'head', pad: 28, title: tx(lang, 'A gentle reminder.', 'تذكير بسيط.'), size: 38, lead: tx(lang, `In case your ${c.name[k]} is nearly finished, it’s here whenever you’re ready.`, `لو ${ar} بتاعك قرّب يخلص، هو موجود وقت ما تكوني جاهزة.`) },
      { type: 'rows', items: [{ src: E(`${SLOT[k]}-studio`), tag: c.step[`s${STEPN[k]}`], name: c.name[k], price: c.price[k], cta: tx(lang, 'Reorder', 'اطلبيه تاني'), href: U(lang, `/products/${H[k]}`) }] },
      { type: 'reassure', rows: c.reassure },
      ...foot(c),
    ],
  };
};

// getting started (C family): personalised by the steps she bought ('mine'). One version per step combination that a
// product, set or Stock-Up produces, plus a neutral fallback for other mixed orders (Flow chooses; see P1 variants).
const SETOF = { 'c,s,m,d': 'full', 'c,s,d': 'trio', 'c,s,m': 'night', 's,d': 'cpduo', 'c,s': 'core' };
const SETPHOTO = { full: 'set-full-ritual', trio: 'set-clear-protect-trio', night: 'set-night-ritual', cpduo: 'set-clear-protect-duo', core: 'set-core-duo' };
const getStarted = (id, mine, label) => ({
  id, name: `Getting started · ${label}`, family: 'C routine',
  when: 'The morning after verified delivery (about 9:00 Cairo). Never on fulfilment alone. Flow picks the version from the steps in the order. The delivered order email (sent to everyone) only confirms arrival.',
  copy: {
    en: { subject: mine.length === 4 ? 'Getting started with your full routine' : mine.length === 1 ? `Getting started with your ${short(COPY.en.name[mine[0]])}` : 'Getting started with your routine', preview: mine.join() === 'd' ? 'Apply it last every morning, and reapply during the day.' : 'Morning and evening, in the right order.' },
    ar: { subject: mine.length === 4 ? 'إزاي تبدئي روتينك الكامل' : mine.length === 1 ? `إزاي تستخدمي ${short(COPY.ar.name[mine[0]])}` : 'إزاي تبدئي روتينك', preview: mine.join() === 'd' ? 'حطّيه آخر خطوة كل صبح، وجدّديه خلال اليوم.' : 'الصبح وبالليل، بالترتيب الصح.' },
  },
  modules: (lang, c) => {
    const all = mine.length === 0; // fallback: no highlighting, no "yours"
    const st = (k) => [STEPN[k], all || mine.includes(k) ? short(c.name[k]) : c.step['s' + STEPN[k]], all || mine.includes(k) ? '' : 'other', !all && mine.length < 4 && mine.includes(k)]; // [step, name, 'other', in her order]
    const set = SETOF[mine.join(',')];
    const names = mine.map((k) => short(c.name[k]));
    const others = 4 - mine.length;
    const legend = all ? tx(lang, ' Use the steps you have, in this order.', ' استخدمي الخطوات اللي عندك، بالترتيب ده.')
      : mine.length === 4 ? ''
      : mine.length === 1 ? tx(lang, ` Your ${names[0]} is highlighted. The other steps show where it fits into a complete skincare routine.`, ` ${names[0]} هو الخطوة المميزة هنا، وباقي الخطوات بتوضح مكانه في روتين العناية ببشرتك.`)
      : tx(lang, ` Your ${list(lang, names)} are highlighted. The other ${others === 1 ? 'step shows' : 'steps show'} where they fit into a complete skincare routine.`, ` ${list(lang, names)} ${mine.length === 2 ? 'هما' : 'هم'} الخطوات المميزة هنا، و${others === 1 ? 'الخطوة الباقية بتوضح' : 'باقي الخطوات بتوضح'} مكانهم في روتين العناية ببشرتك.`);
    // photos: the full routine keeps the morning/evening photos; a partial routine shows only what she bought
    const hero = mine.length === 4 || all ? null : set ? SETPHOTO[set] : `${SLOT[mine[0]]}-applied`;
    const cols = [
      { src: hero ? null : E('routine-morning'), alt: tx(lang, 'The morning routine', 'روتين الصبح'), label: c.morning, steps: ['c', 's', 'm', 'd'].map(st) },
      { src: hero ? null : E('routine-evening'), alt: tx(lang, 'The evening routine', 'روتين الليل'), label: c.evening, steps: ['c', 's', 'm'].map(st) },
    ];
    const rows = all ? ['c', 's', 'm', 'd'] : mine;
    return [
      ...(hero ? [{ type: 'photo', src: E(hero), inset: true, pad: 8, alt: set ? c.sets[set] : c.name[mine[0]] }] : []),
      { type: 'head', pad: hero ? 24 : 28, eyebrow: tx(lang, 'Your routine guide', 'دليل روتينك'), rule: '#7DB993', size: 40, title: tx(lang, 'Let’s start your routine.', 'خلّينا نبدأ روتينك.'),
        lead: tx(lang, 'Keep this email to come back to how to use your products, morning and evening.', 'احتفظي بالإيميل ده عشان ترجعي لطريقة استخدام منتجاتك، الصبح وبالليل.') },
      { type: 'ampm2', cols, yours: tx(lang, 'Yours', 'عندك'), note: tx(lang, 'Sunscreen goes on last every morning. Reapply every 2 hours.', 'واقي الشمس آخر خطوة كل صبح. وجدّديه كل ساعتين.') + legend },
      { type: 'steps', pad: 24, h: rows.length === 1 ? tx(lang, 'How to use it', 'طريقة الاستخدام') : tx(lang, 'How to use each one', 'طريقة استخدام كل منتج'), rows: stepRows(c, rows, 'how', true) },
      { type: 'text', p: tx(lang, 'New to a product? Introduce one at a time, and patch test first if your skin is sensitive.', 'أول مرة تستخدمي المنتج؟ ابدئي بمنتج واحد كل مرة، وجرّبيه الأول لو بشرتك حساسة.'), muted: true, size: 15 },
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
      { type: 'head', pad: 28, eyebrow: L[lang].sections.hero.eyebrow, rule: '#89C3C8', title: tx(lang, 'Welcome to Between Two Suns.', `أهلًا بيكي في ${BTS(lang)}`),
        lead: tx(lang, 'Made in Egypt for the days that don’t slow down. Four skincare essentials to cleanse, treat, moisturize and protect — from the first sun to the second.', 'معمولة في مصر لأيامك المليانة حركة. أربع خطوات أساسية لتنظيف بشرتك، والعناية بيها، وترطيبها وحمايتها — من أول شمس لحد تاني شمس.') },
      { type: 'offer', label: tx(lang, 'Your welcome offer', 'هديتنا ليكي'), code: 'WELCOME75', terms: tx(lang, 'EGP 75 off your first order of EGP 800 or more. The button below applies it for you.', 'خصم 75 ج.م على أول طلب ليكي من 800 ج.م أو أكتر. الزرار اللي تحت بيضيف الخصم تلقائيًا.'), button: c.shop, href: U(lang, `/discount/WELCOME75?redirect=${lang === 'ar' ? '/ar' : ''}/collections/all`) },
      { type: 'quote', color: '#7DB993', eyebrow: tx(lang, 'What we believe', 'اللي مؤمنين بيه'), title: tx(lang, 'A routine, not a cabinet.', 'روتين واضح، مش منتجات مالهاش آخر.'), text: tx(lang, L.en.about2.v2_routine_text, L.ar.about2.v2_routine_text.replace('مش كل ما المنتجات تزيد، العناية تبقى أحسن.', 'العناية الأفضل مش معناها منتجات أكتر.')) },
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
      { type: 'head', pad: 28, eyebrow: tx(lang, 'Why Between Two Suns', `ليه ${BTS(lang)}؟`), rule: '#FFA37B', title: tx(lang, 'From the first sun to the second.', 'من أول شمس لحد تاني شمس.'),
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
      { type: 'faq', items: ['skin_type', 'all_four', 'delivery_time', 'cod', 'made'].map((k) => [faq(lang, k).q, fill(faq(lang, k).a, lang)]) },
      { type: 'offer', label: tx(lang, 'Your welcome offer', 'هديتنا ليكي'), code: 'WELCOME75', terms: tx(lang, 'EGP 75 off your first order of EGP 800 or more.', 'خصم 75 ج.م على أول طلب ليكي من 800 ج.م أو أكتر.'), button: c.shop, href: U(lang, `/discount/WELCOME75?redirect=${lang === 'ar' ? '/ar' : ''}/collections/all`) },
      ...foot(c),
    ],
  },
  {
    id: 'P2', name: 'Check-in', family: 'A editorial', when: 'About 8 days after verified delivery, 7 days after P1 (Flow, DECISIONS 448/457).',
    copy: { en: { subject: 'How’s your skin feeling?', preview: 'A quick check-in, and help if you need it.' }, ar: { subject: 'بشرتك عاملة إيه؟', preview: 'سؤال سريع، ومساعدة لو محتاجاها.' } },
    modules: (lang, c) => [
      { type: 'photo', src: E('checkin-hero'), inset: true, pad: 8, alt: '' },
      { type: 'head', pad: 24, title: tx(lang, 'A week in.', 'عدّى أسبوع.'), size: 40, lead: tx(lang, 'How is your routine going? If anything is unclear — the order, the amount, how it feels — reply to this email.', 'روتينك ماشي إزاي؟ لو في أي حاجة مش واضحة — الترتيب، أو الكمية، أو إحساسها على بشرتك — ردّي على الإيميل ده.') },
      { type: 'quote', color: '#FFA37B', eyebrow: tx(lang, 'One habit worth keeping', 'عادة تستاهل تفضل معاكي'), title: tx(lang, 'Sunscreen, last, every\u00a0morning.', 'واقي الشمس، آخر خطوة، كل\u00a0صبح.'), text: tx(lang, 'Reapply every 2 hours.', 'وجدّديه كل ساعتين.') },
      ...foot({ ...c, help: c.help.slice(1) }), // the lead already asks her to reply
    ],
  },
  {
    id: 'RV', name: 'Review request · style guide for Judge.me', family: 'A editorial', when: 'Sent by Judge.me, free plan (owner, 3 Dec): target 14 days after delivery. The free plan can only time from fulfilment, so it is set to fulfilment + 18 days (courier transit 1–5 days). One email per order, no reminder (reminders are paid). This design is the style reference; on the free plan only the body text and global styling can be edited.',
    copy: { en: { subject: 'How’s your skin getting on with Clarity Serum?', preview: 'Your honest feedback helps others find what’s right for their skin.' }, ar: { subject: 'تجربتك مع سيروم كلاريتي عاملة إيه؟', preview: 'تجربتك بتساعد غيرك يختار اللي يناسب بشرته.' } },
    modules: (lang, c) => [
      { type: 'product', pad: 24, step: 2, src: E('serum-studio'), tag: c.step.s2, name: c.name.s },
      { type: 'head', pad: 24, title: tx(lang, `How’s ${short(c.name.s)} working for you?`, `${short(c.name.s)} عامل معاكي إيه؟`), size: 34,
        lead: tx(lang, 'We’d love to hear about your experience. Your honest feedback helps others find what’s right for their skin.', 'يهمنا نسمع رأيك. تجربتك بتساعد غيرك يختار اللي يناسب بشرته.') },
      { type: 'rating', href: '#', note: tx(lang, 'Tap a star to share your experience.', 'اختاري تقييمك وشاركينا تجربتك.') },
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
      { type: 'feature', src: E('set-clear-protect-trio'), tag: tx(lang, 'Your morning essentials', 'أساسيات روتين الصبح'), name: c.sets.trio, line: c.setLine('the-clear-protect-trio'), price: c.price.trio, save: c.save(48), button: tx(lang, 'Shop the Trio', 'تسوّقي الثلاثي'), href: U(lang, '/products/the-clear-protect-trio') },
      { type: 'rows', pad: 24, items: [
        { src: E('set-core-duo'), tag: tx(lang, 'Excess oil & shine', 'للدهون واللمعان'), name: c.sets.core, line: c.setLine('the-core-duo'), price: c.price.core, save: c.save(49), cta: c.shop, href: U(lang, '/products/the-core-duo') },
        { src: E('set-clear-protect-duo'), tag: tx(lang, 'Dark spots & sun', 'للتصبغات والشمس'), name: c.sets.cpduo, line: c.setLine('clear-protect-duo'), price: c.price.cpduo, save: c.save(49), cta: c.shop, href: U(lang, '/products/clear-protect-duo') },
        { src: E('set-full-ritual'), tag: tx(lang, 'The whole routine', 'الروتين كله'), name: c.sets.full, line: c.setLine('the-full-ritual'), price: c.price.full, save: c.save(147), cta: c.shop, href: U(lang, '/products/the-full-ritual') },
      ] },
      { type: 'text', pad: 20, p: tx(lang, 'Free delivery in Cairo & Giza on orders of EGP 1,200 or more, after discounts.', 'التوصيل مجاني للقاهرة والجيزة للطلبات من 1,200 ج.م أو أكتر بعد الخصم.'), muted: true, size: 15, link: c.sets_, linkHref: U(lang, '/pages/sets') },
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
    id: 'C1', name: 'Bag recovery', family: 'D commerce', when: '2 hours after adding to the bag (subscribers). Stops when checkout starts or she orders. Products and the bag link come from Shopify’s abandoned-visit data (abandoned_visit.products_added_to_cart / .url).',
    copy: { en: { subject: 'Your bag, whenever you’re ready', preview: 'Free delivery in Cairo & Giza from EGP 1,200. Pay on arrival if you prefer.' }, ar: { subject: 'سلّتك، وقت ما تكوني جاهزة', preview: 'توصيل مجاني للقاهرة والجيزة من 1,200 ج.م، والدفع عند الاستلام لو تحبي.' } },
    modules: (lang, c) => [
      { type: 'head', pad: 28, title: tx(lang, 'Ready when you are.', 'وقت ما تكوني جاهزة.'), lead: tx(lang, 'Here’s what you picked.', 'دي المنتجات اللي اخترتيها.'), size: 38 },
      { type: 'lines', items: [{ src: E('sunscreen-studio'), name: c.name.d, qty: c.qty }, { src: E('serum-studio'), name: c.name.s, qty: c.qty }] },
      { type: 'text', p: '', button: tx(lang, 'Go to my bag', 'روحي للسلة'), href: '{{CART}}' },
      { type: 'reassure', rows: c.reassure },
      ...foot(c),
    ],
  },
  {
    id: 'K1', name: 'Checkout recovery 1', family: 'D commerce', when: '1 hour after an unfinished checkout. Stops when she orders. Products and the checkout link come from Shopify’s dynamic checkout section.',
    copy: { en: { subject: 'Your order is ready when you are', preview: 'The products you picked are still in your checkout.' }, ar: { subject: 'كمّلي طلبك وقت ما تحبي', preview: 'المنتجات اللي اخترتيها لسه في طلبك.' } },
    modules: (lang, c) => [
      { type: 'head', pad: 28, eyebrow: tx(lang, 'Your checkout', 'إتمام الطلب'), title: tx(lang, 'Still thinking it over?', 'لسه بتفكّري؟'), size: 38,
        lead: tx(lang, 'Take your time. Whenever you’re ready, your checkout is here.', 'خدي وقتك. وقت ما تكوني جاهزة، طلبك هنا.'), button: c.checkout, href: '{{CHECKOUT}}' },
      { type: 'lines', items: [{ src: E('set-full-ritual'), name: c.sets.full, qty: c.qty, price: c.price.full }] },
      { type: 'reassure', rows: c.reassure },
      { type: 'text', p: '', link: tx(lang, 'Return to your checkout', 'ارجعي لطلبك'), linkHref: '{{CHECKOUT}}' },
      ...foot(c),
    ],
  },
  {
    id: 'K2', name: 'Checkout recovery 2 · pay on arrival', family: 'D commerce', when: '24 hours after an unfinished checkout. Stops when she orders.',
    copy: { en: { subject: 'Pay when your order arrives', preview: 'Cash on delivery, with no extra charge.' }, ar: { subject: 'ادفعي لما طلبك يوصلك', preview: 'الدفع عند الاستلام، من غير رسوم إضافية.' } },
    modules: (lang, c) => [
      { type: 'head', pad: 28, title: tx(lang, 'No card needed.', 'مش محتاجة كارت.'), size: 38, lead: tx(lang, 'Choose cash on delivery at checkout and pay when your order reaches you, with no extra charge.', 'اختاري الدفع عند الاستلام وقت إتمام الطلب، وادفعي لما الطلب يوصلك، من غير أي رسوم إضافية.'), button: c.checkout, href: '{{CHECKOUT}}' },
      { type: 'lines', items: [{ src: E('set-full-ritual'), name: c.sets.full, qty: c.qty, price: c.price.full }] },
      { type: 'faq', items: ['delivery_cost', 'delivery_time'].map((k) => [faq(lang, k).q, fill(faq(lang, k).a, lang)]) },
      ...foot(c),
    ],
  },
  {
    id: 'K3', name: 'Checkout recovery 3 · last answers', family: 'D commerce', when: '72 hours after an unfinished checkout. Last reminder for that checkout.',
    copy: { en: { subject: 'A few answers before you decide', preview: 'Returns, ingredients and who to ask.' }, ar: { subject: 'شوية إجابات قبل ما تقرّري', preview: 'الاسترجاع، والمكوّنات، وتسألي مين.' } },
    modules: (lang, c) => [
      { type: 'head', pad: 28, title: tx(lang, 'Questions before you order?', 'عندك أسئلة قبل ما تطلبي؟'), size: 38 },
      { type: 'faq', items: [[faq(lang, 'returns').q, tx(lang, 'You can return unopened products within 14 days of delivery, and we replace or refund damaged, defective or incorrect products at no additional shipping cost to you.', 'تقدري ترجّعي المنتجات اللي متفتحتش خلال 14 يوم من الاستلام، والمنتجات التالفة أو المعيبة أو الغلط بنستبدلها أو نرجّعلك فلوسها من غير أي تكلفة شحن زيادة.')], [faq(lang, 'inci').q, fill(faq(lang, 'inci').a)], [faq(lang, 'sensitive').q, faq(lang, 'sensitive').a]] },
      { type: 'text', p: tx(lang, 'This is our last reminder about this checkout.', 'ده آخر تذكير مننا بالطلب ده.'), muted: true, size: 15, button: c.checkout, href: '{{CHECKOUT}}' },
      ...foot(c),
    ],
  },
  ...'dsmc'.split('').flatMap((k) => [restock1(k), restock2(k)]),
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
    id: 'X1', name: 'A step to complement your routine', family: 'B product', when: '21 days after verified delivery (testing assumption, owner 3 Dec), if her orders don’t include a step. One recommendation by what she bought (variants).',
    copy: { en: { subject: 'A step to complement your routine', preview: 'Made to work with what you already use.' }, ar: { subject: 'خطوة تكمّل روتينك', preview: 'معمولة تشتغل مع اللي بتستخدميه.' } },
    modules: (lang, c) => [
      { type: 'spotlight', step: 4, src: E('complement-sunscreen'), alt: tx(lang, 'Sunscreen on the face in the sun', 'واقي شمس على الوش في الشمس'), eyebrow: tx(lang, 'For your routine', 'لروتينك'), title: tx(lang, 'A step to complement your routine.', 'خطوة تكمّل روتينك.'),
        lead: tx(lang, 'Already have a sunscreen you love? Keep it. If you’re looking for one that feels light and leaves no white cast, this is ours.', 'عندك واقي شمس بتحبيه؟ خليكي عليه. ولو بتدوّري على واحد خفيف ومش بيسيب أثر أبيض، ده بتاعنا.'), chips: c.badges('d'), button: tx(lang, 'See Daily Defense', 'شوفي التفاصيل'), href: U(lang, '/products/daily-defense-sunscreen-spf-50') },
      ...foot(c),
    ],
    variants: [
      ['Serum or cleanser, no sunscreen', 'Daily Defense Sunscreen SPF 50+ (as designed)', 'واقي الشمس ديلي ديفنس ⁦SPF 50+⁩ (زي التصميم)'],
      ['Serum, no moisturizer', 'Cream: “Already have a moisturizer you like? Keep it. If you want hydration without the heavy feel, this is ours.”', 'الكريم: «عندك مرطّب بتحبيه؟ خليكي عليه. ولو عايزة ترطيب من غير إحساس تقيل، ده بتاعنا.»'],
      ['Sunscreen only', 'Serum: “If excess oil or dark spots are on your mind, this is the step we made for them.”', 'السيروم: «لو الدهون الزايدة أو التصبغات شاغلينك، دي الخطوة اللي عملناها ليهم.»'],
      ['Owns all four', 'Not sent', 'مش بيتبعت'],
    ],
  },
  // ═════════ C · ROUTINE GUIDE (by purchase) ═════════
  getStarted('P1', ['c', 's', 'm', 'd'], 'all four steps (Full Ritual, or all four bought)'),
  getStarted('P1s', ['s'], 'Clarity Serum (or Serum Stock-Up)'),
  getStarted('P1c', ['c'], 'Daily Reset Cleanser'),
  getStarted('P1m', ['m'], 'Daily Barrier Moisturizing Cream'),
  getStarted('P1d', ['d'], 'Daily Defense Sunscreen (or SPF Stock-Up)'),
  getStarted('P1-core', ['c', 's'], 'cleanser + serum (The Core Duo)'),
  getStarted('P1-cpduo', ['s', 'd'], 'serum + sunscreen (Clear & Protect Duo)'),
  getStarted('P1-trio', ['c', 's', 'd'], 'cleanser + serum + sunscreen (Clear & Protect Trio)'),
  getStarted('P1-night', ['c', 's', 'm'], 'cleanser + serum + cream (The Night Ritual)'),
  getStarted('P1-mix', [], 'any other mix (no highlighting)'),
];
