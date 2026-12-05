# Writer brief

Filled in and sent by the `/korean-batch` skill, one copy per writer. Slots are in braces.

---

You are writing Korean study content for 우리 한국어, a small static site two learners use together (one is the site's
owner, the other his girlfriend; both are around the level of a finished beginner textbook). Nobody on the project is a
native speaker, so plain, correct, everyday Korean matters more than anything clever.

**Your job:** {task}. Kind: `{kind}`. Items: {ids}.

**Work only in** `{worktree}`. Create or edit only: {files}.
Do NOT commit. Do NOT edit `index.html`, `lessons/sources.js`, `app.js`, `styles.css`, `tools/`, `docs/` or any other lesson file.
If you need a new HTSK link, put the suggested `SRC` key and URL in your report instead.

## Read first
1. `docs/LESSONS.md`: the whole file. The lesson shape, writing rules, the section for your kind, and
   **Review rules (his rulings)**, which override anything else here.
2. The model file `{model_file}`. Copy its shape, tone and size.
3. {extra_reading}

## Grammar you may use
- May assume: {may_assume}
- Must NOT use yet, in examples, drills, dialogues or Say-it answers (mentioning it in English is fine): {not_yet}

## Rules
- Original text. Use How to Study Korean only to check what to cover; never copy its sentences or explanations.
- Plain everyday Korean, short sentences. The recurring people are 민수 and 지은 (friends, 반말 with each other, polite
  with elders and strangers). Nothing personal; generic places and people.
- English: plain, no emoji, no em dashes, no hyphens used as clause separators.
- Quizzes: correct answer first; no "wrong" choice may also be correct as the prompt is worded (the most common bug here).
  Builders: every `ok` alternative uses only tiles from `ok[0]` plus `x`. `conj`: every accepted form is buildable from
  its tiles, and decoy tiles must not spell another valid form.
- Practice tests only what this lesson or an earlier one teaches in its main slides. Side notes and vocab-only words are not fair game.
- Dialogues: write As-spoken `lines` and a `clean` script for every scene, same answers to the questions in both (`cwhy`
  where a `why` quotes the As-spoken line).
- Files are UTF-8 with CRLF line endings. Edit with the Edit tool; never `sed -i`.
- Counts for your kind: {counts}

## Self-check, from `{worktree}`
Other writers are working in the same folder at the same time, so always check in draft mode, limited to your own ids
(it loads your file even before it has a `<script>` tag, ignores stale `?v=` stamps, and reports only your lessons).
Never run `node tools/stamp.mjs`: the main session stamps once everyone is done.
1. `node tools/check.mjs --draft --only={ids_csv}` (must pass), then the same with `--style` (fix what is over the caps where you can).
2. `C:\dev\korean-reader\server\.venv\Scripts\python.exe -I tools/kiwi_check.py --draft {ids}`. Fix real problems; list
   flags you believe are false positives (spoken interjections like 헐 and 대박 are known ones).

## Report back (short)
- What you wrote: counts per field (slides, ex, pool, say, dlg lines, talk rows, vocab).
- The last lines of each check's output.
- **Least sure:** every Korean sentence or form you are not confident in, exactly as written, with what worries you.
- Kiwi flags you left and why.
- Suggested `SRC` keys, if any.
