// Branded order emails (DECISIONS 292). One source → six Shopify notification templates:
//   order confirmation, shipping confirmation, delivered × English (the template) and Arabic (its translation).
// Output: notifications/<email>.<lang>.liquid (paste into Shopify admin, see notifications/README.md)
// and, with --preview, rendered previews with a sample order in tools/notifications/preview/.
// Usage:  node notifications/build.mjs [--preview]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(HERE, '../../notifications');

// Brand (theme settings): ink, the four step colours, the light surface.
const C = { ink: '#20233A', muted: '#565A6D', line: '#E6E7EA', paper: '#F4F5F6', s1: '#7DB993', s2: '#89C3C8', s3: '#D7A6DA', s4: '#FFA37B', ok: '#146C43' };

const T = {
  en: {
    dir: 'ltr', align: 'left', font: "Figtree, 'Helvetica Neue', Helvetica, Arial, sans-serif", display: "Antonio, 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif", caps: 'uppercase',
    tagline: 'fresh skin. always.', made: 'Made in Egypt',
    order: 'Order', view: 'View your order', seeOrder: 'View your order', track: 'Track your order', account: 'Your routine and reorders',
    subtotal: 'Subtotal', discount: 'Discount', shipLabel: 'Shipping', free: 'Free', total: 'Total', qty: 'Qty', to: 'Delivering to',
    cod: 'Paying cash on delivery: please have {{ total_price | money }} ready when it arrives.',
    routineH: 'How to start', am: 'Morning', pm: 'Evening',
    amSteps: 'Cleanse → Treat → Moisturize → Protect', pmSteps: 'Cleanse → Treat → Moisturize', spf: 'Sunscreen is the last step, every morning.',
    help: 'Questions? Just reply to this email, or write to {{ shop.email }}.',
    confirmation: { pre: "We'll email you again as soon as it ships.", title: "We've got your order",
      text: "Thanks{% if customer.first_name %}, {{ customer.first_name }}{% endif %}. We're getting your order ready and we'll email you as soon as it ships." },
    shipping: { pre: 'Track it any time from the button inside.', title: 'Your order is on its way', text: 'Your order {{ order_name }} has left us. Track it any time below.' },
    delivered: { pre: 'Plus the order to use your products in.', title: "It's arrived", text: 'Order {{ order_name }} has been delivered. Here’s the order to use your products in.' },
    cancelled: { pre: 'The details are inside.', title: 'Order cancelled', text: "Order {{ order_name }} has been cancelled{% if cancel_reason == 'customer' %}, as you asked{% endif %}." },
    refund: { pre: 'An update on your refund.', title: '{% if bts_pending %}Refund in progress{% else %}Refund issued{% endif %}', text: '{% if bts_pending %}Your refund of {{ amount | money }} for order {{ order_name }} is being processed by your payment provider.{% else %}A refund of {{ amount | money }} for order {{ order_name }} has been issued.{% endif %}' },
    shop: 'View your order', helpFirst: 'If you have any questions about your order, reply to this email and we’ll help.', items: 'Items in this order', refunded: 'Refunded items', refundedQty: 'Qty',
    payPartial: 'Part of your payment has been refunded. We’ll email you as soon as any remaining refund is issued.',
    payHold: 'You haven’t been charged; the payment hold on your card will be released.',
    payNone: 'You haven’t been charged for this order, so there’s nothing to pay.',
    payVoid: 'The payment was cancelled before you were charged.',
    payRefunded: 'Your payment has been refunded. Your bank or payment provider may take a few business days to show it.',
    payPaid: 'We’ll refund your payment to your original payment method and email you as soon as the refund has been issued.',
    refundCash: 'It was issued using the refund method we agreed with you.',
    refundCard: 'It’s been returned to your original payment method. Your bank or card provider may take a few business days to show it.',
  },
  ar: {
    dir: 'rtl', align: 'right', font: "Alexandria, Tahoma, 'Segoe UI', Arial, sans-serif", display: "Alexandria, Tahoma, 'Segoe UI', Arial, sans-serif", caps: 'none',
    tagline: 'بشرة منتعشة. دايمًا.', made: 'صناعة مصرية',
    order: 'طلب', view: 'تابعي طلبك', seeOrder: 'شوفي طلبك', track: 'تابعي الشحنة', account: 'روتينك وإعادة الطلب',
    subtotal: 'المجموع', discount: 'الخصم', shipLabel: 'الشحن', free: 'مجاني', total: 'الإجمالي', qty: 'الكمية', to: 'التوصيل إلى',
    cod: 'الدفع عند الاستلام: ياريت تجهّزي {{ total_price | money }} وقت الاستلام.',
    routineH: 'ترتيب الروتين', am: 'الصبح', pm: 'بالليل',
    amSteps: 'تنظيف ← عناية ← ترطيب ← حماية', pmSteps: 'تنظيف ← عناية ← ترطيب', spf: 'واقي الشمس آخر خطوة كل صبح.',
    help: 'عندك سؤال؟ ردّي على الإيميل ده ويوصلنا على طول، أو ابعتيلنا على {{ shop.email }}.',
    confirmation: { pre: 'هنبعتلك إيميل تاني أول ما يتشحن.', title: 'استلمنا طلبك',
      text: 'شكرًا{% if customer.first_name %} يا {{ customer.first_name }}{% endif %}. بنجهّز طلبك دلوقتي، وهنبعتلك إيميل أول ما يتشحن.' },
    shipping: { pre: 'تقدري تتابعيه من الزرار جوه في أي وقت.', title: 'طلبك في الطريق', text: 'طلبك {{ order_name }} خرج من عندنا. تقدري تتابعيه من هنا في أي وقت.' },
    delivered: { pre: 'ومعاه ترتيب استخدام منتجاتك.', title: 'طلبك وصل', text: 'طلبك {{ order_name }} اتسلّم. وده ترتيب استخدام منتجاتك.' },
    cancelled: { pre: 'التفاصيل جوه الإيميل.', title: 'تم إلغاء الطلب', text: "تم إلغاء طلبك رقم {{ order_name }}{% if cancel_reason == 'customer' %} بناءً على طلبك{% endif %}." },
    refund: { pre: 'تحديث بخصوص استرداد المبلغ.', title: '{% if bts_pending %}جاري رد المبلغ{% else %}تم استرداد المبلغ{% endif %}', text: '{% if bts_pending %}جهة الدفع بتنفّذ دلوقتي رد مبلغ {{ amount | money }} عن طلبك رقم {{ order_name }}.{% else %}تم رد مبلغ {{ amount | money }} عن طلبك رقم {{ order_name }}.{% endif %}' },
    shop: 'شوفي تفاصيل الطلب', helpFirst: 'لو عندك أي استفسار بخصوص طلبك، ردّي على الإيميل ده وهنساعدك.', items: 'منتجات الطلب', refunded: 'المنتجات اللي تم رد قيمتها', refundedQty: 'الكمية',
    payNone: 'مفيش أي مبلغ اتدفع على الطلب ده، فمش مطلوب منك تدفعي حاجة.',
    payVoid: 'الدفع اتلغى قبل ما يتخصم منك أي مبلغ.',
    payRefunded: 'تم رد المبلغ. البنك أو جهة الدفع ممكن تاخد كام يوم عمل عشان يظهر.',
    payPartial: 'تم رد جزء من المبلغ، وهنبعتلك إيميل أول ما يتم رد أي مبلغ متبقّي.',
    payHold: 'مفيش أي مبلغ اتخصم منك، والمبلغ المحجوز على الكارت هيتلغى.',
    payPaid: 'هنرد المبلغ على نفس طريقة الدفع، وهنبعتلك إيميل أول ما يتم الرد فعلًا.',
    refundCash: 'تم رد المبلغ بالطريقة المتفق عليها.',
    refundCard: 'تم الرد على نفس طريقة الدفع اللي استخدمتيها. البنك أو جهة الدفع ممكن تاخد كام يوم عمل عشان يظهر.',
  },
};

