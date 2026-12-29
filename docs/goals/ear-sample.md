# Goal: a timed listening drill, "Catch it", where real people ask three everyday staff questions and the learner answers faster and faster

## Why / who uses it
The learner knows the words but recognises them about 10 seconds too late when a real person says them. The gap is speed, not knowledge.
Computer voices are too clean to train this, so the drill uses short clips of real people.
Used by one adult beginner on a 14 inch touchscreen laptop first, phone second. This is a sample, to find out whether the format works before more is built.

The learner's complaint about the last drill (the hotel scene): it felt like "answering blindly" and "learning the right thing by hitting a wall".
So each sound is met before it is tested, and a miss teaches the sound.

## The three phrases

| id | Phrase | How it sounds | What they are asking (the answer tile) |
|---|---|---|---|
| gae | 몇 개 (as a question) | 멷 깨 | How many things? |
| need | 필요하세요? | 피료하세요 | Do you need something? |
| give | 뭐 드릴까요? | close to its spelling, said fast | What would you like? |

Dropped 2026-12-28 for lack of clips: bun, 몇 분이세요? or 몇 분이신가요? (How many people?). It can come back when 3 good clips turn up.

Finale: 몇 개 필요하세요? (멷 깨 피료하세요) joins the first two. No real clip of it was found, so it uses the device voice and is labelled "computer voice".

## Done when

