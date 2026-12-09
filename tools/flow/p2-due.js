// NOT USED since 9 Dec (DECISIONS 448): Flow forbids Run code inside For each. Kept with its tests for reference.
// Shopify Flow "Run code" step for the daily workflow's check-in branch: is this order's P2 due today?
// Paste this whole file into the Run code step's Code box.
//
// Input (paste into "Input query"; use the For each item's name if it differs):
//   query {
//     scheduledAt
//     getOrderDataForeachitem {
//       cancelledAt
//       displayFinancialStatus
//       deliveredAt: metafield(namespace: "bts", key: "delivered_at") { value }
//     }
//   }
//
// Output (paste into "Output schema"):
//   type Output {
//     "true = send P2 now (8+ days after delivery, order not cancelled or refunded)"
//     due: Boolean!
//     "true = never send P2 for this order (cancelled, refunded or voided): tag it bts-p2 so the daily query drops it"
//     skip: Boolean!
//   }
//
// P1 goes out at the first 9:00 run after delivery is recorded, so 8 days after delivery ≈ 7 days after P1.

const pickOrder = (input) => input.order || Object.entries(input).find(([k]) => /foreachitem$/i.test(k))?.[1] || {};

export default function main(input) {
  const o = pickOrder(input);
  const now = Date.parse(input.scheduledAt || '') || Date.now();
  const at = Date.parse((o.deliveredAt && o.deliveredAt.value) || '');
  const bad = !!o.cancelledAt || /REFUNDED|VOIDED/.test(o.displayFinancialStatus || '') && o.displayFinancialStatus !== 'PARTIALLY_REFUNDED';
  // skip = a permanent no. Without it, cancelled/refunded orders would stay in the daily query forever and, past 100
  // of them, crowd newer orders out of "Get order data" (limit 100, oldest first).
  return { due: Number.isFinite(at) && !bad && now - at >= 8 * 86400000, skip: bad };
}
