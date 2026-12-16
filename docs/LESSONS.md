# How to add a lesson

Every lesson is one file in `lessons/`, named by unit and position (`u2-14-purpose.js`), holding one `LESSONS.push({...});` call. The page builds the slides, Words tab, flashcards, Practice quiz and lesson plan from that object, so adding a lesson means adding data, not code. Nothing else has to change: the progress Sheet accepts any new lesson id.

## The routine

1. **Pick the topic.** The next ones are listed in `docs/PLAN.md` §6.1. Check what earlier lessons already teach (search `lessons/` for the grammar point) so the new one builds on them instead of repeating them.
2. **Write the lesson file** (shape below). Copy an existing file in `lessons/` and add a `<script src="lessons/...">` line for it in `index.html`, after the lesson it follows. Script order is teaching order. The checker fails if a lesson file has no script line. The line needs no `?v=`: the stamp step below adds it. Write the explanations and example sentences fresh. Use How to Study Korean (HTSK) only to check what to cover and to link to it, and never copy its sentences.
3. **Add the HTSK link** to `SRC` in `lessons/sources.js` if it isn't there yet, then list its key in the lesson's `src`.
4. **Run the checker:** `node tools/check.mjs`. It loads every lesson and reports missing fields, duplicate ids, unknown `src` keys, mismatched table rows, duplicate quiz choices, build answers that can't be made from their tiles, and broken bracket markup (unbalanced brackets, unknown roles like `[q:]`, misspelled note labels, short `steps` chains). `node tools/check.mjs --style` also lists slides over the size caps in the writing rules below. Those are warnings, not failures.
   **Stamp before checking:** `node tools/stamp.mjs`. It sets each script and stylesheet tag in `index.html` to `?v=<hash of the file>`, so browsers fetch a changed file at once instead of serving an old copy until a hard refresh (Ctrl+F5). Run it after changing any `.js` or `.css` file and commit `index.html` with the change; the checker fails while a tag is out of date. GitHub Pages still caches `index.html` itself for up to 10 minutes.
5. **Check the Korean.** Neither of us is a native speaker, so it's three layers:
   - `tools/kiwi_check.py` runs the Kiwi analyzer on every Say-it sentence. It fails when a polite answer doesn't end politely, a 반말 answer does, or Kiwi doesn't recognise a form (a misspelling like 잣어요 shows up this way). It also notes when the polite and 반말 versions use different content words. Run it with the korean-reader venv: `C:\dev\korean-reader\server\.venv\Scripts\python.exe -I tools/kiwi_check.py` (add lesson ids to check only those, `--all` to print every analysis).
   - Two separate Claude reviewer passes, neither by whoever wrote the sentences: one for grammar, one for "would a Korean person actually say this?". Read both yourself. The briefs for writers, both reviewers and the fixer are in `docs/briefs/`; the `/korean-batch` Claude skill runs the whole routine with them. Both reviewers apply the **Review rules** below.
   - Keep sentences short and everyday. Plain Korean is easier to get right than clever Korean.
6. **Preview:** double-click `index.html`. For a phone test on the same Wi-Fi, run `python -m http.server` in the repo and open `http://<pc-ip>:8000`.
7. **Commit and push to `main`.** GitHub Pages updates in a few minutes. Commit as the repo-local noreply address, never a personal email (the repo is public).

## Review rules (his rulings)

Decisions made while building, which override a reviewer's general instinct. Writers and reviewers read this section; when a new one is settled, add it here in the same branch.