const bar = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr>${[C.s1, C.s2, C.s3, C.s4].map((c) => `<td height="6" style="height:6px;line-height:6px;font-size:0;background:${c}">&nbsp;</td>`).join('')}</tr></table>`;
const button = (t, href, label) => `<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:24px 0 0"><tr><td style="border-radius:999px;background:${C.ink}"><a href="${href}" style="display:inline-block;padding:15px 28px;font-family:${t.font};font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:999px">${label}</a></td></tr></table>`;
const dot = (c) => `<span style="display:inline-block;width:10px;height:10px;border-radius:5px;background:${c};vertical-align:middle"></span>`;

const routine = (t, strong) => `
<tr><td style="padding:${strong ? '8px' : '32px'} 24px 0">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background:${C.paper};border-radius:18px"><tr><td style="padding:22px 24px">
    <p style="margin:0 0 14px;font-family:${t.font};font-size:12px;font-weight:700;letter-spacing:${t.caps === 'none' ? '0' : '.14em'};text-transform:${t.caps};color:${C.muted}">${t.routineH}</p>
    <p style="margin:0 0 6px;font-family:${t.font};font-size:16px;line-height:1.5;color:${C.ink}">${dot(C.s1)} ${dot(C.s2)} ${dot(C.s3)} ${dot(C.s4)}&nbsp;&nbsp;<strong>${t.am}:</strong> ${t.amSteps}</p>
    <p style="margin:0 0 12px;font-family:${t.font};font-size:16px;line-height:1.5;color:${C.ink}">${dot(C.s1)} ${dot(C.s2)} ${dot(C.s3)} <span style="display:inline-block;width:10px"></span>&nbsp;&nbsp;<strong>${t.pm}:</strong> ${t.pmSteps}</p>
    <p style="margin:0;font-family:${t.font};font-size:14px;line-height:1.5;color:${C.muted}">${t.spf}</p>
  </td></tr></table>
</td></tr>`;

