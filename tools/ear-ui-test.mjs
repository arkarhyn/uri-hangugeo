// Clicks through "Catch it" in headless Edge or Chrome with a stand-in player and a clock moved by hand.
//   node tools/ear-ui-test.mjs [folder for screenshots]
// Real YouTube playback is not covered here: that is checked by hand in a normal browser.
import http from 'http'; import fs from 'fs'; import os from 'os'; import path from 'path';
import { spawn } from 'child_process'; import { fileURLToPath } from 'url';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url))), shots = process.argv[2] || '';
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(f => fs.existsSync(f));
const MIME = { html: 'text/html', js: 'text/javascript', css: 'text/css', webmanifest: 'application/json', png: 'image/png' };
const server = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[f.split('.').pop()] || 'text/plain' }); fs.createReadStream(f).pipe(r); });
await new Promise(r => server.listen(0, '127.0.0.1', r)); const base = `http://127.0.0.1:${server.address().port}/`;
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'ear-ui-'));
// --do-not-de-elevate: from an elevated session the browser otherwise restarts itself, and kill() misses the real one
const br = spawn(exe, ['--headless=new', '--do-not-de-elevate', '--disable-gpu', '--no-first-run', '--mute-audio', '--remote-debugging-port=0', `--user-data-dir=${prof}`, 'about:blank'], { stdio: 'ignore' });
const portFile = path.join(prof, 'DevToolsActivePort'); let wsUrl = '';
for (let k = 0; k < 200 && !wsUrl; k++) { await new Promise(r => setTimeout(r, 100)); if (fs.existsSync(portFile)) { const [port, url] = fs.readFileSync(portFile, 'utf8').trim().split(/\r?\n/); if (url) wsUrl = `ws://127.0.0.1:${port}${url}`; } }
if (!wsUrl) { console.log('FAIL browser did not start'); br.kill(); process.exit(1); }
const ws = new WebSocket(wsUrl); await new Promise(r => ws.onopen = r);
let id = 0; const wait = new Map(), errs = {};
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { const w = wait.get(m.id); wait.delete(m.id); m.error ? w.no(new Error(m.error.message)) : w.ok(m.result); }
  else if (m.method === 'Runtime.exceptionThrown') (errs[m.sessionId] ||= []).push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); };
const send = (method, params = {}, sessionId) => new Promise((ok, no) => { wait.set(++id, { ok, no }); ws.send(JSON.stringify({ id, method, params, sessionId })); });

