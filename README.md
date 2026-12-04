# 우리 한국어 교실

Korean lessons for after the KSM textbook, in five units:

- **New lessons** (Unit 2): grammar that picks up where class stopped (past tense, plans, linking, 반말, requests, irregulars, comparisons, -(으)면, reasons, modifiers, -(으)ㄹ 수 있다 and more).
- **Talk like people talk** (Unit 3): fillers, reactions, connectors, softeners, trailing endings and spoken word order.
- **Scenarios** (Unit 4): real situations that combine several lessons, opened once the lessons they build on are done.
- **Topics** (Unit 5): everyday words learned in context, from a passage and three conversations.
- **Review from class** (Unit 1): the seven KSM class topics.

Each lesson has slides, a Study together session plan, practice, Say-it sentences (polite and 반말), dialogues and a recap. There's also a Say-it Gym, a Number Gym, a mixed review and a shared Progress page.

The lesson text is original. Each lesson links to the matching free lesson on [How to Study Korean](https://www.howtostudykorean.com/).

The site is plain files with no build step: `index.html` (the page shell), `styles.css`, `app.js` (all the code), and `lessons/` (`sources.js` plus one file per lesson, loaded in teaching order). It still works when `index.html` is opened by double-click. Progress is saved in each browser. When `SHEET_URL` is set, finished quizzes are also logged to a Google Sheet, so the Progress page can show everyone's scores.

## 1. Shared progress sheet (once, about 5 minutes)

1. Go to <https://sheets.new> and name the sheet "우리 한국어 progress".
2. **Extensions → Apps Script**. Delete what's in `Code.gs` and paste in [`apps-script/Code.gs`](apps-script/Code.gs). Save.
3. **Deploy → New deployment**. Click the gear and pick **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**, approve the permissions prompt (Google warns because the script is unverified: Advanced → Go to project), then copy the **Web app URL** (ends in `/exec`).
5. In `app.js`, set `const SHEET_URL = "https://script.google.com/macros/s/…/exec";`, then commit and push.

The script keeps scores on a **Log** tab and saved sentences (My sentences) on a **Saved** tab, which it creates itself. The sheet stores only the name each person types on the site, their scores and the sentences they save. Anyone who has the `/exec` URL could read or add rows, so use first names or nicknames.

If you edit `Code.gs` later, use **Deploy → Manage deployments → Edit → New version**. That keeps the same URL.

## 2. Hosting (GitHub Pages, free)

The repo is served from the `main` branch root. After pushing, the site is at `https://<your-github-username>.github.io/uri-hangugeo/`.

## Adding lessons

Full guide: [`docs/LESSONS.md`](docs/LESSONS.md). Run `node tools/stamp.mjs` (updates the `?v=` cache-busters in `index.html`) and `node tools/check.mjs` before committing. In short: add a file to `lessons/` with one `LESSONS.push({...});` call shaped like the others, and a `<script>` line for it in `index.html` (slides, vocab, ex, plan, talk, after, src). Practice items are `{k:"mc", q, c:[correct, ...wrong], why}` or `{k:"build", q, ok:[accepted sentences], x:[extra wrong tiles]}`. Set `unit:2` for a new lesson (unit 1 is review). Optional `pool:[...]` plus `poolN` adds that many random extra questions to each practice run. Lesson ids must be lowercase letters, digits or dashes (2-24 characters); the Sheet script accepts any id of that shape, so new lessons need no script change.
