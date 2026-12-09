// Scenario tests for the cancellation and refund emails (EN + AR), rendered with liquidjs and Shopify-like filters.
// Usage (from tools/): node notifications/build.mjs && node notifications/test.mjs   → prints PASS/FAIL per scenario.
// What it proves: the right sentence for each payment state and cancel reason, the refund state (issued / in progress /
// cash vs original method), only this refund's items, quantities, prices as "EGP 499" / "499 ج.م", the order number
// kept left-to-right in Arabic, and the order link. What it can't prove: which variables Shopify really sends
// (e.g. refund_line_items) — that needs a test order (owner, launch checklist).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Liquid } from 'liquidjs';

const N = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../notifications');
const engine = new Liquid();
engine.registerFilter('money', (v) => `EGP ${(Number(v) / 100).toLocaleString('en-US')}`);
engine.registerFilter('money_without_currency', (v) => (Number(v) / 100).toLocaleString('en-US', { minimumFractionDigits: 2 }));
engine.registerFilter('img_url', (x) => (x && typeof x === 'object' ? x.image : x));
const text = (html) => html.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');

const serum = { title: 'Clarity Serum', quantity: 2, final_line_price: 99800, image: 'serum.jpg' };
const spf = { title: 'Daily Defense Sunscreen SPF 50+', quantity: 1, final_line_price: 49900, image: 'spf.jpg' };
const base = { shop: { name: 'Between Two Suns', email: 'hello@betweentwosuns.co', url: 'https://betweentwosuns.co' }, order_name: '#1042', order_status_url: 'https://betweentwosuns.co/orders/abc',
  subtotal_line_items: [serum, spf], total_price: 149700 };