| # | Criterion | Check that can fail | Evidence to show |
|---|---|---|---|
| 1 | Clip list `scenes/ear-clips.js` has at least 5 clips each for gae, need and give. Each phrase uses at least 3 different videos and no more than 2 clips from one video. | `node tools/ear-test.mjs` counts them | Test output |
| 2 | Every clip was opened in a real browser and looked at while it played. From load until the answer, nothing visible gives the answer away: no burned-in subtitles, romanization or translation of the phrase, and no YouTube title or end overlay showing the phrase or its meaning. The video can be embedded. The caption shows the phrase as a real question with the meaning in the table (몇 개 meaning "several" is rejected; so are teachers explaining or quoting it). No clip contains another of the three phrases, or 몇 분이세요/몇 분이신가요, or someone answering the question. No range is used twice. | Per-clip browser check with screenshots near the start, middle and end of the range; ear-test checks overlaps and other phrases in the caption text | Table of every kept clip: phrase, video id, start, end, caption line, screenshot result. Plus the count rejected, by reason |
| 3 | Each range lasts 1.5 to 8 seconds, covers the whole caption line containing the phrase, and ends with that line. The phrase is at or near the end of the line. | Compare the range with the video's caption timing; duration limits are in ear-test | Test output, and the timing source per clip in the table. The final report says the exact end of the spoken phrase was not checked by ear |
| 4 | Meet first: before the first timed question on a phrase, the learner has heard one clip of it with its spelling and its sound shown side by side, the changed parts coloured (give has none: label it "said as spelled"). A returning learner can skip this in one tap. | Scripted run | Screenshot of a meet card; script output showing order |
| 5 | Timed question: a clip plays with no text of what is said, and three answer tiles, one per phrase, that stay in the same positions all run. Tiles work from the moment the caption line with the phrase starts. The clock starts when the clip ends. Answer time is tap minus clip end, never below 0. | Scripted run with a stubbed player and stubbed clock | Script output |
| 6 | The clock steps 10, 6, 4, 2 seconds, per phrase, and the step is kept between runs and reloads. Two in-time right answers in a row move down one step; any step change resets the streak. When time runs out the question stays open: a later right answer is "slow", resets the streak and keeps the step. A wrong answer, before or after time runs out, is a miss: streak reset, one step back toward 10. | ear-test covers each transition and both ends; all-correct runs ask at 10, 10, 6, 6 in run 1 and 4, 4, 2, 2 in run 2 | Test output |
| 7 | A miss teaches: the tapped tile flashes, the right tile is highlighted, and a card shows its meaning with spelling beside sound. The card stays until tapped and offers replay of the same clip. The missed phrase then swaps into one of the next 3 questions with a different clip, keeping 12 questions and 4 per phrase. If it is too late to swap, that phrase leads the next run. | Scripted run, with misses at questions 1, 6 and 12 | Screenshot (of gae or need) and script output |
| 8 | A run is 12 questions, 4 per phrase, then the finale. While a phrase has 2 or more clips left, the same clip never plays in two questions in a row; the same phrase never comes up more than twice in a row; the order differs between runs. The finale plays in the device voice, labelled "computer voice", with no text until answered. Either the gae or the need tile is right, and the card then shows how both halves join. It does not affect the ladder or the medians. With no Korean voice it is skipped with a one line message. | ear-test over 500 generated runs, some with misses and dropped clips; scripted finale with and without a voice | Test output, script output, screenshot of the finale card |
| 9 | "Bad clip" is on every question. It drops that clip on that device for good, does not count the question, and replaces it with another clip of the same phrase. A drop can be undone. The last clip of a phrase cannot be dropped, and the button says so. | Scripted run, including after a reload | Script output |
| 10 | Never stuck: a clip that reports an error is replaced by another of the same phrase, with a one line message. If playback has not started after 8 seconds (slow network, or an ad), it says so and offers Skip, but keeps waiting; the clock never runs before the clip has really played. If the browser blocks autoplay, it shows "Tap to play". After 3 errors in a row, or with no connection, it stops and offers retry or the hotel scene. | Scripted run for each: error, slow start, blocked autoplay, 3 errors, offline | Script output and one screenshot |
| 11 | The end screen shows, for each phrase, the median answer time of right answers this run beside the previous run (first run: no previous), how many were in time, slow and missed, the current clock step, and one next step. Results survive a reload. No streak counts shown. | Scripted run, two runs, with a reload between | Screenshot after run 2 |
| 12 | The full drill runs with real YouTube playback in a real browser from the pushed branch's githack link: at least one whole run, with sound state confirmed as playing and not muted. | Claude in Chrome | Screenshots of a question, a miss and the end screen |
| 13 | Layout: at 1280x760 the video, clock and all three tiles are visible without scrolling; at 390 px wide the video and tiles are visible together at 844 px tall. Tiles are at least 56 px high. The video is at least 200x200 px and nothing covers it. | Headless screenshots at both sizes plus measured sizes | Screenshots and measurements |
| 14 | Opens in one tap from the home page, and links to and from the hotel scene. Everything that worked before still works: `node tools/check.mjs` passes and the hotel scene completes 50 scripted runs. | Checker, scripted runs | Output |
| 15 | The Korean in the drill (phrases, sound spellings, any explanation) passes a separate grammar and pronunciation review by an agent that did not write it. | Review with `docs/briefs/grammar-review.md` | Reviewer's findings and what was done with each |

## Must not change
- Lessons, scores, the Sheet sync, the Apps Script and the hotel scene's behaviour. New results stay in localStorage under a new key.
- `docs/LESSONS.md` Review rules, CRLF line endings, cache-busters (`node tools/stamp.mjs` before `node tools/check.mjs`).
- The branch `main`. Nothing is merged or shipped in this run.

## Out of scope
- More phrases, other scenes, downloading or storing any audio or video, transcription tools, accounts, paid services, a second player.

