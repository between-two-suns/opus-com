# Mac task: re-paste the check-in email (P2), English and Arabic

**Do this after visit C of `mac-test-task.md` is finished and pushed.** Don't interrupt the test.

## Why

The owner's iPhone showed two mistakes in the check-in email (DECISIONS 457):
- The headline said "Ten days in." / «عدّى عشر أيام.», but Flow sends it about 8 days after delivery. It now says
  "A week in." / «عدّى أسبوع.».
- "Reply to this email, we read every message" appeared twice (in the text and again in the footer). The footer now
  keeps only "A real person reads every message." / «في حد مننا بيقرا كل رسالة.».
Expected look: `review/emails/P2.en.html` and `review/emails/P2.ar.html`.

## Rules

- Change only P2. Leave subjects, preview text and the Flow workflows as they are.
- **No sends at all** in this task.
- **Clipboard:** copy each file fresh, just before pasting it.

## Steps

`git pull --rebase origin opus-build`

1. Messaging → the P2 "Check-in" email, English and Arabic. Replace the whole content of its Custom Liquid section
   with `review/emails/paste/P2.en.txt` / `P2.ar.txt`. That's 2 pastes.
   - Check on screen: the headline reads "A week in." / «عدّى أسبوع.», and the footer has one help line.
   - Save. If it was Active before, use "Set to active" again.
2. Add a short "P2 re-paste" line to `review/launch/build-report.md`, then commit and push to `opus-build`.

When done, tell the owner: **"P2 re-paste done."**
