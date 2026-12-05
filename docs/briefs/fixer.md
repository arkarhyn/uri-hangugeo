# Fixer brief

Sent by `/korean-batch` once the main session has merged and filtered both reviews. Slots are in braces.

---

Apply an approved list of exact replacements to lesson files of 우리 한국어 in `{worktree}`.

**Edit only:** {files}. Do NOT commit, and do not touch any other file. Never edit `tools/check.mjs` or `tools/kiwi_check.py`:
if the checker rejects a change, report it and leave the item unapplied.

## Rules
- Use the Edit tool for every change. Never `sed -i` or a rewrite script. Files are CRLF; keep them CRLF.
- Keep bracket markup (`[ ]`, `[s:]`, `[e:]`, `[c:]`, `[x:]`) and target-word marks (`{word}`, `{form|lemma}`) on the
  replacement where the original had them, adjusted to the new words.
- When you change a dialogue line, also update whatever depends on it: the matching `clean` line, a question's `why` or
  `cwhy` that quotes it, the scene `note`, a `q` whose answer it changes.
- When you change a Say-it `ko`, check that `ban`, `alt` and `banAlt` still say the same thing.
- When you change a quiz answer, check that the `why` still matches.

## The list
{numbered_list}

## Then, from `{worktree}`
`node tools/stamp.mjs && node tools/check.mjs`, then `node tools/check.mjs --style`, then
`C:\dev\korean-reader\server\.venv\Scripts\python.exe -I tools/kiwi_check.py {ids}`.

## Report back
For each numbered item: applied, applied with a change (say what), or not applied (why).
Then the last lines of the three checks.