// ---- put in the page before its own scripts
const STUB = `(()=>{
  const T=window.__T={t:1000,q:[],n:0}; window.EAR_CLOCK={now:()=>T.t,later:(f,ms)=>{T.q.push({id:++T.n,at:T.t+ms,f});return T.n},stop:id=>{T.q=T.q.filter(x=>x.id!==id)}};
  window.adv=async ms=>{ const to=T.t+ms; for(;;){ await 0; await 0; const d=T.q.filter(x=>x.at<=to).sort((a,b)=>a.at-b.at||a.id-b.id)[0]; if(!d) break; T.q.splice(T.q.indexOf(d),1); T.t=Math.max(T.t,d.at); d.f(); } T.t=to; await 0; };
  window.__yt={mode:"ok",delay:400,loads:[]};
  if(!/noapi/.test(location.search)) window.YT={Player:class{ constructor(el,o){ this.o=o; const d=document.getElementById(el), f=document.createElement("iframe"); f.id=el; f.srcdoc="<body style='background:#345;margin:0'>"; d.replaceWith(f); this.st=-1; this.f=f; window.__pl=this; const real=this.loadVideoById; this.loadVideoById=undefined; setTimeout(()=>{ this.loadVideoById=real; o.events.onReady(); },/late/.test(location.search)?700:0); }
    loadVideoById(v){ this.v=v; __yt.loads.push(v.videoId); this.base=v.startSeconds; this.st=-1; this.mode=__yt.mode; this.from=T.t+__yt.delay; if(this.mode==="error"){ EAR_CLOCK.later(()=>{ if(this.v===v) this.o.events.onError({data:150}); },200); } if(this.mode==="blocked"||this.mode==="flash") EAR_CLOCK.later(()=>this.o.events.onAutoplayBlocked(),100); }
    getPlayerState(){ if(this.st===2) return 2; if(this.mode==="slow"||this.mode==="error") return 3; if(this.mode==="blocked") return -1; if(this.mode==="flash") return T.t<this.from?3:T.t<this.from+60?1:5; return T.t>=this.from?1:3; }
    getCurrentTime(){ if(!this.v) return 0; if(this.st===2) return this.held; if(this.mode==="flash"&&T.t>=this.from+60) return 0; return this.getPlayerState()===1?this.base+(T.t-this.from)/1000:this.base; }
    pauseVideo(){ if(this.v&&this.st!==2){ this.held=this.getCurrentTime(); this.st=2; } }
    playVideo(){ this.base=this.getCurrentTime(); this.st=-1; this.mode="ok"; this.from=T.t; }
    go(){ this.mode="ok"; this.from=T.t; }
    unloadModule(m){ (window.__un=window.__un||[]).push(m); } setOption(){} destroy(){ this.f.remove(); } },PlayerState:{}};
  window.__spoken=[]; const vs=/novoice/.test(location.search)?[]:[{name:"Microsoft SunHi Online (Natural)",lang:"ko-KR"}];
  Object.defineProperty(window,"speechSynthesis",{value:{getVoices:()=>vs,speak:u=>__spoken.push(u.text),cancel(){}}}); window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};
  if(/fast/.test(location.search)){ const s=window.setTimeout.bind(window); window.setTimeout=(f,ms,...a)=>s(f,(ms||0)/200,...a); }
  let line=true; Object.defineProperty(navigator,"onLine",{get:()=>line}); window.__line=v=>line=v;
  let vis="visible"; Object.defineProperty(document,"visibilityState",{get:()=>vis}); window.__vis=v=>{ vis=v; document.dispatchEvent(new Event("visibilitychange")); };
  // ---- helpers for the scripts below
  window.$1=s=>document.querySelector(s); window.clk=async s=>{ const b=$1(s); if(!b) throw Error("no "+s); if(b.disabled) throw Error(s+" is disabled"); b.click(); await adv(0); };
  window.E=()=>__ear(); window.txt=()=>$1("#app").innerText;
  window.until=async(f,max=30000)=>{ for(let k=0;k<max;k+=50){ if(f()) return; await adv(50); } throw Error("never: "+f); };
  window.open_=()=>until(()=>E().q&&E().q.open&&!E().q.done); window.ended=()=>until(()=>E().q&&E().q.end!=null&&!E().q.done);
  window.wrong=p=>({gae:"give",need:"gae",give:"need"})[p];
  window.meetAll=async()=>{ while($1("#etnext")&&!E().q){ await until(()=>!$1("#etnext").disabled); await clk("#etnext"); } };
  window.right=async(ms=500)=>{ await ended(); await adv(ms); const i=E().run.i; await clk('[data-p="'+E().q.p+'"]'); await until(()=>!E().run||!E().q||E().run.i>i); };
  window.miss=async()=>{ await ended(); await adv(300); const q=E().q; await clk('[data-p="'+wrong(q.p)+'"]'); return q; };
  window.results=async()=>{ await until(()=>$1("#etagain")&&!E().q); await clk('[data-p="gae"]'); await clk("#etnext"); };
})();`;
const out = [], line = (s, ok, what) => { out.push([s, ok, what]); };
async function page(url, size = [1280, 760]) {
  const { browserContextId } = await send('Target.createBrowserContext'), { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId, width: size[0], height: size[1] });
  const { sessionId: s } = await send('Target.attachToTarget', { targetId, flatten: true });
  await send('Page.enable', {}, s); await send('Runtime.enable', {}, s); await send('Network.enable', {}, s);
  await send('Network.setBlockedURLs', { urls: ['*youtube.com*', '*script.google.com*', '*googleapis.com*'] }, s); await send('Network.setBypassServiceWorker', { bypass: true }, s);
  await send('Page.addScriptToEvaluateOnNewDocument', { source: STUB }, s); await send('Emulation.setDeviceMetricsOverride', { width: size[0], height: size[1], deviceScaleFactor: 1, mobile: size[0] < 500 }, s);
  const P = { s, async ev(f, ...a) { const r = await send('Runtime.evaluate', { expression: `(${f})(...${JSON.stringify(a)})`, awaitPromise: true, returnByValue: true }, s); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; },
    async go(u) { await send('Page.navigate', { url: 'about:blank' }, s); await send('Page.navigate', { url: base + u }, s); for (let k = 0; k < 200; k++) { await new Promise(r => setTimeout(r, 50)); if (await P.ev('()=>document.readyState==="complete"&&typeof route==="function"&&!!document.querySelector("#app").children.length').catch(() => false)) break; } await new Promise(r => setTimeout(r, 60)); },
    async shot(n) { if (!shots) return; const r = await send('Page.captureScreenshot', { format: 'png' }, s); fs.writeFileSync(path.join(shots, n + '.png'), Buffer.from(r.data, 'base64')); } };
  await P.go(url); return P;
}
const tests = {
  async 'meet, question, clock, two runs (4 5 6 8 11)'(ok) {
    const p = await page('index.html');
    ok(await p.ev(() => { const a = [...document.querySelectorAll('.continue a')].find(x => x.hash === '#ear'); a.click(); return !!a; }), 'one tap from home'); await new Promise(r => setTimeout(r, 100));
    ok(await p.ev(() => $1('.schead').innerHTML.includes('#scene-hotel')), 'links to the hotel scene');
    await p.ev(() => clk('#etgo'));
    const met = await p.ev(async () => { const o = []; for (let k = 0; k < 3; k++) { const early = $1('#etnext').disabled, t = $1('.etpair').innerText.replace(/\s+/g, ' '), marks = document.querySelectorAll('.etpair mark').length; await until(() => !$1('#etnext').disabled); o.push({ early, t, marks, q: !!E().q, met: Object.keys(E().rec.met).length }); if (k < 2) await clk('#etnext'); } return o; });
    met.forEach((m, k) => ok(m.early && !m.q && m.met === k + 1, `sound ${k + 1} heard before any question: ${m.t}`));
    ok(met[0].marks === 4 && met[1].marks === 2 && met[2].marks === 0 && /said as spelled/.test(met[2].t), 'changed parts are coloured, give is "said as spelled"');
    await p.ev(() => __T.t); await p.shot('meet-give');
    await p.ev(() => clk('#etnext'));
    const q1 = await p.ev(async () => { const q = E().q, c = EAR_CLIPS.find(x => x.id === E().clip), shut = [...document.querySelectorAll('.ettile')].every(b => b.disabled); const words = txt(); await open_(); const at = __pl.getCurrentTime(); return { shut, at, line: c.line, end: E().q.end, leak: /[가-힣]/.test(words.replace(c.by, '')) }; });
    ok(q1.shut && Math.abs(q1.at - q1.line) < .11, `tiles open when the line starts (${q1.at.toFixed(2)} vs ${q1.line})`); ok(!q1.leak, 'no Korean text while the clip plays'); ok(q1.end === null, 'clock has not started before the clip ends');
    await p.shot('question');
    const early = await p.ev(async () => { await clk(`[data-p="${E().q.p}"]`); const l = E().run.log[0]; await until(() => E().run.i === 1); return l; });
    ok(early.r === 'in' && early.secs === 0, 'a tap before the clip ends counts as 0 s');
    const timed = await p.ev(async () => { await ended(); const at = __pl.getCurrentTime(), c = E().q.clip; const t = E().q.end; await adv(t + 1500 - __T.t); await clk(`[data-p="${E().q.p}"]`); const l = E().run.log[1]; return { secs: l.secs, over: at - c.e }; });
    ok(Math.abs(timed.secs - 1.5) < .001 && timed.over < .06, `tap 1.5 s after the end is ${timed.secs} s; clip stopped ${timed.over.toFixed(3)} s past its end`);
    const seq = await p.ev(async () => { await until(() => E().run.i === 2); const by = {}, pos = new Set(); while (E().run && E().run.i < 12 && !$1('.ettable')) { if (E().run.i >= 12) break; await ended(); const q = E().q; (by[q.p] ||= []).push(q.limit); pos.add([...document.querySelectorAll('.ettile')].map(b => b.dataset.p + b.getBoundingClientRect().left + '/' + b.getBoundingClientRect().width).join()); await right(700); } return { by, pos: pos.size, log: E().run.log.length }; });
    ok(seq.pos === 1, 'tiles never move'); ok(seq.log === 12, '12 questions');
    const fin = await p.ev(() => ({ spoke: __spoken.slice(-1)[0], t: txt(), open: !!$1('[data-p="gae"]:not([disabled])') }));
    ok(fin.spoke === '몇 개 필요하세요?' && /computer voice/.test(fin.t) && !/[가-힣]/.test(fin.t) && fin.open, 'finale speaks, is labelled, shows no Korean');
    await p.ev(() => clk('[data-p="need"]')); ok(await p.ev(() => /몇 개 필요하세요/.test(txt()) && /멷 깨 피료하세요/.test(txt()) && document.querySelectorAll('.ettile.ok').length === 2 && !$1('.ettile.no')), 'finale: need is right, card joins both halves'); await p.shot('finale');
    await p.ev(() => clk('#etnext')); const r1 = await p.ev(() => ({ t: txt(), last: E().rec.last, prev: E().rec.prev, lim: Object.values(E().rec.ladder).map(l => l.step) }));
    ok(/No earlier run/.test(r1.t) && !r1.prev && r1.lim.join() === '2,2,2', 'run 1: no previous, clock now 4 s');
    await p.go('index.html#ear'); ok(await p.ev(() => /last run/i.test(txt()) && E().rec.last.gae.in === 4), 'results survive a reload');
    const r2 = await p.ev(async () => { await clk('#etgo'); const direct = !!E().q, by = {}; while (E().run.i < 12) { await ended(); const q = E().q; (by[q.p] ||= []).push(q.limit); await right(900); } const order2 = E().run.order.join(); await results(); return { direct, by, t: txt(), prev: E().rec.prev, last: E().rec.last, order2 }; });
    ok(r2.direct, 'returning: one tap to the first question'); ok(Object.values(r2.by).every(a => a.join() === '4,4,2,2'), 'run 2 asks at ' + JSON.stringify(r2.by));
    const same = JSON.stringify(r2.prev) === JSON.stringify(r1.last), words = ['Time', 'Before', 'In time', 'Slow', 'Missed', 'Limit', 'Next:'].filter(w => !r2.t.toLowerCase().includes(w.toLowerCase())); ok(same && !words.length && !/streak/i.test(r2.t), `end screen: this run beside the last, counts, clock, next step, no streaks${same ? '' : ' (last run differs)'}${words.length ? ' (missing ' + words + ')' : ''}`); await p.shot('end-run2');
    ok(seq.by && Object.values(seq.by).flat().every(x => x === 10 || x === 6), 'run 1 asks at 10 then 6: ' + JSON.stringify(seq.by)); return p;
  },
  async 'misses at 1, 6 and 12 (7)'(ok) {
    const p = await page('index.html#ear'); await p.ev(async () => { await clk('#etgo'); await meetAll(); });
    const go = await p.ev(async () => {
      const r = []; for (let n = 1; n <= 12; n++) { await ended(); if ([1, 6, 12].includes(n)) {
        const q = await miss(), no = $1(`[data-p="${wrong(q.p)}"]`).classList.contains('no'), good = $1(`[data-p="${q.p}"]`).classList.contains('ok'), card = $1('#etcard').innerText; await adv(60000); const stays = !!$1('#etcard'); const before = __yt.loads.length; await clk('#etagain'); const same = __yt.loads[before] === q.clip.v; await adv(5000);
        const back = E().run.order.slice(n, n + 3).indexOf(q.p), left = E().run.order.slice(n).includes(q.p); r.push({ n, p: q.p, no, good, card: card.replace(/\s+/g, ' ').slice(0, 90), stays, same, back, left, lead: E().rec.lead.slice(), clip: q.clip.id, stillCard: !!$1('#etcard') });
        window.__shot = 1; if (n === 1) window.__first = q; await clk('#etnext'); if (back >= 0) { const st = E(); window.__want = { p: q.p, not: q.clip.id }; } }
        else { const w = window.__want, q = E().q; if (w && q.p === w.p) { r.push({ after: true, diff: q.clip.id !== w.not }); window.__want = null; } await right(); } }
      const o = E().run.order; await results(); return { r, counts: ['gae', 'need', 'give'].map(x => o.filter(y => y === x).length).join(), n: o.length, lead: E().rec.lead };
    });
    for (const m of go.r.filter(x => x.n)) { ok(m.no && m.good && m.stays && m.same && m.stillCard, `miss at ${m.n}: flash, right tile, card stays a minute, same clip replays: ${m.card}`); ok(m.left ? m.back >= 0 : m.lead.includes(m.p), `miss at ${m.n}: ${m.left ? 'back in ' + (m.back + 1) : 'leads the next run'}`); }
    ok(go.r.filter(x => x.after).every(x => x.diff) && go.r.some(x => x.after), 'comes back with a different clip'); ok(go.counts === '4,4,4' && go.n === 12, 'still 12 questions, 4 each');
    const lead = await p.ev(async () => { const l = E().rec.lead.slice(); await clk('#etgo'); await meetAll(); return { l, first: E().run.order.slice(0, l.length) }; }); ok(lead.l.length >= 1 && lead.l.join() === lead.first.join(), 'next run starts with ' + lead.l);
    const late = await p.ev(async () => { await ended(); const q = E().q, was = E().rec.ladder[q.p]; await adv(q.limit * 1000 + 3000); const open = /Time's up/.test(txt()) && !E().q.done; await clk(`[data-p="${q.p}"]`); const a = E().run.log[0], now = E().rec.ladder[q.p]; await until(() => E().run.i === 1); await ended(); const q2 = E().q; await adv(q2.limit * 1000 + 100); await clk(`[data-p="${wrong(q2.p)}"]`); return { open, r: a.r, same: now.step === was.step && now.streak === 0, miss: E().run.log[1].r }; });
    ok(late.open && late.r === 'slow' && late.same, 'after time runs out: still open, right is slow, step kept'); ok(late.miss === 'miss', 'wrong after time runs out is a miss');
  },
  async 'miss card picture (7)'(ok) { const p = await page('index.html#ear', [390, 844]); await p.ev(async () => { await clk('#etgo'); await meetAll(); while (E().q.p === 'give') await right(); await miss(); }); await p.shot('miss-phone'); ok(await p.ev(() => /Sounds like/.test(txt())), 'spelling beside sound'); },
  async 'bad clip (9)'(ok) {
    const p = await page('index.html#ear'); await p.ev(async () => { await clk('#etgo'); await meetAll(); });
    const a = await p.ev(async () => { await open_(); const q = E().q; await clk('#etbad'); await open_(); const n = E().q; return { p: q.p === n.p, c: q.clip.id !== n.clip.id, i: E().run.i, log: E().run.log.length, out: E().rec.out.join() === q.clip.id, undo: !!$1('#etundo') }; });
    ok(a.p && a.c && a.i === 0 && a.log === 0 && a.out && a.undo, 'dropped, not counted, same phrase, another clip');
    ok(await p.ev(async () => { await clk('#etundo'); return E().rec.out.length === 0; }), 'undo');
    const m = await p.ev(async () => { const l = JSON.stringify(E().rec.ladder), o = E().run.order.join(); await miss(); await clk('#etbad'); return { l: JSON.stringify(E().rec.ladder) === l, o: E().run.order.join() === o, log: E().run.log.length, i: E().run.i }; }); ok(m.l && m.o && m.log === 0 && m.i === 0, 'dropped on a miss card: the miss is taken back');
    const out = await p.ev(() => E().rec.out[0]); await p.go('index.html#ear');
    const r = await p.ev(async out => { const kept = E().rec.out.includes(out); await clk('#etgo'); const seen = []; while (E().run.i < 12) { await ended(); seen.push(E().q.clip.id); await right(); } return { kept, never: !seen.includes(out) }; }, out); ok(r.kept && r.never, 'still dropped after a reload');
    await p.go('index.html#ear'); const l = await p.ev(async () => { await clk('#etgo'); await open_(); const f = E().q.p; let n = 0; while (!$1('#etbad').disabled) { await clk('#etbad'); await open_(); n++; } return { n, t: $1('#etbad').innerText, left: EAR_CLIPS.filter(c => c.p === f && !E().rec.out.includes(c.id)).length }; }); ok(l.left === 1 && /Only clip left/.test(l.t), `last clip can't be dropped (${l.n} dropped, says "${l.t}")`);
    await p.go('index.html#ear'); ok(await p.ev(async () => { await clk('#etback'); return E().rec.out.length === 0; }), 'bring back all');
  },
  async 'never stuck (10)'(ok) {
    const p = await page('index.html#ear'); await p.ev(async () => { await clk('#etgo'); await meetAll(); });
    const e = await p.ev(async () => { await right(); __yt.mode = 'error'; const w = E().run.i; await right; await until(() => E().q && !E().q.done); const was = E().q.p; await adv(450); if (E().q.p !== was) throw Error('phrase changed'); await clk('#etbad'); __yt.mode = 'ok'; const c1 = E().q.clip.id; await adv(250); const t = txt(); await open_(); return { was: E().q.p === was, diff: E().q.clip.id !== c1, t: /wouldn't play/.test(t), i: E().run.i === w }; }); ok(e.was && e.diff && e.t && e.i, 'error: message and another clip of the phrase');
    const s = await p.ev(async () => { E().rec.out.length = 0; __yt.mode = 'slow'; await clk('#etbad'); await adv(7900); const no = /Still loading/.test(txt()); await adv(200); const yes = /Still loading/.test(txt()) && /Tap to play[^]*Skip/.test(txt()); await adv(30000); const idle = E().q.end === null && !E().q.open; __pl.go(); __yt.mode = 'ok'; await ended(); const gone = !/Still loading/.test(txt()); await right(); return { no, yes, idle, gone, r: E().run.log.at(-1).r }; }); ok(!s.no && s.yes && s.idle && s.gone && s.r === 'in', 'slow start: says so at 8 s, clock waits, plays when it arrives');
    const k = await p.ev(async () => { E().rec.out.length = 0; await open_(); __yt.mode = 'slow'; await clk('#etbad'); await adv(8100); const c = E().q.clip.id, i = E().run.i; __yt.mode = 'ok'; [...document.querySelectorAll('.etskip')].find(x => /Skip/.test(x.innerText)).click(); await adv(0); await open_(); return E().q.clip.id !== c && E().run.i === i; }); ok(k, 'skip: another clip, not counted');
    const b = await p.ev(async () => { E().rec.out.length = 0; await adv(0); __yt.mode = 'blocked'; await clk('#etbad'); await adv(200); const t = $1('.etskip')?.innerText, idle = E().q.end === null; window.__b = 1; __yt.mode = 'ok'; return { t, idle }; }); await p.shot('tap-to-play'); ok(/Tap to play/.test(b.t) && b.idle && await p.ev(async () => { await clk('.etskip'); await ended(); return true; }), 'blocked autoplay: Tap to play works');
    await p.ev(() => { const r = JSON.parse(localStorage.getItem(EAR_KEY)); r.out = []; localStorage.setItem(EAR_KEY, JSON.stringify(r)); }); await p.go('index.html#ear'); const x = await p.ev(async () => { await clk('#etgo'); __yt.mode = 'error'; await open_(); await clk('#etbad'); await adv(2000); const t = txt(); __yt.mode = 'ok'; await clk('#etretry'); await open_(); return { t, retry: true }; }); ok(/Three clips in a row/.test(x.t) && /Hotel scene/.test(x.t) && x.retry, '3 errors: stops, retry works');
    const o = await p.ev(async () => { E().rec.out.length = 0; __line(false); await clk('#etbad'); return { t: txt(), hotel: !!$1('.etcard a[href="#scene-hotel"]') }; }); await p.shot('offline'); ok(/offline/.test(o.t) && o.hotel, 'offline: retry or hotel');
    const n = await page('index.html?noapi#ear'); await n.ev(() => clk('#etgo')); for (let k = 0; k < 40 && !(await n.ev(() => /didn't load/.test(txt()))); k++) { await new Promise(r => setTimeout(r, 50)); await n.ev(() => adv(100)); } ok(await n.ev(() => /didn't load/.test(txt()) && !!$1('#etretry')), 'YouTube script blocked: says so');
  },
  async 'hidden tab and finale without a voice (8 10)'(ok) {
    const p = await page('index.html?novoice#ear'); await p.ev(async () => { await clk('#etgo'); await meetAll(); });
    ok(await p.ev(async () => { await ended(); __vis('hidden'); onHide(); await adv(60000); const none = E().run.log.length === 0; __vis('visible'); await ended(); return none && E().run.i === 0 && !E().q.late; }), 'hidden tab: question asked again on return, no time lost');
    ok(await p.ev(async () => { while (E().run.i < 12) await right(); await until(() => $1('.ettable')); return /No Korean voice/.test(txt()) && !__spoken.length; }), 'no voice: finale skipped with one line');
    const g = await page('index.html#ear'); ok(await g.ev(async () => { await clk('#etgo'); await meetAll(); while (E().run.i < 12) await right(); const l = JSON.stringify([E().rec.ladder, E().run.log]); await until(() => !E().q); await clk('[data-p="give"]'); const no = $1('[data-p="give"]').classList.contains('no') && document.querySelectorAll('.ettile.ok').length === 2; return no && JSON.stringify([E().rec.ladder, E().run.log]) === l; }), 'finale: give is wrong, ladder and times untouched');
  },
  async 'awkward moments (7 8 10)'(ok) {
    const p = await page('index.html#ear'), start = () => p.ev(async () => { localStorage.clear(); }).then(() => p.go('index.html#ear')).then(() => p.ev(async () => { await clk('#etgo'); await meetAll(); }));
    const whole = () => p.ev(async () => { while (E().run.i < 12) { if ($1('#etcard')) await clk('#etnext'); else await right(); } return { n: E().run.log.length, each: EAR_PHRASES.map(x => E().run.log.filter(l => l.p === x.id).length).join() }; });
    const full = w => w.n === 12 && w.each === '4,4,4';
    await start(); await p.ev(async () => { await open_(); await clk(`[data-p="${E().q.p}"]`); __vis('hidden'); onHide(); await adv(20000); __vis('visible'); await adv(0); });
    let i = await p.ev(() => E().run.i), w = await whole(); ok(i === 1 && full(w), `hidden after an early right tap: goes on, ${w.n} answers, ${w.each}`);
    await start(); const h = await p.ev(async () => { await ended(); await clk(`[data-p="${E().q.p}"]`); __vis('hidden'); onHide(); const n = __yt.loads.length; await adv(60000); const quiet = __yt.loads.length === n; __vis('visible'); await ended(); return quiet && E().run.i === 1 && !E().q.late; }); w = await whole(); ok(h && full(w), `hidden just after a right tap: nothing runs behind, ${w.n} answers`);
    await start(); const c = await p.ev(async () => { await miss(); __line(false); await clk('#etagain'); const off = /offline/.test(txt()); __line(true); await clk('#etretry'); return off && E().run.i === 1; }); w = await whole(); ok(c && full(w), `offline on the miss card, then retry: ${w.n} answers, ${w.each}`);
    await start(); const x = await p.ev(async () => { await miss(); __yt.mode = 'error'; const n = __yt.loads.length; await clk('#etagain'); await adv(1000); __yt.mode = 'ok'; return /isn't loading/.test(txt()) && !/here is another/.test(txt()) && !!$1('#etcard') && __yt.loads.length === n + 1; }); w = await whole(); ok(x && full(w), 'same clip fails on the miss card: says so, card stays');
    await start(); const m = await p.ev(async () => { await miss(); __vis('hidden'); onHide(); __vis('visible'); await adv(100); return !!$1('#etcard') && E().run.i === 0; }); ok(m, 'hidden with a miss card open: card stays');
    await start(); const o = await p.ev(async () => { await open_(); __line(false); await clk('#etbad'); __vis('hidden'); onHide(); __line(true); __vis('visible'); await adv(3000); const stay = !!$1('#etretry'); await clk('#etretry'); await open_(); return stay && !$1('#etwrap').hidden; }); w = await whole(); ok(o && full(w), 'offline screen, switch apps and back: still there, retry works');
    await start(); const b = await p.ev(async () => { await open_(); __yt.mode = 'blocked'; await clk('#etbad'); await adv(20000); const t = [...document.querySelectorAll('.etskip')].map(x => x.innerText).join(); __yt.mode = 'ok'; await clk('.etskip'); await ended(); return t; }); ok(/Tap to play/.test(b) && /Skip/.test(b), 'blocked for 20 s: Tap to play is still there, with Skip: ' + b);
    await start(); const s = await p.ev(async () => { await ended(); await adv(10500); __yt.mode = 'slow'; await clk('.etskip'); await adv(8500); [...document.querySelectorAll('.etskip')].find(x => /Skip/.test(x.innerText)).click(); await adv(0); const said = /isn't loading/.test(txt()); __yt.mode = 'ok'; await clk(`[data-p="${E().q.p}"]`); return said && E().run.log[0].r === 'slow'; }); ok(s, 'skip works while hearing it again');
    await start(); ok(await p.ev(async () => { await ended(); await adv(10500); let n = 0; for (let k = 0; k < 3; k++) { if (!/Hear it again/.test($1('.etskip')?.innerText)) break; await clk('.etskip'); await adv(9000); n++; } await clk(`[data-p="${E().q.p}"]`); return n === 3 && E().run.log[0].r === 'slow'; }), 'hear it again works more than once');
    await start(); const d = await p.ev(async () => { await open_(); await clk('#etbad'); $1('#etbad').click(); await adv(0); return E().rec.out.length; }); ok(d === 1, 'a double tap on Bad clip drops one');
    await start(); const f = await p.ev(async () => { await open_(); __yt.mode = 'flash'; await clk('#etbad'); await adv(20000); const t = $1('#etmsg').innerText, idle = E().q.end === null; __yt.mode = 'ok'; await clk('.etskip'); await ended(); return { t, idle, clear: !$1('#etmsg').innerText }; }); ok(/Tap to play/.test(f.t) && f.idle && f.clear, 'blocked after a moment of "playing": Tap to play stays and works');
    await start(); ok(await p.ev(async () => { await open_(); const n = (window.__un || []).length; __pl.o.events.onApiChange(); return window.__un.length > n; }), 'captions switched off as soon as YouTube loads them');
    await start(); const z = await p.ev(async () => { await until(() => __pl.getPlayerState() === 1); await adv(200); __pl.pauseVideo(); await adv(1700); const t = /Tap to play/.test(txt()); await clk('.etskip'); await ended(); return t; }); ok(z, 'video paused by hand: Tap to play');
    const n = await page('index.html#ear', [700, 600]); ok(await n.ev(async () => { await clk('#etgo'); await meetAll(); await miss(); scrollTo(0, 9999); await clk('#etnext'); await adv(0); return $1('#etvid').getBoundingClientRect().top >= $1('header').getBoundingClientRect().bottom - 1; }), 'half-screen window: header does not cover the video');
    const l = await page('index.html?late#ear', [1280, 620]); await l.ev(() => clk('#etgo')); await new Promise(r => setTimeout(r, 1000)); ok(await l.ev(async () => { await until(() => !$1('#etnext').disabled); return __yt.loads.length === 1; }), 'Start before the player is ready: plays once it is');
    ok(await l.ev(async () => { await meetAll(); await miss(); scrollTo(0, 9999); await clk('#etnext'); await adv(0); return $1('#etvid').getBoundingClientRect().top >= $1('header').getBoundingClientRect().bottom - 1; }), 'short window: header does not cover the video after a miss');
  },
  async 'layout (13)'(ok) {
    for (const [w, h] of [[1280, 760], [390, 844]]) { const p = await page('index.html#ear', [w, h]); const m = await p.ev(async () => { await clk('#etgo'); await meetAll(); await ended(); const v = $1('#etvid').getBoundingClientRect(), t = [...document.querySelectorAll('.ettile')].map(b => b.getBoundingClientRect()), c = $1('#etclock').getBoundingClientRect(); let free = true; for (const x of [.03, .5, .97]) for (const y of [.03, .5, .97]) free &&= document.elementFromPoint(v.left + v.width * x, v.top + v.height * y)?.id === 'etplayer'; return { v: [v.width, v.height, v.top], tile: Math.min(...t.map(r => r.height)), low: Math.max(...t.map(r => r.bottom)), clock: c.bottom, free, scroll: scrollY, side: document.documentElement.scrollWidth <= innerWidth }; });
      ok(m.v[0] >= 200 && m.v[1] >= 200 && m.v[2] >= 0 && m.tile >= 56 && m.low <= h && m.free && !m.scroll && m.side, `${w}x${h}: video ${m.v[0].toFixed(0)}x${m.v[1].toFixed(0)}, tiles ${m.tile.toFixed(0)} px, lowest tile ends at ${m.low.toFixed(0)}, nothing over the video: ${m.free}`); await p.shot(`layout-${w}`); }
  },
  async 'hotel scene, 50 runs (14)'(ok) {
    const p = await page('index.html?fast#scene-hotel'); ok(await p.ev(() => !!$1('.schead a[href="#ear"]')), 'hotel links to Catch it');
    const n = await p.ev(async () => { const w = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = r; c.port2.postMessage(0); }); let done = 0; for (let k = 0; k < 50; k++) { $1(k ? '#scagain' : '#scgo').click(); for (let g = 0; g < 200000 && !$1('#scagain'); g++) { const s = __scene(); if (s && s.k === 'say') { const v = $1('#screv'); if (v) v.click(); const r = $1('[data-r="0"]'); if (r) r.click(); } else if (s) { const b = document.querySelector(`#scpanel [data-o="${s.t}"]`); if (b && window.__did !== s) { window.__did = s; b.click(); } } await w(); } if ($1('#scagain')) done++; } return { done, t: $1('#scbar').innerText }; });
    ok(n.done === 50 && /tapped first try/.test(n.t), `hotel scene finished ${n.done} of 50 runs: ${n.t.split('\n').slice(0, 2).join(' ')}`);
  },
};
let failed = 0; const t0 = Date.now(), names = Object.keys(tests), res = {};
await Promise.all([0, 1, 2, 3].map(async () => { while (names.length) { const n = names.shift(), r = res[n] = []; try { await Promise.race([tests[n]((ok, what) => r.push([ok, what])), new Promise((_, no) => setTimeout(() => no(new Error('took over 50 s')), 50000))]); } catch (e) { r.push([false, String(e.message).slice(0, 400)]); } } }));
for (const n in tests) { console.log(`\n${n}`); for (const [ok, w] of res[n]) { if (!ok) failed++; console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${w}`); } }
const bad = Object.values(errs).flat(); if (bad.length) { failed++; console.log('\nFAIL page errors:', [...new Set(bad)].slice(0, 5).join('\n')); }
console.log(`\n${failed ? failed + ' FAILED' : 'OK: ' + Object.values(res).flat().length + ' checks passed'} in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
await send('Browser.close').catch(() => {}); server.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch {} process.exit(failed ? 1 : 0); }, 500);
