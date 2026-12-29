// Checks "Catch it": the clip list and the rules. node tools/ear-test.mjs
// The page itself is tested by tools/ear-ui-test.mjs.
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { EAR_PHRASES, EAR_FINALE, EAR_CLIPS } = require('../scenes/ear-clips.js');
const L = require('../scenes/ear-logic.js');
let n = 0, failed = 0;
const ok = (c, what) => { n++; if (!c) { failed++; console.log('FAIL', what); } };
const ids = EAR_PHRASES.map(p => p.id);

// ---- clips (criteria 1 to 3)
const NEEDS = { gae: 5, need: 5, give: 5 };
const SAYS = { gae: /몇\s*개/, need: /필요하세요/, give: /뭐\s*드릴까요/, bun: /몇\s*분이(세|신가)요/ };
ok(ids.join() === Object.keys(NEEDS).join(), 'phrases are gae, need, give');
for (const p of ids) {
  const c = EAR_CLIPS.filter(x => x.p === p), per = {};
  c.forEach(x => per[x.v] = (per[x.v] || 0) + 1);
  console.log(`${p}: ${c.length} clips from ${Object.keys(per).length} videos, at most ${Math.max(...Object.values(per))} from one`);
  ok(c.length >= NEEDS[p], `${p}: at least ${NEEDS[p]} clips`);
  ok(Object.keys(per).length >= 3, `${p}: at least 3 videos`);
  ok(Math.max(...Object.values(per)) <= 2, `${p}: at most 2 clips from one video`);
}
ok(new Set(EAR_CLIPS.map(c => c.id)).size === EAR_CLIPS.length, 'clip ids differ');
for (const c of EAR_CLIPS) {
  const len = c.e - c.s;
  ok(len >= 1.5 && len <= 8, `${c.id}: lasts ${len.toFixed(2)} s, allowed 1.5 to 8`);
  ok(c.s <= c.line && c.line < c.e, `${c.id}: covers the whole caption line`);
  ok(/^[\w-]{11}$/.test(c.v) && c.by && !c.by.startsWith('@'), `${c.id}: video id and credit`);
  ok(SAYS[c.p].test(c.cap), `${c.id}: the caption has the phrase`);
  ok(c.cap.replace(/[\s?.~]/g, '').length - c.cap.replace(/[\s?.~]/g, '').search(new RegExp(SAYS[c.p].source.replace('\\s*', ''))) <= 8, `${c.id}: the phrase ends the line`);
  for (const o in SAYS) if (o !== c.p) ok(!SAYS[o].test(c.cap), `${c.id}: caption also has ${o}`);
  for (const d of EAR_CLIPS) if (d !== c && d.v === c.v) ok(d.e <= c.s || d.s >= c.e, `${c.id} and ${d.id} overlap`);
}
ok(EAR_FINALE.either.join() === 'gae,need', 'finale takes either half');

// ---- the clock (criterion 6)
const at = (step, streak = 0) => ({ step, streak }), is = (a, s, k) => a.step === s && a.streak === k;
ok(L.STEPS.join() === '10,6,4,2', 'steps');
for (let s = 0; s < 4; s++) for (let k = 0; k < 2; k++) {
  const up = Math.min(s + 1, 3);
  ok(is(L.climb(at(s, k), 'in'), k ? up : s, k ? 0 : 1), `in time from ${s}/${k}`);
  ok(is(L.climb(at(s, k), 'slow'), s, 0), `slow from ${s}/${k}`);
  ok(is(L.climb(at(s, k), 'miss'), Math.max(s - 1, 0), 0), `miss from ${s}/${k}`);
}
ok(L.judge(true, 0, 10) === 'in' && L.judge(true, 10, 10) === 'in' && L.judge(true, 10.01, 10) === 'slow', 'right: in time or slow');
ok(L.judge(false, 0, 10) === 'miss' && L.judge(false, 99, 10) === 'miss', 'wrong is a miss before and after the clock');
{ let l = L.fresh(); const asked = []; for (let i = 0; i < 8; i++) { asked.push(L.STEPS[l.step]); l = L.climb(l, 'in'); } ok(asked.join() === '10,10,6,6,4,4,2,2', 'all right: ' + asked); console.log('clock, all right, two runs:', asked.join(' ')); }

// ---- 500 runs (criteria 7 and 8)
let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
let last = '', lead = [], missed = 0, back = 0, late = 0, dropped = 0;
for (let run = 0; run < 500; run++) {
  let o = L.order(ids, lead, last, rnd); const start = o.join(), led = lead; lead = [];
  ok(start !== last, `run ${run}: order differs from the last run`);
  ok(led.every((p, i) => o[i] === p), `run ${run}: late misses lead`); last = start;
  const out = [], used = {}, missRate = [0, .2, .6][run % 3], dropRate = run % 2 ? .15 : 0; let prev = null, avoid = {}, owed = {};
  for (let i = 0; i < o.length; i++) {
    const p = o[i], left = () => EAR_CLIPS.filter(c => c.p === p && !out.includes(c.id)).length;
    const had = left(), no = avoid[p] || (prev && prev.p === p ? prev.id : null);
    let c = L.pick(EAR_CLIPS, p, { out, avoid: no, used, rnd });
    if (rnd() < dropRate && left() > 1) { out.push(c.id); dropped++; c = L.pick(EAR_CLIPS, p, { out, avoid: no, used, rnd }); }
    ok(c && c.p === p && !out.includes(c.id), `run ${run} q${i}: a clip of the phrase`);
    if (left() > 1) ok(!prev || prev.id !== c.id, `run ${run} q${i}: same clip twice in a row`);
    if (left() > 1 && avoid[p]) ok(c.id !== avoid[p], `run ${run} q${i}: a different clip after a miss`);
    for (const k in owed) if (k !== p) ok(i < owed[k], `run ${run} q${i}: ${k} was owed by now`);
    delete owed[p]; avoid[p] = null; used[c.id] = (used[c.id] || 0) + 1; prev = c;
    if (rnd() < missRate) {
      missed++; avoid[p] = c.id; const x = L.comeBack(o, i, owed, rnd);
      if (x) { back++; o = x; owed[p] = i + 3; ok(o.slice(i + 1, i + 4).includes(p), `run ${run} q${i}: comes back within 3`); }
      else { late++; ok(!o.slice(i + 1).includes(p), `run ${run} q${i}: gave up while one was left`); if (!lead.includes(p)) lead.push(p); }
    }
  }
  ok(o.length === 12 && ids.every(p => o.filter(x => x === p).length === 4), `run ${run}: 12 questions, 4 each`);
  ok(L.calm(o), `run ${run}: a phrase more than twice in a row`);
}
console.log(`500 runs: ${missed} misses, ${back} came back within 3, ${late} led the next run, ${dropped} clips dropped`);

// ---- end numbers (criterion 11)
ok(L.median([]) === null && L.median([3, 1, 2]) === 2 && L.median([4, 1, 2, 3]) === 2.5, 'median');
{ const s = L.sum([{ p: 'gae', r: 'in', secs: 1 }, { p: 'gae', r: 'slow', secs: 11 }, { p: 'gae', r: 'miss', secs: 50 }], ids); ok(s.gae.med === 6 && s.gae.in === 1 && s.gae.slow === 1 && s.gae.miss === 1 && s.need.med === null, 'summary leaves misses out of the median'); }
console.log(failed ? `${failed} of ${n} checks FAILED` : `OK: ${n} checks passed`);
process.exit(failed ? 1 : 0);
