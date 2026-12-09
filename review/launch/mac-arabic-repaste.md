# Mac task: re-paste the marketing emails and the English order emails (fixes from the email audit)

**Do this after visit A of `mac-test-task.md` is finished and pushed.** Don't interrupt the test.

## Why

- On the owner's iPhone (Gmail app), the Arabic emails came out right-aligned but laid out left to right. The rebuilt
  files set the direction on every block, which survives.
- K1–K3 used Shopify's own checkout section: English button, cropped bottle, left-aligned. The new files draw the
  products and the button themselves.
- An audit of every email at phone width (DECISIONS 450) fixed more:
  - the welcome code was too wide for small phones
  - two photos in W2 linked nowhere
  - the morning/evening step numbers were under 12px, and wrapped product names ran under the number circles
  - the delivery/COD rows left a stray line before the footer
  - "SPF 50+" could split across lines
  - order email thumbnails were cropped to a square, which cut the bottles

Most of these fixes are in the English files too, so this round re-pastes **both languages**.

## Rules

- Change only what's listed here. Leave subjects, preview text and the Flow workflows as they are.
- No sends except the one test send in step 4.
- **Clipboard:** copy each file fresh, just before pasting it. In round 2 other text on the clipboard got pasted by
  mistake.

## Steps

`git pull --rebase origin opus-build`

1. **Messaging, both languages.** For each draft below, open the English and the Arabic version. Replace the whole
   content of its Custom Liquid section with the matching file from `review/emails/paste/` (`.en.txt` / `.ar.txt`):

   | Draft | Files |
   |---|---|
   | W1, W2, W3, W4 | `W1` … `W4` |
   | K1, K2, K3 | `K1` … `K3` |
   | P1 "all" | `P1` |
   | P1 s, c, m, d | `P1s`, `P1c`, `P1m`, `P1d` |
   | P1 core, cpduo, trio, night, mix | `P1-core`, `P1-cpduo`, `P1-trio`, `P1-night`, `P1-mix` |
   | P2 | `P2` |

   That's 18 drafts × 2 languages = 36 pastes. The English W3 and P2 files haven't changed, so you can skip those two
   English pastes: 34 in total.
   - **K1, K2, K3 (both languages):**
     - Paste the **whole** file, button lines included.
     - Then **delete Shopify's own checkout section** from the email.
     - Preview with a sample checkout if the editor offers one. It should look like `review/emails/k-new/K1-ar.png`.
     - If the editor rejects the Liquid, screenshot the message, put Shopify's section back and tell the cloud session.
   - Check each draft on screen after pasting. The Arabic should read from the right.
   - Save each one. Leave active emails active and drafts as drafts.
2. **English order emails (5).** Settings → Notifications → Customer notifications. For each one: open it → **Edit
   code** → replace the **Email body (HTML)** with the file → Save. Leave the subject as it is.

   | Notification | File |
   |---|---|
   | Order confirmation | `notifications/order-confirmation.en.liquid` |
   | Shipping confirmation | `notifications/shipping-confirmation.en.liquid` |
   | Delivered (under Shipping) | `notifications/delivered.en.liquid` |
   | Order canceled | `notifications/order-cancelled.en.liquid` |
   | Order refund | `notifications/refund.en.liquid` |

   Don't touch the Arabic versions. The cloud session installs those through the API once the English ones are saved,
   because Shopify ties each translation to the exact English text.
3. 📸 one Arabic Messaging email in the editor after the paste: `review/launch/build-shots/AR-repaste-W1.jpg`.
4. Send **one** test of the Arabic **W1** to the `+btsar` test address, so the owner can check it on the iPhone.
5. Add a short section "Re-paste after audit" to `review/launch/build-report.md`, then commit and push to `opus-build`.
6. Tell the owner: "Re-paste done. Tell the cloud session, so it can install the Arabic order emails."