// Arabic product names (store's approved Arabic titles), chosen by product handle; any other product keeps its order title.
const AR_NAMES = { 'daily-reset-cleanser': 'غسول ديلي ريست', 'clarity-serum': 'سيروم كلاريتي', 'daily-barrier-moisturizing-cream': 'كريم ديلي باريير المرطّب',
  'daily-defense-sunscreen-spf-50': 'واقي الشمس ديلي ديفنس ⁦SPF 50+⁩', 'the-full-ritual': 'الروتين الكامل', 'the-clear-protect-trio': 'ثلاثي الصفاء والحماية',
  'the-night-ritual': 'روتين الليل', 'clear-protect-duo': 'ثنائي الصفاء والحماية', 'the-core-duo': 'الثنائي الأساسي', 'spf-stock-up': 'عبوتين واقي شمس', 'serum-stock-up': 'عبوتين سيروم' };
const nm = (t, v) => (t.dir !== 'rtl' ? `{{ ${v}.title | replace: 'SPF 50+', 'SPF 50+' }}`
  : `{% case ${v}.product.handle %}${Object.entries(AR_NAMES).map(([h, n]) => `{% when '${h}' %}${n}`).join('')}{% else %}{{ ${v}.title | replace: 'SPF 50+', 'SPF 50+' }}{% endcase %}`);
