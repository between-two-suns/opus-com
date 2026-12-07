// Shopify Flow "Run code" step: may this customer get a marketing email now? (Approved cap: 1 per 24 hours.)
// Use it right before every "Send marketing email" except checkout recovery. After sending, the workflow sets the
// customer field bts.last_marketing_at to {{ "now" | date: "%Y-%m-%dT%H:%M:%S%z" }}.
//
// Input (paste into "Input query"; for order-based workflows wrap the customer part in order { ... } and read
// input.order.customer instead — this file handles both):
//   query {
//     order {
//       updatedAt
//       customer { last: metafield(namespace: "bts", key: "last_marketing_at") { value } }
//     }
//   }
//
// Output (paste into "Output schema"):
//   type Output {
//     "true = nothing marketing in the last 24 hours"
//     ok: Boolean!
//   }
//
// When it's false, the workflow waits 1 day and checks again (once), then sends.

// The order comes from the trigger (input.order) or, in the daily workflow, from the "For each" item
// (input.getOrderDataForeachitem or similar); "now" is the scheduled run time when there is one.
const pickOrder = (input) => input.order || Object.entries(input).find(([k]) => /foreachitem$/i.test(k))?.[1] || {};
const nowOf = (input, o) => Date.parse(input.scheduledAt || '') || Date.parse(o.updatedAt || '') || Date.now();

export default function main(input) {
  const o = pickOrder(input);
  const c = o.customer || input.customer || {};
  const now = nowOf(input, o);
  const last = c.last && c.last.value ? Date.parse(c.last.value) : NaN;
  return { ok: !(Number.isFinite(last) && now - last < 86400000) };
}
