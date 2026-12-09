# Mac task: re-paste the 18 Arabic marketing emails (right-to-left fix), plus English K1–K3

**Do this after visit A of `mac-test-task.md` is finished and pushed.** Don't interrupt the test.

## Why

On the owner's iPhone (Gmail app), the Arabic W1 came out right-aligned but laid out left to right: "Between" on the
wrong side of the title, and full stops at the wrong end of lines. The paste files only set `dir="rtl"`, and that was
dropped on the way to the inbox. The rebuilt paste files also set the direction in every block's inline style, which
survives.

## Rules

Same as before:
- Messaging only; change nothing else.
- Leave subjects, preview text and the Flow workflows as they are.
- No sends except the one test send in step 3.

## Steps

`git pull --rebase origin opus-build`

1. For each **Arabic** draft below, open it in Messaging. Replace the whole content of its Custom Liquid section with
   the matching file from `review/emails/paste/`:

   | Draft | File |
   |---|---|
   | W1, W2, W3, W4 | `W1.ar.txt` … `W4.ar.txt` |
   | K1, K2, K3 | `K1.ar.txt` … `K3.ar.txt` |
   | P1 "all" | `P1.ar.txt` |
   | P1 s, c, m, d | `P1s.ar.txt`, `P1c.ar.txt`, `P1m.ar.txt`, `P1d.ar.txt` |
   | P1 core, cpduo, trio, night, mix | `P1-core.ar.txt`, `P1-cpduo.ar.txt`, `P1-trio.ar.txt`, `P1-night.ar.txt`, `P1-mix.ar.txt` |
   | P2 | `P2.ar.txt` |

   - **K1, K2, K3, both languages (6 emails, so English too):** the new files draw the products and the button
     themselves, from Shopify's checkout data (`abandoned_checkout.line_items` / `.url`).
     - Paste the **whole** file, button lines included.
     - Then **delete Shopify's own checkout section** from the email. On the owner's iPhone it showed an English button,
       a cropped bottle and a left-aligned layout.
     - Preview with a sample checkout if the editor offers one. It should look like `review/emails/k-new/K1-ar.png`.
     - If the editor rejects the Liquid, screenshot the message, put Shopify's section back and tell the cloud session.
   - **Clipboard:** copy each file fresh, just before pasting it. In round 2 other text on the clipboard got pasted by
     mistake.
   - Check each draft on screen after pasting. The Arabic should read from the right, and "Between Two Suns" in a title
     should sit on the left end of the line, in one piece.
   - Save each one. Leave active emails active and drafts as drafts.
   - The English emails don't change.
2. 📸 one Arabic email in the editor after the paste: `review/launch/build-shots/AR-repaste-W1.jpg`.
3. Send **one** test of the Arabic **W1** to the `+btsar` test address, so the owner can check it on the iPhone.
4. Add a short section "Arabic re-paste" to `review/launch/build-report.md`, then commit and push to `opus-build`.
5. Tell the owner: "Arabic re-paste done. Check the new W1 on your iPhone, then tell the cloud session."