// Line items: order confirmation loops the order's lines; shipping/delivered loop what was in this fulfillment.
const thumb = (v) => `{% if ${v} %}<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr><td width="60" height="80" align="center" valign="middle" style="width:60px;height:80px;border-radius:12px;background:${C.paper};text-align:center"><img src="{{ ${v} | img_url: '160x160' }}" height="68" alt="" style="display:inline-block;height:68px;width:auto;max-width:52px;border:0"></td></tr></table>{% endif %}`;
const nameCell = (t, inner) => `<td valign="middle" style="padding:${t.dir === 'rtl' ? '12px 12px 12px 0' : '12px 0 12px 12px'};font-family:${t.font};font-size:15px;line-height:1.4;color:${C.ink}">${inner}</td>`;
const priceCell = (t, v) => `<td valign="middle" style="padding:12px 0;font-family:${t.font};font-size:15px;font-weight:700;color:${C.ink};text-align:${t.dir === 'rtl' ? 'left' : 'right'};white-space:nowrap">{{ ${v} | money }}</td>`;
const qtyLine = (t, q) => `<br><span style="font-size:13px;color:${C.muted}">${t.qty}: ${q}</span>`;
// Line items. Order confirmation: single products, then each set (Shopify bundle) as ONE row with the set's name,
// photo and full price, and its products listed under it. Prices are before discounts (original_line_price), so the
// rows add up to the subtotal and the discount shows once, in the totals (DECISIONS 451). Shipping/delivered list
// what was in this fulfillment (the products in the box), without prices.
const items = (t, kind) => {
  const rowOpen = `<tr style="border-bottom:1px solid ${C.line}"><td width="72" valign="middle" style="padding:12px 0;width:72px">`;
  if (kind === 'confirmation') return `
<tr><td style="padding:28px 24px 0">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">
    {% for group in line_item_groups %}{% assign bts_gp = 0 %}{% for c in group.components %}{% assign bts_cp = c.original_line_price | default: c.final_line_price %}{% assign bts_gp = bts_gp | plus: bts_cp %}{% endfor %}
    ${rowOpen}${thumb('group.image').replace('height="68" alt="" style="display:inline-block;height:68px;width:auto;max-width:52px', 'width="52" alt="" style="display:inline-block;width:52px;height:auto;max-height:68px')}</td>${nameCell(t, `<strong>${t.dir === 'rtl' ? `{% case group.variant.product.handle %}${Object.entries(AR_NAMES).map(([h, n]) => `{% when '${h}' %}${n}`).join('')}{% else %}{{ group.display_title }}{% endcase %}` : '{{ group.display_title }}'}</strong><br><span style="font-size:13px;color:${C.muted}">{% for c in group.components %}${nm(t, 'c')}{% if c.quantity > 1 %} ×{{ c.quantity }}{% endif %}{% unless forloop.last %}<br>{% endunless %}{% endfor %}</span>`)}${priceCell(t, 'bts_gp')}</tr>
    {% endfor %}
    {% assign bts_in_set = ',' %}{% for group in line_item_groups %}{% for c in group.components %}{% assign bts_in_set = bts_in_set | append: c.id | append: ',' %}{% endfor %}{% endfor %}
    {% for line in subtotal_line_items %}{% assign bts_key = ',' | append: line.id | append: ',' %}{% unless line_item_groups.size > 0 and bts_in_set contains bts_key %}{% assign bts_lp = line.original_line_price | default: line.final_line_price %}
    ${rowOpen}${thumb('line.image').replace("{{ line.image | img_url", "{{ line | img_url")}</td>${nameCell(t, `<strong>${nm(t, 'line')}</strong>${qtyLine(t, '{{ line.quantity }}')}`)}${priceCell(t, 'bts_lp')}</tr>
    {% endunless %}{% endfor %}
  </table>
</td></tr>`;
  return `
<tr><td style="padding:28px 24px 0">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">
    {% assign bts_seen = ',' %}{% for f in fulfillment.fulfillment_line_items %}{% assign line = f.line_item %}{% assign bts_k = ',' | append: line.variant_id | append: ',' %}{% unless bts_seen contains bts_k %}{% assign bts_seen = bts_seen | append: line.variant_id | append: ',' %}{% assign bts_q = 0 %}{% for f2 in fulfillment.fulfillment_line_items %}{% if f2.line_item.variant_id == line.variant_id %}{% assign bts_q = bts_q | plus: f2.quantity %}{% endif %}{% endfor %}
    ${rowOpen}${thumb('line.image').replace("{{ line.image | img_url", "{{ line | img_url")}</td>${nameCell(t, `<strong>${nm(t, 'line')}</strong>${qtyLine(t, '{{ bts_q }}')}`)}</tr>
    {% endunless %}{% endfor %}
  </table>
</td></tr>`;
};