- **Practice tests only what is taught** (2026-12-04): an item may test only what this lesson, or an earlier one, teaches in its main slides. Plain side notes ("you'll also see...") and vocab-only words are not fair game.
- **Past tense is fine in unit 1** examples, drills and conversation questions, even though `past` comes later in script order.
- **-죠 is fine in unit 3** (the Talk unit), and so is a bare afterthought after a polite verb (진짜 맛있어요, 이거.).
- **A phone number's dash is read as 에** (공일공에 ...), not skipped.
- **As spoken means messy on purpose.** The Talk unit's first lesson (`u3-01-fillers.js`) is the bar: fillers, fragments, dropped particles, at that level and not more. Every dialogue has an As-spoken script and a `clean` one.
- **Topics:** 15 to 20 target words each; cloze distractors stay mixed across the topic's words; the clinic topic stays clinic-only (a pharmacy visit is a different scene).
- **Conjugation tiles:** `conj` only where the lesson teaches a form change; unit 3 lessons get none. Decoy tiles must not spell another valid form (마시어 is one).
- **Known Kiwi false positives**, fine to leave: spoken interjections (헐, 대박), polite speech quoted inside a 반말 line, -더라고요 read as 반말, -(으)ㄴ가요 (괜찮은가요) and hearsay -ㄴ대요 (간대요) read as a 반말 ending plus 요.
- **Keep fixes simple.** A reviewer proposes the simplest natural Korean within the grammar taught so far, never fancier Korean.

## Lesson shape

```js
{
  id:"ing",                 // lowercase letters, digits, dashes; 2-24 chars. Never rename later:
                            // the Sheet logs scores by id.
  unit:2,                   // 2 = New lessons (shown first). Leave it off for unit 1 (Review from class).
  ko:"하고 있어요",          // short Korean label on the lesson card
  title:"What you're doing right now",
  blurb:"One sentence on what this lesson lets you say.",
  src:["L18"],              // keys into SRC (HTSK links shown on the lesson)
  goals:["Can-do statement", "..."],
  slides:[ /* see below */ ],
  vocab:[["요즘","these days"], ...],            // Words tab and flashcards
  ex:[ /* practice items, always asked */ ],
  pool:[ /* optional extra items */ ], poolN:3,  // poolN random pool items are added to each run
  plan:[["5","Warm-up","What to do"], ...],      // [minutes, title, instructions]
  talk:[["요즘 뭐 배우고 있어요?","What are you learning these days?","한국어 배우고 있어요.","I'm learning Korean.","어때요?","How is it?"], ...],  // conversation questions: [ko, en] or + [sample answer, en] + [follow-up, en]; aim for 8, short to long (sample: past)
  say:[ /* optional: Say it in Korean sentences, see below */ ],
  dlg:{ /* optional: a model conversation, see below */ },
  after:"Where to read more (usually the HTSK lesson)."
}
```

### Slides

Each slide has a heading `h` plus any mix of the fields below, rendered in this order:

| Field | What it is |
|---|---|
| `steps` | Change chains, drawn as boxes joined by arrows (stacked downward on a phone). An array of chains, each an array of 2 or more strings: `steps:[["[s:춥] + [e:어요]","[s:추][c:우] + [e:어요]","[s:추][c:워][e:요]"]]`. The last box gets a speak button. It comes first on the slide, so the worked example leads and the rule in `p` follows. |
| `p` | A paragraph of explanation. |
| `t` | A table: an array of rows, where the first row is the header. Every row needs the same number of cells. |
| `ex` | Example pairs `[korean, english]`. Each gets a speak button. |
| `note` | A side note, or an array of them. Start it with `Watch out: ` for an exception you'll actually hit (stronger orange box) or `See also: ` for a link back to another lesson (quiet box). Anything else gets the plain green box. |

**Highlighting.** Square brackets highlight the part being taught: `"지금 밥 먹[고 있어요]."` (yellow). It works in `h`, `p`, `t`, `note`, `steps`, the Korean half of `ex`, goals, plan text and quiz `why`.

**Word-part colours.** For grammar that happens inside a word, give the bracket a role:

| Markup | Role | Looks like |
|---|---|---|
| `[s:바]` | stem | blue, underlined |
| `[e:아요]` | ending | orange, bold |
| `[c:빠]` | the part that changed | pink box |
| `[x:ㅡ]` | a dropped part | grey, struck through, dashed box (left out of the audio) |

A syllable that merges stem and ending (빠 in 바빠요, 워 in 추워요, 듭 in 만듭니다) counts as changed. Each slide that uses roles shows a one-line key in its top corner automatically. Use the full colouring in chains and tables; in example sentences mark only the changed part (`오늘 너무 바[c:빠]요.`) or only the ending being taught (`바쁘[e:고] 피곤해요.`), so sentences stay readable.

### Writing rules

