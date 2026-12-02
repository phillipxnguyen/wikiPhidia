# wikiPhidia

The whole app is `index.html`; `README.md` documents what users see. The user runs it from GitHub Pages, built from `main`.

## Rules

- **Push to `main` only.** Commit and push every finished change straight to `main` (GitHub Pages builds from it); never push to other branches.
- **Lessons and Vocabulary stay in step.** Anything added or changed on one side (import options, column delimiters, shortcuts, buttons, editing, study behaviour) is made on the other side in the same change. If something cannot work the same way on the other side, ask the user how it should behave there; do not quietly leave it out.
- Keep `README.md` in step with every user-visible change.
- **The rulebook is binding.** `README.md` → **Rules** lists the app's shared rules, one line each, in 12 groups. Every change follows them in every mode, Lessons and Vocabulary, computer and phone; a new shared behaviour gets its line there, and a rule that changes is changed there first.
- **No comments in `index.html`.** No `//` or `/* */` comments in its scripts or styles.
- After any change under `extension/`, bump its version in `extension/manifest.json` and rebuild `Extension.zip` (`python3 extension/make-zip.py`), the download that unzips to a folder named `Extension`.
- **Fix reported bugs everywhere.** When the user points out a bug or an odd behaviour, fix its cause, then check the same behaviour and similar situations across every mode, Lessons and Vocabulary, computer and phone, and fix those too in the same change; say what else was checked or fixed.
- **Pixels: whole numbers, never decimals; otherwise free.** Every size, spacing, radius, font size and line height is a whole number of pixels (no .5px), whatever looks right and lines things up; there is no other rule on which numbers to use. Keep matching parts (outlines, rings, radii of the same kind) on the same value, pick values so that anything halved or added up stays whole, and round sizes and positions computed in code. Exceptions: media-query breakpoints, sums written out in `calc()`, and sizes taken from outside the app (the YouTube player).
- **Keep `VERSIONS.md` in step.** After each finished change to a part listed there, add a row (next code, commit, one line on what it is) to that part's table; when the user names a code (e.g. FLASH-1), take that part's code from the listed commit.
- **Keep a checklist.** Every piece of work is tracked as a checklist: list each item the user asked for (and each one found along the way) before starting, tick items off as they are done, and end every report with the checklist showing what is done (✅), what is not done yet (⬜) and why.
- **Ask with choices.** When something needs the user's decision, ask it as a multiple-choice question (options to pick, recommended first), never as an open question.
- **Dictionary pages go through DICTLOAD.** Every outside dictionary page shown in the card editor is created with `dictLoad(url)` and shown with `showDictSite`; anything that shows Lessons cards (a mode, the theater, a new screen) preloads the current and next card with `preloadCardDict`, so the editor never loads its dictionary on open. Vocabulary's popup has no dictionary page, so `preloadVocabDict` only prefetches the word look-ups.