const refundItems = (t) => `{% assign bts_any = false %}{% for line in line_items_including_zero_quantity %}{% if line.refunded_quantity > 0 %}{% assign bts_any = true %}{% endif %}{% endfor %}
{% if refund_line_items.size > 0 or bts_any %}
<tr><td style="padding:28px 24px 0">
  <p style="margin:0 0 4px;font-family:${t.font};font-size:12px;font-weight:700;letter-spacing:${t.caps === 'none' ? '0' : '.14em'};text-transform:${t.caps};color:${C.muted}">${t.refunded}</p>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">
    {% if refund_line_items.size > 0 %}{% for line in refund_line_items %}
    <tr style="border-bottom:1px solid ${C.line}">
      <td width="72" valign="middle" style="padding:12px 0;width:72px">{% if line.line_item.image %}<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr><td width="60" height="80" align="center" valign="middle" style="width:60px;height:80px;border-radius:12px;background:${C.paper};text-align:center"><img src="{{ line.line_item | img_url: '160x160' }}" height="68" alt="" style="display:inline-block;height:68px;width:auto;max-width:52px;border:0"></td></tr></table>{% endif %}</td>
      <td valign="middle" style="padding:${t.dir === 'rtl' ? '12px 12px 12px 0' : '12px 0 12px 12px'};font-family:${t.font};font-size:15px;line-height:1.4;color:${C.ink}"><strong>${nm(t, 'line.line_item')}</strong><br><span style="font-size:13px;color:${C.muted}">${t.refundedQty}: {{ line.quantity }}</span></td>
    </tr>
    {% endfor %}{% else %}{% for line in line_items_including_zero_quantity %}{% if line.refunded_quantity > 0 %}
    <tr style="border-bottom:1px solid ${C.line}">
      <td width="72" valign="middle" style="padding:12px 0;width:72px">{% if line.image %}<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr><td width="60" height="80" align="center" valign="middle" style="width:60px;height:80px;border-radius:12px;background:${C.paper};text-align:center"><img src="{{ line | img_url: '160x160' }}" height="68" alt="" style="display:inline-block;height:68px;width:auto;max-width:52px;border:0"></td></tr></table>{% endif %}</td>
      <td valign="middle" style="padding:${t.dir === 'rtl' ? '12px 12px 12px 0' : '12px 0 12px 12px'};font-family:${t.font};font-size:15px;line-height:1.4;color:${C.ink}"><strong>${nm(t, 'line')}</strong><br><span style="font-size:13px;color:${C.muted}">${t.refundedQty}: {{ line.refunded_quantity }}</span></td>
    </tr>
    {% endif %}{% endfor %}{% endif %}
  </table>
</td></tr>{% endif %}`;

const row = (t, label, value, bold) => `<tr><td style="padding:4px 0;font-family:${t.font};font-size:${bold ? 17 : 15}px;${bold ? 'font-weight:800;' : ''}color:${bold ? C.ink : C.muted}">${label}</td><td style="padding:4px 0;font-family:${t.font};font-size:${bold ? 17 : 15}px;font-weight:${bold ? 800 : 600};color:${C.ink};text-align:${t.dir === 'rtl' ? 'left' : 'right'};white-space:nowrap">${value}</td></tr>`;
const totals = (t) => `
<tr><td style="padding:16px 24px 0">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">
    {% assign bts_orig = 0 %}{% for line in subtotal_line_items %}{% assign bts_lp = line.original_line_price | default: line.final_line_price %}{% assign bts_orig = bts_orig | plus: bts_lp %}{% endfor %}{% assign bts_disc = bts_orig | minus: subtotal_price %}
    ${row(t, t.subtotal, '{{ bts_orig | money }}')}
    {% if bts_disc > 0 %}${row(t, t.discount, `<span style="color:${C.ok}">−{{ bts_disc | money }}</span>`)}{% endif %}
    ${row(t, t.shipLabel, `{% if shipping_price == 0 %}<span style="color:${C.ok}">${t.free}</span>{% else %}{{ shipping_price | money }}{% endif %}`)}
    <tr><td colspan="2" style="padding-top:8px;border-top:1px solid ${C.line};font-size:0;line-height:0">&nbsp;</td></tr>
    ${row(t, t.total, '{{ total_price | money }}', true)}
  </table>
</td></tr>`;

const cod = (t, kind) => kind === 'confirmation'
  ? `{% assign bts_cod = false %}{% for tr in transactions %}{% assign g = tr.gateway | downcase %}{% if g contains 'cash' %}{% assign bts_cod = true %}{% endif %}{% endfor %}
{% if bts_cod %}<tr><td style="padding:16px 24px 0"><p style="margin:0;padding:14px 18px;border-radius:14px;background:#FFF1E8;font-family:${t.font};font-size:15px;line-height:1.5;color:${C.ink}">${t.cod}</p></td></tr>{% endif %}`
  : ''; // shipping and delivered emails don't receive the payment status, so the reminder lives in the confirmation only

// each address line keeps its own direction (an English street in an Arabic email, or the reverse)
const address = (t) => `{% if shipping_address %}<tr><td style="padding:24px 24px 0;font-family:${t.font};font-size:14px;line-height:1.55;color:${C.muted}"><strong style="color:${C.ink}">${t.to}</strong><br><span dir="auto">{{ shipping_address.name }}</span><br><span dir="auto">{{ shipping_address.address1 }}{% if shipping_address.address2 != blank %}, {{ shipping_address.address2 }}{% endif %}</span><br><span dir="auto">{{ shipping_address.city }}{% if shipping_address.province != blank %}, {{ shipping_address.province }}{% endif %}</span></td></tr>{% endif %}`;

