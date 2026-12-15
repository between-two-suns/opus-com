// Shopify Flow "Run code" step in `BTS · Delivered · process` (once per order): new estimated restock dates for this
// customer.
// Paste this whole file into the Run code step's Code box.
//
// Input (paste into "Input query"):
//   query {
//     shop { useDays: metafield(namespace: "bts", key: "use_days") { value } }
//     order {            (daily workflow: the For each item instead of order)
//       updatedAt
//       deliveredAt: metafield(namespace: "bts", key: "delivered_at") { value }
//       customer {
//         dueC: metafield(namespace: "bts", key: "due_c") { value }
//         dueS: metafield(namespace: "bts", key: "due_s") { value }
//         dueM: metafield(namespace: "bts", key: "due_m") { value }
//         dueD: metafield(namespace: "bts", key: "due_d") { value }
//       }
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
//     "New due dates (YYYY-MM-DD); empty = this order doesn't change that product's date"
//     dueC: String!
//     dueS: String!
//     dueM: String!
//     dueD: String!
//     "The date each product was due before this order (YYYY-MM-DD); empty if none or not in this order.
//      Used to remove the old bts-r1-<product>-<date> customer tag before adding the new one."
//     oldC: String!
//     oldS: String!
//     oldM: String!
//     oldD: String!
//   }
//
// Rule (approved): new due = later of (today, current due) + units bought × days per unit. Days per unit come from
// the shop field bts.use_days (internal estimates, never shown to customers). "Today" = the order's bts.delivered_at
// (when delivery was recorded). The daily workflow runs this once per order (it tags the order bts-p1 first).

const FALLBACK_DAYS = { c: 60, s: 35, m: 35, d: 28 };
const DAY = 86400000;
const iso = (t) => new Date(t).toISOString().slice(0, 10);

// The order comes from the trigger (input.order) or, in the daily workflow, from the "For each" item
// (input.getOrderDataForeachitem or similar); "now" is the scheduled run time when there is one.
const pickOrder = (input) => input.order || Object.entries(input).find(([k]) => /foreachitem$/i.test(k))?.[1] || {};
const nowOf = (input, o) => Date.parse(input.scheduledAt || '') || Date.parse(o.updatedAt || '') || Date.now();

export default function main(input) {
  const order = pickOrder(input);
  let days = FALLBACK_DAYS;
  try { days = { ...FALLBACK_DAYS, ...JSON.parse(input.shop.useDays.value) }; } catch { /* keep fallback */ }
  const delivered = order.deliveredAt && order.deliveredAt.value;
  const today = Date.parse(iso(delivered || nowOf(input, order)));
  const units = { c: 0, s: 0, m: 0, d: 0 };
  for (const li of order.lineItems || []) {
    const q = Number(li.currentQuantity) || 0;
    if (!q || !li.product) continue;
    for (const k of 'csmd') units[k] += q * (parseInt((li.product[k] && li.product[k].value) || '0', 10) || 0);
  }
  const cust = order.customer || {};
  const out = {};
  const old = { oldC: '', oldS: '', oldM: '', oldD: '' };
  for (const k of 'csmd') {
    const name = 'due' + k.toUpperCase();
    if (!units[k]) { out[name] = ''; continue; }
    const cur = cust[name] && cust[name].value ? Date.parse(cust[name].value) : NaN;
    if (Number.isFinite(cur)) old['old' + k.toUpperCase()] = iso(cur);
    const base = Number.isFinite(cur) && cur > today ? cur : today;
    out[name] = iso(base + units[k] * days[k] * DAY);
  }
  return { ...out, ...old };
}
