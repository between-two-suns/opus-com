# Mac task: re-paste after the full email check (K1, K2 and 4 English order emails)

## Why

The owner asked for every email to be checked for the kind of mistakes found during the test (DECISIONS 459). Fixed:
- **K1 (checkout reminder):** said the same thing four times and asked her to reply twice. New headline
  "Still thinking it over?" / «لسه بتفكّري؟», shorter text, new preview text.
- **K2 (pay on arrival):** delivery prices showed without currency ("100", "1,200"). Now "EGP 100" / «100 ج.م».
- **Order confirmation and Order canceled:** a set's photo was squashed into a tall box. It now keeps its shape.
- **Shipping confirmation and Delivered:** a set's products were listed one by one, with the same product twice
  (e.g. serum ×1 and serum ×1). Same products are now one row with the quantity added up.
- **Delivered:** «طلبك وصل» was followed by «طلبك #… وصلك», saying it twice. The line now explains the list instead.

Expected look: `review/emails/K1.*.html`, `review/emails/K2.*.html`.

## Rules

- Change only what's listed here. Leave the Flow workflows as they are.
- **No sends at all** in this task.
- **Clipboard:** copy each file fresh, just before pasting it.

## Steps

`git pull --rebase origin opus-build`

1. **Messaging: K1 and K2, English and Arabic (4 pastes).** Open each draft and replace the whole content of its
   Custom Liquid section with the file from `review/emails/paste/`: `K1.en.txt`, `K1.ar.txt`, `K2.en.txt`, `K2.ar.txt`.
   - **K1 only: change the preview text too.**
     - English: `The products you picked are still in your checkout.`
     - Arabic: `المنتجات اللي اخترتيها لسه في طلبك.`
     - Leave the subject lines as they are.
   - Check on screen: K1's headline reads "Still thinking it over?" / «لسه بتفكّري؟». K2's FAQ shows "EGP 100" /
     «100 ج.م». The Arabic reads from the right.
   - Save. If it was Active before, use "Set to active" again.
2. **English order emails (4).** Settings → Notifications → Customer notifications. For each one: open it →
   **Edit code** → replace the **Email body (HTML)** with the file → Save. Leave the subject as it is.

   | Notification | File |
   |---|---|
   | Order confirmation | `notifications/order-confirmation.en.liquid` |
   | Shipping confirmation | `notifications/shipping-confirmation.en.liquid` |
   | Delivered (under Shipping) | `notifications/delivered.en.liquid` |
   | Order canceled | `notifications/order-cancelled.en.liquid` |

   Order refund hasn't changed: skip it. Don't touch the Arabic versions; the cloud session installs them through the
   API once the English ones are saved.
3. Add a short section "Re-paste after full email check" to `review/launch/build-report.md`, then commit and push
   to `opus-build`.

When done, tell the owner: **"Audit re-paste done. Tell the cloud session, so it can install the Arabic order emails."**