function email(kind, lang) {
  const t = T[lang]; const k = t[kind];
  const cta = kind === 'confirmation' ? button(t, '{{ order_status_url }}', t.view)
    : kind === 'shipping' ? `{% if fulfillment.tracking_urls.size > 0 %}${button(t, '{{ fulfillment.tracking_urls.first }}', t.track)}{% else %}${button(t, '{{ order_status_url }}', t.track)}{% endif %}`
    : kind === 'cancelled' || kind === 'refund' ? `<p style="margin:18px 0 0;font-family:${t.font};font-size:16px;line-height:1.6;color:${C.ink}">${t.helpFirst}</p><p style="margin:12px 0 0;font-family:${t.font};font-size:15px;font-weight:700"><a href="{{ order_status_url }}" style="color:${C.ink};text-decoration:underline">${t.shop}</a></p>`
    : button(t, '{{ order_status_url }}', t.seeOrder); // delivered (owner 3 Dec: "View your order" / «شوفي طلبك»)
  const note = (s) => `<tr><td style="padding:24px 24px 0"><p style="margin:0;padding:16px 18px;border-radius:14px;background:${C.paper};font-family:${t.font};font-size:15px;line-height:1.6;color:${C.ink}">${s}</p></td></tr>`;
  const body = kind === 'cancelled'
    ? `{% if financial_status == 'refunded' %}${note(t.payRefunded)}{% elsif financial_status == 'partially_refunded' %}${note(t.payPartial)}{% elsif financial_status == 'voided' %}${note(t.payVoid)}{% elsif financial_status == 'authorized' %}${note(t.payHold)}{% elsif financial_status == 'paid' or financial_status == 'partially_paid' %}${note(t.payPaid)}{% else %}${note(t.payNone)}{% endif %}` + items(t, 'confirmation')
    : kind === 'refund'
    ? `{% assign bts_cash = false %}{% for tr in transactions %}{% assign g = tr.gateway | downcase %}{% if g contains 'cash' or g contains 'manual' or tr.manually_recorded_refund? %}{% assign bts_cash = true %}{% endif %}{% endfor %}{% if bts_pending %}{% elsif bts_cash %}${note(t.refundCash)}{% else %}${note(t.refundCard)}{% endif %}` + refundItems(t)
    : kind === 'delivered'
    ? items(t, kind) + routine(t, false) // what arrived first; the order to use it in stays short (the getting-started email, P1, has the full guide for subscribers)
    : items(t, kind) + (kind === 'confirmation' ? totals(t) : '') + cod(t, kind) + (kind === 'confirmation' ? address(t) : '') + routine(t, false);
  const pre = kind === 'refund' ? `{% assign bts_pending = false %}{% for tr in transactions %}{% if tr.kind == 'refund' and tr.status == 'pending' %}{% assign bts_pending = true %}{% endif %}{% endfor %}` : '';
  return `{%- comment -%} Between Two Suns · ${kind} · ${lang === 'en' ? 'English (the template)' : 'Arabic (paste as the Arabic translation)'} · generated by tools/notifications/build.mjs (DECISIONS 292): edit there, not here. {%- endcomment -%}${pre}
<!doctype html>
<html lang="${lang}" dir="${t.dir}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only">
<title>${k.title}</title>
<style>:root{color-scheme:light only;supported-color-schemes:light only} @media (max-width:620px){ .bts-wrap{width:100%!important} .bts-title{font-size:44px!important} }</style>
</head>
<body style="margin:0;padding:0;background:#ffffff">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${k.pre}${'&#847;&zwnj;&nbsp;'.repeat(60)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background:#ffffff"><tr><td align="center" style="padding:0">
<table role="presentation" class="bts-wrap" width="600" cellpadding="0" cellspacing="0" dir="${t.dir}" style="border-collapse:collapse;width:600px;max-width:600px;text-align:${t.align}">
<tr><td>${bar}</td></tr>
<tr><td align="center" style="padding:20px 24px 4px">{% if shop.email_logo_url %}<img src="{{ shop.email_logo_url }}" width="{{ shop.email_logo_width | default: 120 }}" alt="{{ shop.name }}" style="display:block;height:auto;border:0">{% else %}<span style="font-family:${T.en.display};font-size:28px;font-weight:800;letter-spacing:.02em;line-height:.9;color:${C.ink};text-transform:uppercase">Between<br>Two Suns</span>{% endif %}</td></tr>
<tr><td class="bts-pad" style="padding:18px 24px 0">
  <h1 ${kind === 'cancelled' || kind === 'refund' ? '' : 'class="bts-title" '}style="margin:0;font-family:${t.display};font-size:${kind === 'cancelled' || kind === 'refund' ? (t.dir === 'rtl' ? 30 : 38) : t.dir === 'rtl' ? 40 : 54}px;line-height:${t.dir === 'rtl' ? '1.3' : '.95'};font-weight:${t.dir === 'rtl' ? 800 : 700};letter-spacing:0;text-transform:${t.caps};color:${C.ink}">${k.title}</h1>
  <p style="margin:16px 0 0;font-family:${t.font};font-size:17px;line-height:1.55;color:${C.ink}">${k.text}</p>
  ${kind !== 'confirmation' ? '' : `<p style="margin:12px 0 0;font-family:${t.font};font-size:14px;color:${C.muted}">${t.order} {{ order_name }}</p>`}
  ${cta}
</td></tr>
${body}
${kind === 'cancelled' || kind === 'refund' ? '' : `<tr><td style="padding:32px 24px 0;font-family:${t.font};font-size:14px;line-height:1.6;color:${C.muted}">${t.help}</td></tr>`}
<tr><td style="padding:32px 24px 40px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border-top:1px solid ${C.line}"><tr><td style="padding-top:20px;font-family:${t.font};font-size:13px;line-height:1.6;color:${C.muted}"><strong style="color:${C.ink}">${t.tagline}</strong><br><span dir="ltr" style="white-space:nowrap;unicode-bidi:isolate">Between Two Suns</span> · <span style="white-space:nowrap">${t.made}</span></td></tr></table></td></tr>
<tr><td>${bar}</td></tr>
</table>
</td></tr></table>
</body>
</html>
`;
}

