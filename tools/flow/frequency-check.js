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

export default function main(input) {
  const o = input.order || {};
  const c = o.customer || input.customer || {};
  const now = Date.parse(o.updatedAt || '') || Date.now();
  const last = c.last && c.last.value ? Date.parse(c.last.value) : NaN;
  return { ok: !(Number.isFinite(last) && now - last < 86400000) };
}
