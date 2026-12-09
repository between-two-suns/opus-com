// Shopify Flow "Run code" step in `BTS · Delivered · process` (once per order; Flow forbids Run code inside For each):
// picks which P1 (getting started) email to send. The workflow saves the result in the order field bts.p1_version and
// the daily P1 workflow sends by that field.
// Paste this whole file into the Run code step's Code box.
//
// Input (paste into "Input query"):
//   query {
//     order {
//       name
//       updatedAt
//       customer { p1: metafield(namespace: "bts", key: "p1_order") { value } }
//       lineItems {
//         currentQuantity
//         product {
//           c: metafield(namespace: "bts", key: "units_c") { value }
//           s: metafield(namespace: "bts", key: "units_s") { value }
//           m: metafield(namespace: "bts", key: "units_m") { value }
//           d: metafield(namespace: "bts", key: "units_d") { value }
//         }
//       }
//     }
//   }
//
// Output (paste into "Output schema"):
//   type Output {
//     "P1 version: all, s, c, m, d, core, cpduo, trio, night, mix; none = don't send"
//     version: String!
//   }
//
// After sending, the workflow sets the customer field bts.p1_order to {{ order.name }}|{{ order.updatedAt }}.
//
// Steps bought (refunded or removed items don't count) decide the version. Approved rule: once per order, and not
// again within 30 days of her last P1 (a repeat buyer already has the guide). Generated in the repo: tools/flow/.

const VERSIONS = { csmd: 'all', s: 's', c: 'c', m: 'm', d: 'd', cs: 'core', sd: 'cpduo', csd: 'trio', csm: 'night' };

// The order comes from the trigger (input.order) or, in the daily workflow, from the "For each" item
// (input.getOrderDataForeachitem or similar); "now" is the scheduled run time when there is one.
const pickOrder = (input) => input.order || Object.entries(input).find(([k]) => /foreachitem$/i.test(k))?.[1] || {};
const nowOf = (input, o) => Date.parse(input.scheduledAt || '') || Date.parse(o.updatedAt || '') || Date.now();

export default function main(input) {
  const o = pickOrder(input);
  const prev = (o.customer && o.customer.p1 && o.customer.p1.value) || '';
  if (prev) {
    const [name, at] = prev.split('|');
    const now = nowOf(input, o);
    if (name === o.name || now - Date.parse(at) < 30 * 86400000) return { version: 'none' };
  }
  const has = { c: 0, s: 0, m: 0, d: 0 };
  for (const li of o.lineItems || []) {
    const q = Number(li.currentQuantity) || 0;
    if (!q || !li.product) continue;
    for (const k of 'csmd') has[k] += q * (parseInt((li.product[k] && li.product[k].value) || '0', 10) || 0);
  }
  const key = 'csmd'.split('').filter((k) => has[k] > 0).join('');
  return { version: key ? VERSIONS[key] || 'mix' : 'none' };
}