const S = [
  // ── cancellations ──
  ['cancel · COD not paid · she asked', 'order-cancelled', { financial_status: 'pending', cancel_reason: 'customer' },
    { en: ['as you asked', 'haven’t been charged for this order', 'Clarity Serum', 'Qty: 2', 'EGP 998', 'View your order'], ar: ['بناءً على طلبك', 'مفيش أي مبلغ اتدفع', 'الكمية: 2', '998 ج.م', 'شوفي تفاصيل الطلب'] }, { en: ['refunded', 'Shop'], ar: ['تم رد'] }],
  ['cancel · out of stock (our side)', 'order-cancelled', { financial_status: 'pending', cancel_reason: 'inventory' }, { en: ['has been cancelled.'], ar: ['تم إلغاء طلبك رقم'] }, { en: ['as you asked'], ar: ['بناءً على طلبك'] }],
  ['cancel · fraud flag (reason never shown)', 'order-cancelled', { financial_status: 'voided', cancel_reason: 'fraud' }, { en: ['cancelled before you were charged'], ar: ['الدفع اتلغى'] }, { en: ['fraud', 'as you asked'], ar: ['بناءً على طلبك'] }],
  ['cancel · paid, refund not yet issued', 'order-cancelled', { financial_status: 'paid', cancel_reason: 'customer' }, { en: ['We’ll refund your payment', 'as soon as the refund has been issued'], ar: ['هنرد المبلغ', 'أول ما يتم الرد فعلًا'] }, { en: ['has been refunded'], ar: ['تم رد المبلغ.'] }],
  ['cancel · refunded already', 'order-cancelled', { financial_status: 'refunded', cancel_reason: 'other' }, { en: ['Your payment has been refunded'], ar: ['تم رد المبلغ'] }, {}],
  ['cancel · partly refunded', 'order-cancelled', { financial_status: 'partially_refunded', cancel_reason: 'other' }, { en: ['Part of your payment has been refunded'], ar: ['تم رد جزء من المبلغ'] }, {}],
  ['cancel · card authorised only', 'order-cancelled', { financial_status: 'authorized', cancel_reason: 'declined' }, { en: ['payment hold on your card will be released'], ar: ['المبلغ المحجوز'] }, {}],
  // ── order confirmation with a set (real test order #1001, 9 Dec: The Full Ritual + WELCOME75 + EGP 118) ──
  ['confirmation · set shown as one row, discount once, totals add up', 'order-confirmation', (() => {
    const comp = (id, title, handle, orig, fin) => ({ id, title, quantity: 1, original_line_price: orig, final_line_price: fin, image: `${handle}.jpg`, product: { handle } });
    const cs = [comp(1, 'Daily Reset Cleanser', 'daily-reset-cleanser', 36723, 35101), comp(2, 'Clarity Serum', 'clarity-serum', 45927, 43900),
      comp(3, 'Daily Barrier Moisturizing Cream', 'daily-barrier-moisturizing-cream', 41324, 39500), comp(4, 'Daily Defense Sunscreen SPF 50+', 'daily-defense-sunscreen-spf-50', 45926, 43899)];
    return { subtotal_line_items: cs, line_item_groups: [{ display_title: 'The Full Ritual', image: 'ritual.jpg', variant: { product: { handle: 'the-full-ritual' } }, components: cs }],
      subtotal_price: 162400, total_discounts: 7500, shipping_price: 11800, total_price: 174200, transactions: [{ gateway: 'Cash on Delivery (COD)' }] };
  })(),
    { en: ['The Full Ritual', 'Daily Reset Cleanser Clarity Serum', 'EGP 1,699', 'Subtotal EGP 1,699', 'Discount −EGP 75', 'Shipping EGP 118', 'Total EGP 1,742'],
      ar: ['الروتين الكامل', 'غسول ديلي ريست سيروم كلاريتي', 'المجموع 1,699 ج.م', '75 ج.م', 'الشحن 118 ج.م', 'الإجمالي 1,742 ج.م'] },
    { en: ['351.01', '438.99', 'EGP 1,624', 'EGP 367'], ar: ['351.01', '438.99', '1,624', '367'] }],
  ['confirmation · single products, no set', 'order-confirmation', { subtotal_line_items: [{ ...serum, id: 7, original_line_price: 99800 }, { ...spf, id: 8, original_line_price: 49900 }], line_item_groups: [], subtotal_price: 149700, shipping_price: 0, total_price: 149700 },
    { en: ['Clarity Serum', 'Qty: 2', 'EGP 998', 'EGP 499', 'Subtotal EGP 1,497', 'Free'], ar: ['الكمية: 2', '998 ج.م', 'مجاني'] }, { en: ['Discount'], ar: ['الخصم'] }],
  // ── refunds ──
  ['refund · card, issued, one of two items', 'refund', { amount: 49900, transactions: [{ kind: 'refund', status: 'success', gateway: 'paymob' }], refund_line_items: [{ line_item: spf, quantity: 1 }], line_items_including_zero_quantity: [{ ...serum, refunded_quantity: 0 }, { ...spf, refunded_quantity: 1 }] },
    { en: ['Refund issued', 'A refund of EGP 499 for order #1042 has been issued', 'original payment method', 'Refunded items', 'Daily Defense', 'Qty: 1'], ar: ['تم استرداد المبلغ', 'تم رد مبلغ', '499 ج.م', 'نفس طريقة الدفع', 'المنتجات اللي تم رد قيمتها', '<span dir="ltr">#1042</span>'] }, { en: ['Clarity Serum', 'partial', 'being processed'], ar: ['سيروم كلاريتي', 'جاري'] }],
  ['refund · COD, paid back by InstaPay (manual)', 'refund', { amount: 149700, transactions: [{ kind: 'refund', status: 'success', gateway: 'manual' }], refund_line_items: [{ line_item: serum, quantity: 2 }, { line_item: spf, quantity: 1 }], line_items_including_zero_quantity: [] },
    { en: ['refund method we agreed with you', 'EGP 1,497', 'Qty: 2'], ar: ['بالطريقة المتفق عليها', '1,497 ج.م'] }, { en: ['original payment method'], ar: ['نفس طريقة الدفع'] }],
  ['refund · card, still pending at the provider', 'refund', { amount: 49900, transactions: [{ kind: 'refund', status: 'pending', gateway: 'paymob' }], refund_line_items: [{ line_item: spf, quantity: 1 }] },
    { en: ['Refund in progress', 'is being processed by your payment provider'], ar: ['جاري رد المبلغ', 'بتنفّذ دلوقتي'] }, { en: ['Refund issued', 'has been issued', 'original payment method'], ar: ['تم استرداد المبلغ', 'نفس طريقة الدفع'] }],
  ['refund · second refund on the same order (only this refund’s items)', 'refund', { amount: 99800, transactions: [{ kind: 'refund', status: 'success', gateway: 'paymob' }], refund_line_items: [{ line_item: serum, quantity: 2 }], line_items_including_zero_quantity: [{ ...serum, refunded_quantity: 2 }, { ...spf, refunded_quantity: 1 }] },
    { en: ['Clarity Serum', 'Qty: 2', 'A refund of EGP 998'], ar: ['الكمية: 2'] }, { en: ['Daily Defense', 'partial'], ar: [] }],
  ['refund · delivery fee only (no items)', 'refund', { amount: 10000, transactions: [{ kind: 'refund', status: 'success', gateway: 'paymob' }], refund_line_items: [], line_items_including_zero_quantity: [{ ...serum, refunded_quantity: 0 }] },
    { en: ['EGP 100'], ar: ['100 ج.م'] }, { en: ['Refunded items'], ar: ['المنتجات اللي تم رد قيمتها'] }],
  ['refund · Arabic product name from the handle', 'refund', { amount: 49900, transactions: [{ kind: 'refund', status: 'success', gateway: 'paymob' }], refund_line_items: [{ line_item: { ...spf, product: { handle: 'daily-defense-sunscreen-spf-50' } }, quantity: 1 }] },
    { en: ['Daily Defense Sunscreen SPF 50+'], ar: ['واقي الشمس ديلي ديفنس'] }, { en: ['واقي'], ar: ['Daily Defense'] }],
  ['cancel · Arabic set name from the handle', 'order-cancelled', { financial_status: 'pending', cancel_reason: 'customer', subtotal_line_items: [{ ...serum, title: 'The Core Duo', product: { handle: 'the-core-duo' } }] },
    { en: ['The Core Duo'], ar: ['الثنائي الأساسي'] }, { en: [], ar: ['Core Duo'] }],
  ['refund · fallback when Shopify sends no refund_line_items', 'refund', { amount: 49900, transactions: [{ kind: 'refund', status: 'success', gateway: 'paymob' }], line_items_including_zero_quantity: [{ ...serum, refunded_quantity: 0 }, { ...spf, refunded_quantity: 1 }] },
    { en: ['Refunded items', 'Daily Defense', 'Qty: 1'], ar: ['المنتجات اللي تم رد قيمتها'] }, { en: ['Clarity Serum'], ar: [] }],
];

let pass = 0, fail = 0; const out = [];
for (const [name, file, data, want, not] of S) for (const lang of ['en', 'ar']) {
  const html = await engine.parseAndRender(fs.readFileSync(path.join(N, `${file}.${lang}.liquid`), 'utf8'), { ...base, ...data });
  const body = html + ' ' + text(html);
  const miss = (want[lang] || []).filter((w) => !body.includes(w));
  const extra = (not[lang] || []).filter((w) => text(html).includes(w));
  const links = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]).filter((h) => !h.startsWith('https://betweentwosuns.co'));
  const ok = !miss.length && !extra.length && !links.length;
  ok ? pass++ : fail++;
  out.push(`${ok ? 'PASS' : 'FAIL'}  ${lang.toUpperCase()}  ${name}${miss.length ? `  missing: ${miss.join(' / ')}` : ''}${extra.length ? `  should not show: ${extra.join(' / ')}` : ''}${links.length ? `  odd links: ${links.join(' ')}` : ''}`);
}
console.log(out.join('\n'));
console.log(`\n${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;