// Arabic: order numbers and amounts stay left-to-right inside the Arabic text ("#1042", "−EGP 75", not "1042#", "EGP 75−")
const isolate = (html) => html.replace(/\{\{ order_name \}\}/g, '<span dir="ltr">{{ order_name }}</span>');
// Prices as the site shows them ("EGP 1,699", Arabic "1,699 ج.م"), not the store's email format ("LE 1,699.00")
const amount = (v) => `{{ ${v} | money_without_currency | remove: '.00' }}`;
const prices = (html, lang) => html.replace(/(−?)\{\{ ([a-z_.]+) \| money \}\}/g, (m, minus, v) => lang === 'ar'
  ? `<span dir="rtl" style="unicode-bidi:isolate">${minus ? '<span dir="ltr">−</span>' : ''}${amount(v)} ج.م</span>`
  : `${minus}EGP ${amount(v)}`);
// Arabic: dir="rtl" alone can be dropped on the way to the inbox (seen in Gmail's iPhone app, 9 Dec), which leaves the
// text right-aligned but laid out left to right. Every block also carries direction in its inline style.
const hardenRtl = (html) => html.split(/(<[^>]+>)/).map((part) => {
  const m = part.match(/^<(p|td|th|h1|h2|h3|div|table)\b/);
  if (!m || /style="[^"]*direction:/.test(part)) return part;
  const ltr = /\sdir="ltr"/.test(part);
  const out = /\sdir="/.test(part) ? part : part.replace(/^<(\w+)/, '<$1 dir="rtl"');
  return /\sstyle="/.test(out) ? out.replace(/\sstyle="/, ` style="direction:${ltr ? 'ltr' : 'rtl'};`) : out.replace(/^<(\w+)/, `<$1 style="direction:${ltr ? 'ltr' : 'rtl'}"`);
}).join('');
fs.mkdirSync(OUT, { recursive: true });
const NAMES = { confirmation: 'order-confirmation', shipping: 'shipping-confirmation', delivered: 'delivered', cancelled: 'order-cancelled', refund: 'refund' };
// Arabic files are installed through the API (translationsRegister), so invisible characters become visible entities:
// same rendering, nothing hidden to get wrong when the body is sent (DECISIONS 454).
const visible = (html) => html.replaceAll('\u2066', '&#8294;').replaceAll('\u2069', '&#8297;').replaceAll('\u00a0', '&nbsp;');
for (const kind of Object.keys(NAMES)) for (const lang of ['en', 'ar']) fs.writeFileSync(path.join(OUT, `${NAMES[kind]}.${lang}.liquid`), lang === 'ar' ? visible(hardenRtl(prices(isolate(email(kind, lang)), lang))) : prices(email(kind, lang), lang));
console.log('wrote', fs.readdirSync(OUT).filter((f) => f.endsWith('.liquid')).length, 'templates to', OUT);