These come from the review of batches 1 to 3 (dual coding and signalling: show the change, and make the important part stand out).

- **Slide order:** a concrete example first (a change chain, or a heading that shows the form), then the rule in one sentence, then the table, then 3 or 4 examples.
- **Size caps:** paragraphs of 2 sentences at most, tables of at most 4 columns and 6 rows, and at most 4 examples per slide. About 6 to 8 slides per lesson. The checker's `--style` flag lists anything over.
- **Notes:** `Watch out:` for exceptions, `See also:` for links back. Don't bury an exception in a plain note.
- **Quizzes match how the slide taught.** If a slide shows a change, at least two questions ask the learner to produce that change. Put the coloured form in the `why` so the feedback shows it the way the slide did.
- **Flashcards for irregular verbs show the hard form:** `["춥다 → 추워요","to be cold"]`. Mark a look-alike that doesn't change: `["입다 → 입어요","to wear (doesn't change)"]`.
- **Plain look:** no emoji or pictures on slides. Colour carries the structure.

### Practice items

- **Multiple choice:** `{k:"mc", q:"prompt", c:[correct, wrong, wrong, wrong], why:"short reason"}`. The correct answer is always first; the page shuffles the choices. Optional `sub` adds a smaller line under the prompt, and `svg` puts a picture above it. Make sure no "wrong" choice is also a correct answer to the prompt as worded. That's the most common bug.
- **Sentence builder:** `{k:"build", q:"English prompt", ok:["accepted sentence", "another accepted order"], x:["extra wrong tile"]}`. The tiles are the words of `ok[0]` plus `x`, so every other accepted sentence must use only those words. Answers can end in `?` if `ok[0]` does, because the `?` is part of the last tile.

- **Which one is wrong?** `{k:"wrong", q:"Which sentence is wrong?", c:[wrongSentence, right, right, right], fix:"corrected sentence", why:"..."}`. Four sentences, exactly one with a real mistake (wrong particle, irregular form or ending), listed first; the page shuffles. `fix` is optional and shown in the feedback. Check that the other three are truly correct.
- **Fix it:** `{k:"fix", q:"the wrong sentence", c:[fixedVersion, otherWrong, otherWrong, otherWrong], why:"..."}`. The sentence in `q` is shown with a red "Fix it" label; the learner picks the corrected version (first in `c`). `q` takes bracket markup.
- **Conjugation tiles:** `{k:"conj", q:"춥다 → polite present", dict:"춥다", ok:"추워요", tiles:["추","워","요","춥","어"], why:"[s:추][c:워][e:요]"}`. The learner taps pieces to build the form; they join with no spaces. `ok` is a string or an array of accepted forms, and each must be buildable from `tiles` (each tile used once). Add a few decoy tiles. `dict` is optional and not shown.

`wrong`, `fix` and `conj` work in `ex` or `pool`; the checker rejects any other `k`. In grammar lessons (units 1 to 3), put one `wrong` and one `fix` in `ex` and one more of each in `pool`; add `conj` the same way when the lesson teaches a form change.

Listening items are not written: Practice makes two per run from the lesson's `say` sentences (`ko` with markup stripped, and `en`), so a lesson needs at least 4 Say-it items with distinct English for them to appear.

Aim for about 12 multiple-choice items and 2 builders in `ex`, plus 6 to 9 in `pool` with `poolN` of 3 or 4.

### Say it in Korean

The Say it tab shows English; you say it out loud in Korean, reveal, and rate yourself Got it / Close / Missed it. Ratings stay on the device and send close or missed sentences back first in the Say-it Gym (`#say`).

```js
say:[
  {en:"I couldn't sleep last night.", ko:"어젯밤에 [못] 잤어요.", ban:"어젯밤에 [못] 잤어.",
   alt:["어젯밤에 잠을 못 잤어요."], banAlt:["어젯밤에 잠을 못 잤어."], hint:"못 + past"},
  ...
]
```

