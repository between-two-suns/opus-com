# Mac task: re-paste 11 emails so the product photos show whole bottles

**Do this after visit B of `mac-test-task.md` is finished and pushed.** Don't interrupt the test.

## Why

On the owner's iPhone, the getting-started email's "How to use each product" rows cut off the bottom of every bottle
(square crops of the studio photos). The rebuilt files use the whole-bottle pack shots in a tall tile, the same as the
order emails. Expected look: `review/emails/k-new/P1-rows-ar.png` and `P1-rows-en.png`.

## Rules

- Change only what's listed here. Leave subjects, preview text and the Flow workflows as they are.
- **No sends at all** in this task.
- **Clipboard:** copy each file fresh, just before pasting it.

## Steps

`git pull --rebase origin opus-build`

1. **Messaging, both languages.** For each draft below, open the English and the Arabic version. Replace the whole
   content of its Custom Liquid section with the matching file from `review/emails/paste/` (`.en.txt` / `.ar.txt`):

   | Draft | Files |
   |---|---|
   | W2 | `W2` |
   | P1 "all" | `P1` |
   | P1 s, c, m, d | `P1s`, `P1c`, `P1m`, `P1d` |
   | P1 core, cpduo, trio, night, mix | `P1-core`, `P1-cpduo`, `P1-trio`, `P1-night`, `P1-mix` |

   That's 11 drafts × 2 languages = 22 pastes.
   - Five P1 drafts share a subject: check the header of each draft before pasting, as last time.
   - Check each one on screen: the bottles in "How to use each product" are whole, on a light coloured tile.
   - Save each one. **Any email that was Active before must be Active again** (pasting may put it back to draft):
     use "Set to active" where needed. Leave drafts as drafts.
2. Screenshot one Arabic P1 preview showing the product rows and save it to `review/launch/test-shots/`.
3. Add a short "Whole-bottle re-paste" section to `review/launch/build-report.md`, then commit and push to
   `opus-build`.

When done, tell the owner: **"Bottles re-paste done."**