// --preview: render each template with a sample order (Liquid + Shopify's notification filters, stubbed)
if (process.argv.includes('--preview')) {
  const { Liquid } = await import('liquidjs');
  const engine = new Liquid();
  engine.registerFilter('money', (v) => `EGP ${(Number(v) / 100).toLocaleString('en-US')}`);
  engine.registerFilter('money_without_currency', (v) => (Number(v) / 100).toLocaleString('en-US', { minimumFractionDigits: 2 }));
  engine.registerFilter('img_url', (x) => (x && typeof x === 'object' ? x.image : x)); // Shopify takes the line item
  const PV = path.join(HERE, 'preview'); fs.mkdirSync(PV, { recursive: true });
  // sample photos come from the local preview server (node preview/server.js)
  const IMG = process.env.IMG_BASE || 'http://localhost:4321/img';
  // like the real test order #1001: a set (Shopify bundle → its 4 products as lines, grouped) plus a single product
  const P = (id, title, handle, orig, fin, img) => ({ id, title, product: { handle }, variant_id: 4000 + handle.length, quantity: 1, original_line_price: orig, final_line_price: fin, image: `${IMG}/${img}?width=160` });
  const set = [P(1, 'Daily Reset Cleanser', 'daily-reset-cleanser', 36723, 35101, 'bts-daily-reset-cleanser-front.png'), P(2, 'Clarity Serum', 'clarity-serum', 45927, 43900, 'bts-clarity-serum-front.png'),
    P(3, 'Daily Barrier Moisturizing Cream', 'daily-barrier-moisturizing-cream', 41324, 39500, 'bts-daily-barrier-moisturizing-cream-front.png'), P(4, 'Daily Defense Sunscreen SPF 50+', 'daily-defense-sunscreen-spf-50', 45926, 43899, 'bts-daily-defense-sunscreen-spf-50-front.png')];
  const lines = [...set, P(5, 'Clarity Serum', 'clarity-serum', 49900, 49900, 'bts-clarity-serum-front.png')];
  const groups = [{ display_title: 'The Full Ritual', image: `${IMG}/bts-the-full-ritual.jpg?width=160`, variant: { product: { handle: 'the-full-ritual' } }, components: set }];
  const data = {
    shop: { name: 'Between Two Suns', email: 'hello@betweentwosuns.co', url: 'https://betweentwosuns.co', email_logo_url: process.env.LOGO || '' },
    customer: { first_name: 'Nour' }, order_name: '#1042', order_status_url: '#',
    subtotal_line_items: lines, line_item_groups: groups, subtotal_price: 212300, total_discounts: 7500, shipping_price: 0, total_price: 212300,
    transactions: [{ gateway: 'Cash on Delivery (COD)' }], financial_status: 'pending',
    shipping_address: { name: 'Nour Hassan', address1: '12 Street 90', address2: 'Apartment 4', city: 'New Cairo', province: 'Cairo' },
    fulfillment: { fulfillment_line_items: lines.map((l) => ({ line_item: l, quantity: l.quantity })), tracking_urls: ['#'] },
    cancel_reason: 'customer', amount: 49900, line_items_including_zero_quantity: [{ ...lines[0], refunded_quantity: 0 }, { ...lines[1], refunded_quantity: 1 }],
  };
  for (const f of fs.readdirSync(OUT).filter((x) => x.endsWith('.liquid'))) {
    const html = await engine.parseAndRender(fs.readFileSync(path.join(OUT, f), 'utf8'), data);
    fs.writeFileSync(path.join(PV, f.replace('.liquid', '.html')), html);
  }
  console.log('previews in', PV);
}