- `en` is the prompt. `ko` is the 해요 answer and `ban` the 반말 answer; both are required, because a switch picks which one you're asked for. Highlight the lesson's grammar with the usual bracket markup, and use `[c:]` for a word that changes in 반말 (제 → `[c:내]`).
- `alt` / `banAlt` are other answers that are just as right, shown as "Also fine". Plain text, no markup.
- `note` is optional and shows after the reveal. Use it for who you can say it to ("With a clerk, always 주세요. 줘 is for a friend."), so neither level gets copied into the wrong situation.
- `hint` is optional and shows before the reveal. Keep it level-neutral ("안 goes right before the verb", not "...before 했어요").
- **6 to 8 per lesson, short to long.** The first few use only the new grammar in a short sentence. The last two or three join it with grammar from earlier lessons, so stringing sentences together comes gradually.
- Only grammar already taught, everyday topics, nothing personal (the repo is public). The recurring people are 민수 and 지은, friends who use 반말 with each other and polite speech with elders and strangers.
- Add a "Say it" row to the lesson plan.

### Dialogue

The Dialogue tab shows one or more short scenes that use the lesson's grammar the way people actually talk. It has three modes. **Read** shows the script, with Play all reading every line in each speaker's voice. **Role-play** shows the lines of the parts you pick as English only, until you've said them and pressed Show; pick both 민수 and 지은 when you're together. **Listen first** hides the Korean, plays it, then asks the questions. Nothing is scored or sent to the Sheet.

A lesson with one scene sets `dlg` to that object. For several, set `dlg` to an array of them and give each a `title` (2 to 4 words in English); the tab then shows a scene picker. Array order is the picker order.

```js
dlg:{
  scene:"At a café. 민수 and 지은 talk to each other in 반말, and switch to polite speech when they speak to the staff.",
  cast:[["민수","ban"],["지은","ban"],["직원","yo","café staff"]],   // [name, default level, english?]
  lines:[
    ["직원","어서 오세요!","Welcome!"],
    ["지은","민수야, 뭐 마실 거야?","Minsu, what are you going to drink?"],
    ["지은","아이스 아메리카노 두 잔 [주세요].","Two iced Americanos, please.","yo"],   // 4th field: this line switches level
    ...
  ],
  q:[{q:"What do they order?", c:["Two iced Americanos","...","..."], why:"아이스 아메리카노 두 잔: two iced Americanos."}],
  note:"Optional, shown under the script."
}
```