## Decisions already made
- Work on the existing branch `scene-drills`, in its worktree. Stop at a preview.
- YouGlish (https://youglish.com/pronounce/<phrase>/korean) is only for finding clips; its pages list video id, start, end and caption. The app plays them with YouTube's own IFrame player, credited, so only checked clips can play.
- The learner taps what is being asked. Speaking is not part of this drill.
- Slow is not wrong.
- Plain look, no illustrations. No streaks. Big touch targets. No typing.
- Pure logic (the ladder, run order, scoring) lives in a file Node can load, so ear-test can test it.

## Assumptions
- "Different speakers" is approximated by different videos. Whether a clip sounds clear cannot be checked by Claude; the learner judges that with "Bad clip".
- A viewer's own YouTube settings may turn captions on. The page tells the learner once to turn them off.
- YouTube refuses to play inside a page opened as file://, so the preview link is githack, not a local file.
- Headless Edge may be refused by YouTube ("confirm you're not a bot"), so real playback is checked in Chrome and logic is checked with a stub.

## Stop and ask only if
- Chrome is not connected, or a site permission blocks YouTube or githack, so criteria 2 and 12 cannot be checked.
- Fewer than two phrases have enough clips. A phrase that falls short after every available hit was checked is dropped (learner's ruling 2026-12-28), with the counts reported; the number per phrase is not lowered and no bad clip is let in. If gae or need is dropped, the finale goes too.
- Anything would need money, a sign-in, or credentials.
- Two criteria contradict each other.

## For the learner's review (not pass or fail)
- Are the clips clear enough to hear, and natural?
- Does it feel like getting faster, or like another wall?
- Is 2 seconds a fair last step?

## Decision log (filled in during the run)
- 2026-12-27: YouGlish ran out for bun, so YouTube search was also tried (role-plays, restaurant vlogs, sketches), reading each video's own transcript panel. Same clip rules.
- 2026-12-27: Clip times come from YouGlish caption lines, which are whole seconds only. A line shown as 1 second long may really pass the 1.5 second minimum, but that is not proven.
- 2026-12-27: Stopped under "Stop and ask": bun is short of clips. No clip list and no interface were built, and no criterion was changed.

- 2026-12-28 (learner's ruling): bun also accepts 몇 분이신가요?, a politer form with the same meaning. The clip counts in criterion 1 stay as they were.
- 2026-12-28 (learner's ruling): cartoon voices are fine.
- 2026-12-28: Exact caption times can be measured by playing the clip on YouTube with Korean captions on and logging when each line appears and goes. Use this for every kept clip.
- 2026-12-28: One look is not enough. Two bun clips looked clean at first and showed the phrase a second or more later, so every clip needs looks through its whole range.
- 2026-12-28: Clips credited to a synthetic voice are rejected, since the drill exists to train on real speech.
- 2026-12-28 (learner's ruling): bun is dropped for now, and any other phrase that falls short is dropped the same way. Criteria 1, 2, 5, 7, 8 and 13 now say three phrases, three tiles and 12 questions; nothing else in them changed.
- 2026-12-28: three tiles, not four with a spare. A tile that is never right would be learned as one to ignore.

- 2026-12-28: exact line times come from each video's own caption file, read in the browser. A short line gets a lead-in, so the range passes 1.5 seconds and still ends with the line. Tiles open at the line, not at the lead-in.
- 2026-12-28: many videos have an English dub, and youtube.com picked it. The embedded player played "Korean original" with its language set to Korean and to English; the app asks for Korean. An embedded player does not tell the app which track it plays.
- 2026-12-28: each clip was looked at as a sheet of 12 frames, about 0.2 s apart, taken while it played, and again paused in the embedded player, which is what stays on screen while the clock runs.
- 2026-12-28: the scenery can still hint (a squat counter, food on a table). Only text with the phrase or its meaning rejects a clip.
- 2026-12-28: a hidden tab (another app, a locked phone) pauses the run and asks the open question again.
- 2026-12-28: "Bad clip" also works on the card after a miss, and takes the miss back.

- 2026-12-28: an independent review failed criteria 7, 8 and 10 on cases the tests did not reach (two misses in a row, switching apps or losing the connection around an answer, Start before the player is ready). All were fixed, each with its own check in ear-ui-test or ear-test.
- 2026-12-28: at most 3 of the last 6 questions are one phrase. Without that, two misses in a row could leave no order that brings both back within 3.
- 2026-12-28: 안 필요하세요? ("don't you need one?") is kept as a "do you need something" clip. The answer it asks for is the same.

- 2026-12-28: YouTube can show its captions before a clip starts in a browser that has never used it. They are now switched off when YouTube reports that they loaded, not only once the clip plays.
- 2026-12-28: twice in real Chrome, a Start pressed at once after opening the page did not play, and "Tap to play" was lost or did not start the clip. The exact cause was not found and it did not come back in the later tries. "Tap to play" and "Skip this clip" are now always offered on a slow start.
- 2026-12-28: a clean automated Edge never gets video from YouTube, not even in a bare embed, so real playback is checked in normal Chrome only.

## Status (filled in during the run)
2026-12-28: clips done, drill built on this branch. 15 clips, 5 per phrase; no other phrase had to be dropped.
Full real run on the preview link (commit 0861661, Chrome, one miss on purpose): 12 answers, 4 per phrase, player not muted, every clip stopped within 0.05 s of its end. Not tried on a phone.

| Clip | Video | Start | Line starts | End | Caption line | Looks |
|---|---|---|---|---|---|---|
| gae1 | `IN51tkDXKIs` | 1874.10 | 1875.19 | 1876.12 | 몇 개 했어요? | clean, 12 frames and paused |
| gae7 | `IN51tkDXKIs` | 2861.30 | 2862.67 | 2863.31 | 몇 개예요? | clean, 12 frames and paused |
| gae3 | `vIUSE2dhuok` | 110.30 | 111.41 | 112.27 | 그쪽에는 몇 개예요? | clean, 12 frames and paused |
| gae4 | `E-GPQ8HEDhA` | 492.00 | 492.26 | 493.95 | 그러니까 이게 다 몇 개예요 | clean, 12 frames and paused |
| gae5 | `-KP9C_kwhGA` | 143.50 | 143.68 | 146.20 | 되게... 브러쉬가 지금 몇 개야 | clean, 12 frames and paused |
| need1 | `sIFpXy6TeQ4` | 76.40 | 76.73 | 78.12 | 여기요. 현금영수증 필요하세요? | clean, 12 frames and paused |
| need2 | `QbE6-CrVghs` | 188.40 | 188.92 | 190.37 | 그래픽 카드 하나 안 필요하세요? | clean, 12 frames and paused |
| need3 | `KsQoINbFBrw` | 102.60 | 103.89 | 104.63 | 봉투 필요하세요? | clean, 12 frames and paused |
| need4 | `FdJhqTRYAio` | 75.70 | 76.01 | 77.60 | 어... 봉투 필요하세요? | clean, 12 frames and paused |
| need5 | `YDdm4pcpPvk` | 169.40 | 170.36 | 171.39 | 영수증 필요하세요? | clean, 12 frames and paused |
| give1 | `C7Ml74VmpZg` | 464.00 | 464.32 | 466.08 | 뭐 드릴까요? | clean, 12 frames and paused |
| give2 | `nK5Ac1Tu5_U` | 52.40 | 52.96 | 54.45 | 아유 어서 오세요. 뭐 드릴까요? | clean, 12 frames and paused |
| give3 | `4GVit9Kl0c8` | 10.45 | 10.56 | 13.44 | 네. 어서 오세요 손님. 뭐 드릴까요? | clean, 12 frames and paused |
| give4 | `47Ns7ZZ78cE` | 284.60 | 285.53 | 286.50 | 뭐 드릴까요? | clean, 12 frames and paused |
| give5 | `7QhY4BX0CAQ` | 51.40 | 51.72 | 53.14 | 네~ 뭐 드릴까요~? | clean, 12 frames and paused |

Rejected in this last pass, 14 clips:

| Why | Count | Clips |
|---|---|---|
| Phrase printed on the picture | 11 | `IN51tkDXKIs` 257, `23zwMS77gFI` 569, `jRmhrESYWog` 61 and 179, `RxGCmd9VqF4` 202, `T1KD8CU2qbQ` 555, `KveqnbOtTwA` 25 and 164, `MtuL9ZmIaCs` 87, `El-hPEnDz5Y` 150 and 192 |
| Stops on a caption with the count, "7개 성공" | 1 | `23zwMS77gFI` 651 |
| An exclamation, not a question | 1 | `-KP9C_kwhGA` 632 |
| Really means "what else do you need?" | 1 | `2-7w-SRHQa4` 139 |

Rejected before that: 11 bun clips (13 more bun videos on second look), and the hits for give and need that were not shortlisted, which the first pass did not list one by one.

Not checked by ear: whether a clip is clear, and the exact moment the phrase ends. "Bad clip" is there for that.

### Earlier searches
2026-12-28: STILL STOPPED at criterion 1, on bun. Nothing built; criteria 1 to 15 are all still open.

Second bun search: 몇 분이신가요 has no YouGlish hits. 87 more YouTube videos opened (118 in all, 16 with no transcript). Still 1 usable clip of 3: `_u7NJy6rJS4` 47.44 to 48.95 (1.51 seconds, measured; its last moment not yet looked at).

| Rejected in the second search | Why |
|---|---|
| `gsLGrFghZLk`, `-11--LSPNB0`, `6qFjPVFb4j8`, `2AyhAlKhQhc`, `gteLLCov3ls`, `oincMBGt-oU`, `NiaM1RO4q1M`, `wd-EtvIPdzU`, `WmlDeoKhX8w`, `4qJalkA6bms` | Phrase or its meaning printed on the picture |
| `HiAtNuqRW1U` | Prints the dialogue as it is spoken, and the answer is in the same caption line |
| `xdViLVaiaFw` | Synthetic voice (credited), and no captions on its text-free part |
| `9e7LZ2QnHqQ` | Real restaurant, but the server says 세 명이요? |

The table below is from the first search, 2026-12-27.

No clip below has had its full start, middle and end check. "Clean" means one or two looks with captions off showed no phrase or translation. Nothing was checked by ear.

| id | Needed | Searched | Possible clips so far |
|---|---|---|---|
| bun | 3, from 3 videos | All 11 YouGlish hits (5 videos), plus 31 YouTube videos (6 had no transcript) | 1 at most: `_u7NJy6rJS4` 47 to 48 (1 second by whole-second timing) |
| give | 5 | All 28 hits for the phrase, and 5 for the shorter spelling | 5 clean: `C7Ml74VmpZg` 464, `nK5Ac1Tu5_U` 52, `4GVit9Kl0c8` 10, `47Ns7ZZ78cE` 285, `7QhY4BX0CAQ` 51 |
| need | 5 | All 33 hits | 3 clean: `sIFpXy6TeQ4` 76, `QbE6-CrVghs` 188 (says "don't you need"), `El-hPEnDz5Y` 192 (learner story). 4 more clean but 1 second long by whole-second timing: `KsQoINbFBrw` 103, `FdJhqTRYAio` 76, `YDdm4pcpPvk` 170, `2-7w-SRHQa4` 139 |
| gae | 5 | 15 of 21 hits for one wording | Plenty by caption, none looked at: `IN51tkDXKIs`, `23zwMS77gFI`, `RxGCmd9VqF4`, `jRmhrESYWog`, `vIUSE2dhuok` |

bun hits rejected: 7 teacher explaining (`rK1RzOTHrRs`), 1 quoted with the phrase written on screen (`Sczfrj8AeZs`), 1 phrase burned in (`0mcB1GEC5c4`), 1 customer answering in the same caption line (`O45JVOxbY3M`).
Near miss: `gsLGrFghZLk` 47 says 몇 분이신가요, a different form.
Most give and need clips are cartoons, several from one channel, so voices may repeat across videos.
