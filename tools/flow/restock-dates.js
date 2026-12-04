// Shopify Flow "Run code" step for the delivered-order workflow: new estimated restock dates for this customer.
// Paste this whole file into the Run code step's Code box.
//
// Input (paste into "Input query"):
//   query {
//     shop { useDays: metafield(namespace: "bts", key: "use_days") { value } }
//     order {
//       updatedAt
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
//   }
//
// Rule (approved): new due = later of (today, current due) + units bought × days per unit. Days per unit come from
// the shop field bts.use_days (internal estimates, never shown to customers). "Today" = when the order was last
// updated, i.e. the moment it was marked delivered. The workflow runs this once per order (bts.delivered_at guard).

const FALLBACK_DAYS = { c: 60, s: 35, m: 35, d: 28 };
const DAY = 86400000;
const iso = (t) => new Date(t).toISOString().slice(0, 10);

export default function main(input) {
  const order = input.order || {};
  let days = FALLBACK_DAYS;
  try { days = { ...FALLBACK_DAYS, ...JSON.parse(input.shop.useDays.value) }; } catch (e) { /* keep fallback */ }
  const today = Date.parse(iso(order.updatedAt || Date.now()));
  const units = { c: 0, s: 0, m: 0, d: 0 };
  for (const li of order.lineItems || []) {
    const q = Number(li.currentQuantity) || 0;
    if (!q || !li.product) continue;
    for (const k of 'csmd') units[k] += q * (parseInt((li.product[k] && li.product[k].value) || '0', 10) || 0);
  }
  const cust = order.customer || {};
  const out = {};
  for (const k of 'csmd') {
    const name = 'due' + k.toUpperCase();
    if (!units[k]) { out[name] = ''; continue; }
    const cur = cust[name] && cust[name].value ? Date.parse(cust[name].value) : NaN;
    const base = Number.isFinite(cur) && cur > today ? cur : today;
    out[name] = iso(base + units[k] * days[k] * DAY);
  }
  return out;
}