- **Cast:** 2 or 3 speakers. 민수 and 지은 are friends the same age: 반말 (`"ban"`) with each other, polite (`"yo"`) with anyone older or a stranger (지은's mom, a clerk, a teacher). A third person is generic (직원, 선생님, 지은 어머니), with an English label.
- **Lines:** 6 to 10, each `[speaker, korean, english, level?]`. Leave the level off unless the line switches from the speaker's default; switched lines get a small 해요 / 반말 tag, so the switch is visible. One speaker talking to two people at two levels is two lines in a row.
- Highlight the lesson's grammar with the bracket markup, as in examples. English romanizes names (Minsu, Jieun).
- **Questions:** 2 or 3 multiple-choice in English, correct answer first, answerable from listening alone.
- Same rules as Say it: only grammar already taught, everyday and generic, nothing personal. Watch for irregular verbs before `irregulars1`/`irregulars2` (고마워 is ㅂ-irregular; 잘 마실게 or 감사합니다 work earlier).
- Add a "Dialogue" row to the lesson plan, or fold it into an existing role-play row.
- The checker checks the shape and roughly checks each sentence's ending against its level; `tools/kiwi_check.py` checks dialogue lines with Kiwi as well.
- **Clean / As spoken** (added 2026-11-25): `lines` is the As-spoken script (fillers, fragments, dropped particles; see ROADMAP 3.14). An optional `clean` array, in the same shape, is the same scene as textbook sentences, and a switch on the tab swaps which script Read, Role-play and Listen first use (stored in `uri-hangugeo.dlgStyle`, As spoken by default). Clean keeps the same speakers, speech level (반말 stays 반말), content and lesson highlights, with no fillers, full particles and subjects, and complete sentences. The questions must have the same answers in both. Where a `why` quotes the As-spoken script, add a `cwhy` quoting the clean one. Every new dialogue gets both scripts, and both go through the checker, Kiwi and the reviewers.

### Scenarios (unit 4)

A scenario is a lesson with no new grammar: one real situation (ordering for the table, dinner at a friend's family home) that puts several earlier lessons to work. Files are `lessons/u4-<nn>-<id>.js` with `unit:4`, and they show on the lessons page under "Scenarios".

- `needs:["endings","shopping",...]` lists the lessons it builds on (2 or more, lessons only, no scenarios). On the lessons page each one is a chip, ticked when done, that opens that lesson. The scenario is **locked for you** until all of them are done; the locked page lists them with their status and has **Open anyway**, which opens it for this visit (for a joint session when one of you is ahead).
- Unit 1 lessons have a **Covered in class** button, on the lesson page and in a scenario's checklist. It counts the review lesson as done without redoing the quiz. It's sent to the Sheet as a `slides` event with item `cov-<id>` (`unc-<id>` to undo), so the Apps Script needs no change; it doesn't light up a study-calendar day. So keep unit 1 ids to 20 characters or fewer.
- `src` may be empty. Everything else is the usual lesson shape, and `say`, `dlg` and `roles` are required.
- **Role cards** (`roles`, the Role cards tab): 3 situations, each two cards, improvised, no script.

```js
roles:[
  {title:"Sold out", setup:"Where you are and what's going on.",
   a:{who:"손님", en:"customer", lv:"yo", goal:"What A wants to get done.", use:["[주세요]","혹시 ... 있어요?"], secret:"Optional twist only A reads."},
   b:{who:"직원", en:"server", lv:"yo", goal:"What B wants.", use:["..."], secret:"..."}}
]
```
  `lv` is the level that card speaks in. `use` is 3 to 5 Korean prompts to reach for (bracket markup allowed). At least two situations have a twist that forces a change of plan.
- Plan rows are Warm-up, Teach, Dialogue, Say it, **Role cards**, Check. Session mode opens the Role cards tab on the "Role cards" step.
- Grammar: highlight only what the `needs` lessons teach, and use nothing beyond them, unit 1, the past and 반말.

### Topics (unit 5): words in context

A topic teaches everyday vocabulary for one situation (eating out, a hotel, body parts). It's built on one idea: **words stick through repetition in context**. A word is never listed once and left; it comes back in a passage and in three versions of the same conversation, so you meet it over and over in sentences that make sense. Files are `lessons/u5-<nn>-<id>.js` with `unit:5`, and they show on the lessons page under "Topics: words in context". **Topics are never locked.**

- `uses:["order","requests",...]` (optional) lists the lessons a topic leans on. They show as link chips on the lessons page and the lesson header, with no lock.
- `src` may be empty. `say`, `dlg`, `roles` and `passage` are required. Slides are short (3 or 4): the event at a glance, the key fixed phrases, who uses which speech level.
- **`vocab`: 15 to 20 target words**, single headwords (`["반찬","side dishes"]`), verbs in dictionary form (`["주문하다","to order"]`). An entry may hold a pair, `["따로 / 같이","separately / together"]`, and each part matches on its own. Pick words a learner would actually hear in that situation, not a dictionary list.
- **Target-word marks** `{word}` and `{form|lemma}` go in passage and dialogue Korean (both scripts), and may go in slide examples and Say-it answers. `{반찬}` marks a word as written in vocab; `{주문할게요|주문하다}` marks a conjugated form and names its vocab entry. Only the word goes inside the braces, not its particle: `{반찬}을`. Marks combine with grammar brackets either way (`{[주세요]|주다}`). The site underlines marked words, and tapping one shows its meaning. Talk rows, vocab, `alt` and `banAlt` are shown plain, so no marks there.
- **`passage`**: 8 to 14 short sentences of connected Korean that set the scene before the conversations, polite 해요 by default (`lv:"ban"` for 반말):
  ```js
  passage:{title:"우리 동네 식당", intro:"English line on what this is.", lines:[["{반찬}이 많이 나와요.","Lots of side dishes come out."], ...]}
  ```
  Write it as one person telling you about the place or the routine (a friend explaining, a diary entry), so it introduces most of the words calmly, in an order that follows the event.
- **`dlg`: exactly three conversations of the same scene**, titled `"A: ..."`, `"B: ..."`, `"C: ..."`:
  - **A, the core:** the standard exchange start to finish, using most of the words.
  - **B, same scene, new details and one hitch:** a different day, a different order, one thing goes wrong (no table, sold out, wrong dish). The same words come back recombined.
  - **C, retold or flipped:** someone tells a friend about it in 반말, or the scene from the other side. The same words again, now in casual speech.
  Each has As-spoken `lines` and a `clean` script, with marks in both, plus 2 or 3 `q`. A may run to 12 lines, since a topic covers a whole event.
- **The repetition rule** (the checker fails without it): every vocab word is marked in **3 or more sentences** across the passage and the three As-spoken scripts, and in **at least 2 of the 3 conversations**. That is the floor: aim for 4 to 6 meetings for the core words.
- Practice gets **cloze items automatically**: each run takes 6 marked sentences (`clozeN` to change it), blanks the target word and offers four target words from the topic. The English stays on screen, so only one fits. Add 6 to 10 of your own `ex` items as usual (mc, plus a build or two).
- The Words tab shows, for each word, how many sentences it was met in, the first one, and the rest folded under it.
- **Natural air.** These are the most "real life" lessons on the site: write the As-spoken scripts the way staff and customers actually talk (staff set phrases like 어서 오세요, 몇 분이세요?, 주문하시겠어요?; customers' 저기요, fragments, 네네). Keep the Talk unit's glue (음, 아, 그럼, 근데) where it fits, and don't overdo it.
- Grammar: only what the site already teaches (units 1 to 3), plus staff set phrases taught as chunks.
- Plan rows: Warm-up, Teach, Passage, Conversation A, Conversation B, Conversation C, Words, Say it, Role cards, Check. Session mode opens the Passage tab, the right conversation (by the letter in the title) and the Words tab on those steps. Keep it near 45 minutes.

### Recap card (optional)

Every lesson gets a Recap tab with no extra data: the title, the goals as a "You can" list, every `steps` chain, the first two slide tables, and the first 5 Say-it sentences (or the first 5 slide examples if there is no `say`). It prints on one page with the Print button. To override the derived parts, add:

```js
recap:{ rules:["Short rule, with [markup]."], ex:[["한국어 문장","English"], ...] }  // both optional
```

`rules` replaces the goals list (and the heading becomes "Rules"). `ex` replaces the sentences (at most 5 are shown). Chains and tables always come from the slides.

### Marking new content (`added`)

When you add to a lesson that's already up (a new or changed slide, a practice question in `ex` or `pool`, a Say-it sentence), put `added:"YYYY-MM-DD"` on that object, for example `{added:"2026-12-04", h:"In writing: [와/과]", ...}`. A changed table row or example can't carry a tag, so tag the slide it's on.

- Each tagged item shows a small **New** badge for 30 days: on the slide and its dot, on the practice question, on the Say-it card.
- Anyone who has started the lesson sees an "Added since you were last here" note when they open it, listing the new slides (as links) and the counts of new questions and sentences, with **Practice what's new** (only the new items; it doesn't change the Practice score) and **Got it**. Either one clears the note on that device. The lessons list shows a New chip on the lesson and an "Updated since you last looked" line until then.
- A lesson nobody has started shows no note, since all of it is new to them.
- The checker fails on a malformed or future date. Don't tag content written with a new lesson: it's all new anyway.

## Conventions

- Refer back to earlier lessons by name: "Review 2" for unit 1 lessons, "the linking lesson" for unit 2.
- Use only grammar that's already been taught in examples and drills. Irregular verbs (ㅡ, ㄹ, ㅂ, ㄷ, 르) are taught in `irregulars1` and `irregulars2`, so lessons after them can use irregulars in drills. ㅅ and ㅎ irregulars aren't taught yet.
- Keep the lesson plan to about 30 minutes, ending with "Check: Practice tab."
- Mark wrong examples with ✗ and right ones with ✓ inside the `ex` English.

## What later features will change

Lessons moved into their own files on 2026-11-23; the object shape didn't change. Planned features (`docs/ROADMAP.md`), such as Session mode, will be optional fields like `say` and `dlg`, so lessons without them keep working.
