"use strict";
const LMAP = Object.fromEntries(LESSONS.map(l=>[l.id,l]));
// Unit 2 = new lessons (shown first); unit 3 = speaking glue (fillers, reactions, connectors); unit 1 = what the KSM class covered, kept as review.
const UNITS = [{u:2, name:"New lessons", short:"New"}, {u:3, name:"Talk like people talk", short:"Talk"}, {u:4, name:"Scenarios", short:"Scenario"}, {u:5, name:"Topics: words in context", short:"Topic"}, {u:1, name:"Review from class", short:"Review"}];
const unitOf = L => L.unit || 1;
const inUnit = u => LESSONS.filter(l=>unitOf(l)===u);
const lnum = L => inUnit(unitOf(L)).indexOf(L) + 1;
const unitInfo = L => UNITS.find(x=>x.u===unitOf(L));

/* ---------------- Korean helpers ---------------- */
const hasBatchim = w => { const c=w.charCodeAt(w.length-1); return c>=0xAC00 && c<=0xD7A3 && (c-0xAC00)%28!==0; };
const iGa = w => w + (hasBatchim(w) ? "이" : "가");
const SD=["","일","이","삼","사","오","육","칠","팔","구"];
function sino4(n, one){ // 1..9999; one=true says 일 before 천/백/십 (a common mistake)
  const th=Math.floor(n/1000), hu=Math.floor(n/100)%10, te=Math.floor(n/10)%10, o=n%10; let s="";
  if(th) s+=(th===1&&!one?"":SD[th])+"천";
  if(hu) s+=(hu===1&&!one?"":SD[hu])+"백";
  if(te) s+=(te===1&&!one?"":SD[te])+"십";
  if(o) s+=SD[o];
  return s;
}
function sino(n, one){
  if(n===0) return "영";
  const man=Math.floor(n/10000), rest=n%10000, parts=[];
  if(man) parts.push((man===1&&!one?"":sino4(man,one))+"만");
  if(rest) parts.push(sino4(rest,one));
  return parts.join(" ");
}
const NT=["","열","스물","서른","마흔","쉰","예순","일흔","여든","아흔"];
const NO=["","하나","둘","셋","넷","다섯","여섯","일곱","여덟","아홉"];
const NA=["","한","두","세","네","다섯","여섯","일곱","여덟","아홉"];
const native = n => NT[Math.floor(n/10)] + NO[n%10];
const nativeA = n => n===20 ? "스무" : NT[Math.floor(n/10)] + NA[n%10];

/* ---------------- utilities ---------------- */
const $ = (s,r=document)=>r.querySelector(s);
const $$ = (s,r=document)=>Array.from(r.querySelectorAll(s));
const rand = (a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick = arr => arr[Math.floor(Math.random()*arr.length)];
function shuffle(a){ for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
const esc = s => String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
// [x] = the yellow highlight; [s:x] stem, [e:x] ending, [c:x] the part that changed, [x:x] a dropped part.
const ROLES = {s:"stem", e:"ending", c:"changed", x:"dropped"};
// {word} or {form|lemma} marks a topic's target word (unit 5): an underlined span you tap for its meaning.
// The lemma is the vocab entry it belongs to, so 먹었어요 and 먹어 both count as 먹다.
const TGT_RE = /\{([^{}|]+)(?:\|([^{}]+))?\}/g;
const hl = s => String(s).replace(/\[(?:([secx]):)?([^\]]+)\]/g,(_,r,t)=>r?`<span class="r-${r}">${t}</span>`:`<span class="p">${t}</span>`).replace(/___/g,'<span class="blank">?</span>')
  .replace(TGT_RE,(_,f,w)=>`<span class="tgt" data-w="${esc(w||f.replace(/<[^>]*>/g,""))}" role="button" tabindex="0">${f}</span>`);
const unTgt = s => String(s).replace(TGT_RE,"$1");
const strip = s => unTgt(s).replace(/\[x:[^\]]*\]/g,"").replace(/\[[secx]:/g,"").replace(/[\[\]]/g,"").replace(/___/g,"");
const rolesIn = o => { const j=JSON.stringify(o); return Object.keys(ROLES).filter(r=>j.includes(`[${r}:`)); };
const legendHTML = rs => rs.length ? `<div class="legend" aria-label="Colour key">${rs.map(r=>`<span class="r-${r}">${ROLES[r]}</span>`).join("")}</div>` : "";
const PLAY = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z"/></svg>';
// v = speaker number in a dialogue, so each speaker keeps their own voice.
const sayBtn = (t,v) => `<button class="say" data-say="${esc(strip(t))}"${v!=null?` data-v="${v}"`:""} aria-label="Play audio">${PLAY}</button>`;
function toast(msg){ const t=document.createElement("div"); t.className="toast"; t.textContent=msg; document.body.appendChild(t); setTimeout(()=>t.remove(),2600); }
function uniq4(ans, cands){ const out=[ans]; for(const c of shuffle(cands.slice())){ if(c && !out.includes(c)) out.push(c); if(out.length===4) break; } return out; }

/* ---------------- audio ---------------- */
// koVoices: every Korean voice on the device, the better-sounding ones first.
let koVoices=[];
function pickVoice(){
  if(!("speechSynthesis" in window)) return;
  const vs=speechSynthesis.getVoices(), ko=vs.filter(v=>/^ko/i.test(v.lang)), good=v=>/google|natural|online/i.test(v.name);
  koVoices = ko.filter(good).concat(ko.filter(v=>!good(v)));
  $("#voiceNote").textContent = (vs.length && !koVoices.length) ? " Audio needs a Korean voice: add Korean in your device's speech or language settings." : "";
}
if("speechSynthesis" in window){ pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
// Dialogue speaker n gets the n-th Korean voice; when the device has fewer voices than speakers, a different pitch instead.
function utter(text, spk){
  const u=new SpeechSynthesisUtterance(String(text).replace(/→/g,", ").replace(/[·\/]/g,", "));
  const n=koVoices.length, i=+spk||0;
  u.lang="ko-KR"; if(n) u.voice=koVoices[i%n];
  u.rate=u.voice && /natural|online/i.test(u.voice.name) ? 1 : 0.85;  // natural voices are clear at normal speed; older ones need slowing
  if(i>=n) u.pitch=[1,1.25,0.8][i%3];
  return u;
}
// playTok is bumped whenever speech is cut off, so a stopped Play all ignores its leftover events.
// playDone is the running Play all's finish callback, so its button resets however it was stopped.
// curAudio is a recorded take being played, loopTimer the pause between loop plays, rec a recording
// in progress: stopPlay ends all of them too, so any new sound or Stop cuts off whatever was going.
let playTok=0, playDone=null, curAudio=null, loopTimer=0, rec=null;
function stopPlay(){ playTok++; clearTimeout(loopTimer); if(curAudio){ curAudio.pause(); curAudio=null; } stopRec();
  const f=playDone; playDone=null; if("speechSynthesis" in window) speechSynthesis.cancel(); if(f) f(); }
function stopRec(){ if(rec && rec.mr.state!=="inactive") rec.mr.stop(); }
function say(text, spk){
  if(!("speechSynthesis" in window)){ toast("This browser can't play speech."); return; }
  stopPlay(); speechSynthesis.speak(utter(text, spk));
}
// Plays [text, speaker] pairs in a row. onLine(i) fires as each one starts; onDone when all finish or are stopped.
function playAll(items, onLine, onDone){
  if(!("speechSynthesis" in window)){ toast("This browser can't play speech."); onDone(); return; }
  stopPlay(); const tok=playTok; playDone=onDone;
  items.forEach(([t,v],i)=>{ const u=utter(strip(t), v);
    u.onstart=()=>{ if(tok===playTok) onLine(i); };
    if(i===items.length-1) u.onend=u.onerror=()=>{ if(tok===playTok){ playDone=null; onDone(); } };
    speechSynthesis.speak(u); });
  return stopPlay;
}

/* ---------------- shadowing ---------------- */
// Hear a sentence (on a loop if you like), say it along with the voice, record yourself and compare.
// A take lives in memory only, one per sentence: the next take replaces it, and it's gone when the page
// reloads. Nothing is saved on the device or sent to the Sheet.
const LOOP_KEY="uri-hangugeo.loop", LOOPS=[[1,"Once"],[3,"3×"],[5,"5×"],[0,"Loop"]];
let loopN=3; try{ const v=+localStorage.getItem(LOOP_KEY); if(LOOPS.some(([n])=>n===v) && localStorage.getItem(LOOP_KEY)!==null) loopN=v; }catch(e){}
const takes=new Map();  // sentence -> object URL of your last take
const canRec = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
// Plays text n times (n=0: until stopped). After each play it waits as long as the line took plus a second,
// time to say it back. onEnd fires when the plays are done or cut off.
function loopSay(text, spk, n, onEnd){
  if(!("speechSynthesis" in window)){ toast("This browser can't play speech."); onEnd(); return; }
  stopPlay(); const tok=playTok; playDone=onEnd; let k=0;
  const once=()=>{ const u=utter(text, spk), t0=Date.now();
    u.onend=u.onerror=()=>{ if(tok!==playTok) return; k++;
      if(n && k>=n){ playDone=null; onEnd(); return; }
      loopTimer=setTimeout(()=>{ if(tok===playTok) once(); }, Math.min(9000, Date.now()-t0+1000)); };
    speechSynthesis.speak(u); };
  once();
}
// Your take on its own (voiceFirst=false), or the voice and then your take (Compare).
function playTake(key, text, spk, voiceFirst, onEnd){
  const url=takes.get(key); if(!url){ onEnd(); return; }
  stopPlay(); const tok=playTok; playDone=onEnd;
  const fin=()=>{ if(tok===playTok){ curAudio=null; playDone=null; onEnd(); } };
  const mine=()=>{ if(tok!==playTok) return; const a=new Audio(url); curAudio=a; a.onended=fin; a.play().catch(fin); };
  if(!voiceFirst || !("speechSynthesis" in window)){ mine(); return; }
  const u=utter(text, spk); u.onend=u.onerror=()=>{ if(tok===playTok) loopTimer=setTimeout(mine, 350); };
  speechSynthesis.speak(u);
}
// Records until stopRec (or 20 seconds), then keeps the take under key. onStop fires either way.
async function startRec(key, onStop){
  stopPlay();
  let stream; try{ stream=await navigator.mediaDevices.getUserMedia({audio:true}); }
  catch(e){ toast("No microphone: allow it for this site to record."); onStop(); return; }
  const mr=new MediaRecorder(stream), chunks=[], r={mr, key};
  mr.ondataavailable=e=>{ if(e.data && e.data.size) chunks.push(e.data); };
  mr.onstop=()=>{ stream.getTracks().forEach(t=>t.stop()); clearTimeout(r.cap); if(rec===r) rec=null;
    if(chunks.length){ const old=takes.get(key); if(old) URL.revokeObjectURL(old); takes.set(key, URL.createObjectURL(new Blob(chunks,{type:mr.mimeType||"audio/webm"}))); }
    onStop(); };
  rec=r; mr.start(); r.cap=setTimeout(stopRec, 20000); onStop();
}
// The shadow strip. o.loop adds the Once / 3× / 5× / Loop switch; o.play adds the Play button (the Say-it
// card already has a play button by the answer). Recording buttons show only where the browser can record.
function shadowHTML(o){
  return `<div class="shadow">${o.loop?`<div class="modes loopsw" role="group" aria-label="How many times Play plays it">${LOOPS.map(([n,t])=>`<button data-loop="${n}" aria-pressed="${loopN===n}">${t}</button>`).join("")}</div>`:""}
    <div class="brow">${o.play?`<button class="btn primary" data-sh="play"></button>`:""}${canRec()?`<button class="btn shrec" data-sh="rec"></button><button class="btn" data-sh="mine"></button><button class="btn" data-sh="cmp"></button>`:""}</div></div>`;
}
// Wires a strip for one sentence. Returns act(name), so a key can press a strip button ("play", "rec", "mine", "cmp").
function wireShadow(box, text, spk){
  const key=strip(text), B=n=>$(`[data-sh="${n}"]`,box), LBL={play:"▶ Play", rec:"● Record", mine:"▶ My take", cmp:"⇄ Compare"};
  let on=null;  // the button whose sound is going: play, mine or cmp
  const sync=()=>{ const has=takes.has(key), recing=!!(rec && rec.key===key);
    for(const n of ["play","rec","mine","cmp"]){ const b=B(n); if(!b) continue;
      b.textContent = n==="rec" ? (recing?"■ Stop recording":has?"● Record again":LBL.rec) : on===n?"■ Stop":LBL[n];
      if(n==="mine"||n==="cmp") b.disabled=!has||recing;
      if(n==="rec") b.classList.toggle("on", recing); } };
  const done=()=>{ on=null; sync(); };
  // Stop first, so the sound being cut off resets its own button before this one lights up.
  const go=(n,f)=>{ if(on===n){ stopPlay(); return; } stopPlay(); on=n; sync(); f(); };
  const acts={
    play:()=>go("play", ()=>loopSay(strip(text), spk, $("[data-loop]",box)?loopN:1, done)),
    rec:()=>{ if(rec && rec.key===key){ stopRec(); return; } on=null; startRec(key, sync); },
    mine:()=>go("mine", ()=>playTake(key, strip(text), spk, false, done)),
    cmp:()=>go("cmp", ()=>playTake(key, strip(text), spk, true, done)) };
  for(const n in acts){ const b=B(n); if(b) b.onclick=acts[n]; }
  $$("[data-loop]",box).forEach(b=>b.onclick=()=>{ loopN=+b.dataset.loop; try{ localStorage.setItem(LOOP_KEY,loopN); }catch(e){}
    $$("[data-loop]",box).forEach(x=>x.setAttribute("aria-pressed", x===b)); });
  sync();
  return n=>{ const b=B(n); if(b && !b.disabled) b.click(); };
}

/* ---------------- progress state ---------------- */
const LS_KEY="uri-hangugeo.progress.v1";
let state = {lessons:{}, gym:{}, review:{best:0}};
try{ const raw=localStorage.getItem(LS_KEY); if(raw) state=mergeState(JSON.parse(raw),{}); }catch(e){}
function mergeState(a,b){
  a=a||{}; b=b||{};
  const out={lessons:{},gym:{},review:{best:Math.max(+(a.review&&a.review.best)||0,+(b.review&&b.review.best)||0)}};
  const ids=[...new Set([...Object.keys(a.lessons||{}),...Object.keys(b.lessons||{})])].sort();
  for(const id of ids){ const x=(a.lessons||{})[id]||{}, y=(b.lessons||{})[id]||{};
    out.lessons[id]={slides:!!(x.slides||y.slides), best:Math.max(+x.best||0,+y.best||0), tries:Math.max(+x.tries||0,+y.tries||0), at:Math.max(+x.at||0,+y.at||0)};
    if(x.cov||y.cov) out.lessons[id].cov=true; }
  const gm=[...new Set([...Object.keys(a.gym||{}),...Object.keys(b.gym||{})])].sort();
  for(const m of gm){ const x=(a.gym||{})[m]||{}, y=(b.gym||{})[m]||{};
    out.gym[m]={best:Math.max(+x.best||0,+y.best||0), n:Math.max(+x.n||0,+y.n||0)}; }
  return out;
}
function save(){ try{ localStorage.setItem(LS_KEY, JSON.stringify(state)); }catch(e){} }
function lessonRec(id){ return state.lessons[id] || (state.lessons[id]={slides:false,best:0,tries:0,at:0}); }
// Notes that the lesson was worked on just now (its "last studied" time and the calendar dot).
function touch(L){ const rec=lessonRec(L.id); rec.at=Date.now(); save(); return rec; }
const nextLesson = L => inUnit(unitOf(L))[lnum(L)];
const planMins = L => L.plan.reduce((s,p)=>s+(+p[0]),0);
// A lesson is done after its last slide and a practice score of 80%+, or when it's marked
// "Covered in class" (the unit 1 review lessons, so scenarios don't make you redo class).
const recDone = x => !!x && (!!x.cov || (x.slides && x.best>=0.8));
function status(id){ const r=state.lessons[id]; if(!r) return "new"; if(recDone(r)) return "done"; return "started"; }
const STATUS_TXT={new:"Not started",started:"In progress",done:"Done"};
// What Done needs, as two pips: the last slide reached, and a Practice best of 80%+.
// asBtn makes them buttons that open the tab (lesson header); in list rows they're plain spans.
function pipsHTML(id, asBtn){
  const r=state.lessons[id]||{}, sl=!!r.slides, b=+r.best||0, pr=b>=0.8;
  const pt=b ? `Practice ${Math.round(b*100)}%${pr?"":" · need 80%"}` : "Practice 80%+";
  const one=(on,tab,txt,tip)=>asBtn
    ? `<button class="pip${on?" on":""}" data-pip="${tab}" title="${tip}">${txt}</button>`
    : `<span class="pip${on?" on":""}" title="${tip}">${txt}</span>`;
  return `<div class="pips" aria-label="To finish this lesson">${one(sl,"slides","Slides",sl?"Reached the last slide":"Go through to the last slide")}${one(pr,"practice",pt,pr?"Practice passed":"Score 80% or more in Practice")}</div>`;
}
// Records that the lesson's slides were seen (Slides tab or a Study together session).
function markSlides(L){
  const rec=lessonRec(L.id); if(rec.slides) return;
  rec.slides=true; rec.at=Date.now(); save(); logEvent("slides", L.id, 0, 0); refreshPips(L);
}
function refreshPips(L){ const el=$("#lpips"); if(el && curL===L){ el.innerHTML=pipsHTML(L.id,true); wirePips(L); } }
function wirePips(L){ $$("#lpips [data-pip]").forEach(b=>b.onclick=()=>{ goTab(L,b.dataset.pip,true); window.scrollTo({top:$(".tabs").offsetTop-8}); }); }
// "Covered in class" goes to the Sheet as a slides event with item cov-<id> (unc-<id> to undo),
// so the Apps Script needs no new activity kind. aggregate() and studyDays() read it back.
const COV_RE=/^(cov|unc)-/;
function setCovered(id,on){ const r=lessonRec(id); r.cov=on; if(!on) delete r.cov; save(); if(!on) progress.forget(LS_KEY,`lessons>${id}#cov`); logEvent("slides",(on?"cov-":"unc-")+id,0,0); }
// Question and session marks go the same way, as slides events with a prefix (no Apps Script change):
//   mis-<lesson>-<code>  a Practice or review question answered wrong
//   fix-<lesson>-<code>  the same question answered right later, which closes the miss
//   ses-<lesson>         a finished Study together session, one row for each person who was there
//   shk-<lesson>-<step>  a session step someone marked as shaky
// <code> is a hash of the question, so it survives reordering but not editing the question.
// Questions written in a lesson's ex and pool are tracked by question. Topic cloze questions are made up
// fresh each time, so they're tracked by the target word instead (<code> hashes "cloze|<word>"), and
// bringing one back builds a new cloze for that word. The made-up position scenes aren't tracked.
const LOG_RE=/^(mis|fix|ses|shk)-/;
const fnv = s => { let h=0x811c9dc5; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619)>>>0; } return h.toString(36).padStart(7,"0"); };
const QKEY=new Map(), QBYKEY=new Map(); // question object <-> "<lesson id>-<code>"; cloze keys map to {L, word}
LESSONS.forEach(L=>L.ex.concat(L.pool||[]).forEach(it=>{ const k=L.id+"-"+fnv([it.k,it.q,JSON.stringify(it.c||it.ok||it.tiles)].join("|")); QKEY.set(it,k); QBYKEY.set(k,{L,it}); }));
const clozeKey = (L,word) => L.id+"-"+fnv("cloze|"+word);
// Registered on first use: the topic text helpers are defined further down the file.
let clozeReady=false;
function ensureCloze(){
  if(clozeReady) return; clozeReady=true;
  LESSONS.filter(L=>L.passage).forEach(L=>{ for(const [w,us] of tgtUses(L)) if(us.length) QBYKEY.set(clozeKey(L,w),{L,word:w}); });
}
// A question to ask for a tracked key: the written question, or a fresh cloze for the word.
function itemOf(k){ const e=QBYKEY.get(k); return e.it || clozeOne(e.L, tgtUses(e.L), e.word); }
// This device keeps its own copy of the marks it sent, so the lists are right before the Sheet answers.
const QLOG_KEY="uri-hangugeo.qlog";
function qlog(){ try{ const a=JSON.parse(localStorage.getItem(QLOG_KEY)||"[]"); return Array.isArray(a)?a:[]; }catch(e){ return []; } }
function logMark(item, who){
  const at=Date.now(), w=normName(who||myName);
  logEvent("slides", item, 0, 0, w, at);
  markVer++; const a=qlog(); a.push({who:w, item, at}); try{ localStorage.setItem(QLOG_KEY, JSON.stringify(a.slice(-600))); }catch(e){}
}
// Every mark from the Sheet plus this device's own, oldest first, each once.
function markRows(){
  const seen=new Set(), out=[];
  const add=(who,item,at)=>{ who=normName(who||myName); if(!who || !LOG_RE.test(item)) return;
    const k=item+"|"+at+"|"+nameKey(who); if(seen.has(k)) return; seen.add(k); out.push({who,item,at}); };
  for(const r of sheetRows||[]) if(r.kind==="slides") add(r.who, String(r.item), +new Date(r.when)||0);
  for(const e of qlog()) add(e.who, String(e.item), +e.at||0);
  return out.sort((a,b)=>a.at-b.at);
}
// nameKey -> {name, q: Map(question key -> {n: times missed, open: not right since, at})}
// Kept until the Sheet rows, this device's marks (markVer) or the name change, since quiz() asks after every answer.
let markVer=0, missMemo=null;
function missLog(){
  const m=missMemo; if(m && m.rows===sheetRows && m.ver===markVer && m.name===myName) return m.log;
  const log=buildMissLog(); missMemo={rows:sheetRows, ver:markVer, name:myName, log}; return log;
}
function buildMissLog(){
  ensureCloze();
  const by=new Map();
  for(const r of markRows()){
    const m=/^(mis|fix)-(.+)$/.exec(r.item); if(!m || !QBYKEY.has(m[2]) || hiddenName(r.who)) continue;
    const pk=nameKey(r.who); if(!by.has(pk)) by.set(pk,{name:r.who, q:new Map()});
    const q=by.get(pk).q, x=q.get(m[2])||{n:0,open:false,at:0};
    if(m[1]==="mis"){ x.n++; x.open=true; } else x.open=false;
    x.at=r.at; q.set(m[2],x);
  }
  return by;
}
const openOf = (log,name) => { const p=log.get(nameKey(name)); return p ? [...p.q].filter(([,x])=>x.open).map(([k])=>k) : []; };
// quiz() calls this after every answer: a miss is logged, and a right answer closes your open miss.
function noteResult(it, ok){
  const k=QKEY.get(it)||it.qk; if(!k || !myName) return;
  if(!ok) logMark("mis-"+k);
  else if(openOf(missLog(), myName).includes(k)) logMark("fix-"+k);
}
// Saved sessions, newest first: marks for one lesson within 10 minutes of each other are one session.
function recentSessions(n){
  const out=[];
  const near=(id,at)=>{ let s=out.find(x=>x.id===id && Math.abs(x.at-at)<6e5); if(!s) out.push(s={id,at,who:[],shaky:[]}); return s; };
  for(const r of markRows()){
    let m=/^ses-(.+)$/.exec(r.item);
    if(m && LMAP[m[1]]){ const s=near(m[1],r.at); if(!hiddenName(r.who) && !s.who.some(w=>nameKey(w)===nameKey(r.who))) s.who.push(r.who); continue; }
    m=/^shk-(.+)-(\d+)$/.exec(r.item);
    if(m && LMAP[m[1]]){ const s=near(m[1],r.at), t=(LMAP[m[1]].plan[+m[2]]||[])[1]; if(t && !s.shaky.includes(t)) s.shaky.push(t); }
  }
  return out.filter(s=>s.who.length).sort((a,b)=>b.at-a.at).slice(0,n);
}
// Scenarios: lessons with no new grammar that list the lessons they build on in needs[].
// One is locked for you until all of those are done; "Open anyway" opens it for this visit.
const isScn = L => unitOf(L)===4;
const isTopic = L => unitOf(L)===5;
const needsLeft = L => (L.needs||[]).filter(id=>status(id)!=="done");
const openAnyway = new Set();

/* ---------------- shared log (Google Sheet via Apps Script) ---------------- */
// Paste the Apps Script web app URL here (see README.md). Empty = progress stays on this device only.
const SHEET_URL = "https://script.google.com/macros/s/AKfycbz-7LsOwsXd_lPF03K0-2QqE6ZgazCKT0m56-64j2to6QmrnyT2S8Qefr7dPSryPkGA/exec";
const NAME_KEY="uri-hangugeo.name", PEND_KEY="uri-hangugeo.pending";
let myName=""; try{ myName=localStorage.getItem(NAME_KEY)||""; }catch(e){}
let sync="local", sheetRows=null, sheetSaved=null, sheetErr=false, flushing=false, retryTimer=0;
function setSync(s){ sync=s; $("#sync").dataset.s=s; updateWho(); }
function updateWho(){
  const el=$("#sync"), n=SHEET_URL ? loadPending().length : 0;
  el.lastElementChild.textContent = (myName ? "Studying as "+myName : "Who's studying?") + (sync==="offline" && n ? ` · ${n} not sent` : "");
  el.title = !SHEET_URL ? "Progress saves on this device"
    : sync==="cloud" ? "Scores sent to the shared sheet"
    : sync==="offline" ? `Couldn't reach the shared sheet. ${n} score${n===1?"":"s"} not sent yet; they're kept on this device and will be sent later.`
    : !myName && n ? "Set your name to send your scores to the shared sheet"
    : "Scores go to the shared sheet";
}
const normName = n => String(n||"").replace(/\s+/g," ").trim();
const nameKey = n => normName(n).toLowerCase();
function setName(n){ savePending(loadPending().map(({hold,...e})=>e)); myName=normName(n).slice(0,30); try{ localStorage.setItem(NAME_KEY,myName); }catch(e){} updateWho(); pullMine(); flushLog(); }

/* Reader link: the address of a private app (e.g. korean-reader on a home PC).
   It is kept only in this browser and never written into this public repo. */
const READER_KEY="uri-hangugeo.reader";
let readerUrl=""; try{ readerUrl=localStorage.getItem(READER_KEY)||""; }catch(e){}
function cleanUrl(v){
  v=String(v||"").trim(); if(!v) return "";
  if(!/^[a-z][a-z0-9+.-]*:\/\//i.test(v)) v="https://"+v;
  try{ const u=new URL(v); return /^https?:$/.test(u.protocol) && u.hostname ? u.href : null; }catch(e){ return null; }
}
function setReader(v){ readerUrl=v||""; try{ v ? localStorage.setItem(READER_KEY,v) : localStorage.removeItem(READER_KEY); }catch(e){} updateReader(); }
function updateReader(){ const a=$("#readerLink"); a.hidden=!readerUrl; a.href=readerUrl||"#who"; }
function loadPending(){ try{ const p=JSON.parse(localStorage.getItem(PEND_KEY)||"[]"); return Array.isArray(p)?p:[]; }catch(e){ return []; } }
function savePending(p){ try{ localStorage.setItem(PEND_KEY, JSON.stringify(p.slice(-2000))); }catch(e){} }
// Every event gets an id. The Sheet skips ids it already has, so resending is always safe.
function newId(){
  const b=new Uint8Array(12);
  try{ crypto.getRandomValues(b); }catch(e){ for(let i=0;i<b.length;i++) b[i]=Math.random()*256|0; }
  return Date.now().toString(36)+"-"+Array.from(b,x=>x.toString(16).padStart(2,"0")).join("");
}
function logEvent(kind, item, right, total, who, at, extra){
  if(!SHEET_URL) return;
  const p=loadPending(); p.push(Object.assign({id:newId(), who:who||myName, kind, item, right, total, at:at||Date.now()}, extra||{})); savePending(p);
  flushLog();
}
// Sends queued events and drops only the ones the Sheet confirms (saved, already there, or rejected).
// Anything unconfirmed stays queued and is retried later.
// A score marked hold was made before a name was set, and the name then came from another device. It waits
// until a name is saved here by hand, so it is never sent as someone by accident.
const toSend = () => loadPending().filter(e=>!e.hold);
async function flushLog(opts){
  if(!SHEET_URL || !myName || flushing) return;
  let p=toSend();
  if(!p.length){ if(sync==="offline") setSync("cloud"); return; }
  let fixed=false;
  p.forEach(e=>{ if(!e.id){ e.id=newId(); fixed=true; } if(!e.who){ e.who=myName; fixed=true; } });
  if(fixed) savePending([...loadPending().filter(e=>e.hold), ...p]);
  flushing=true; clearTimeout(retryTimer); setSync("connecting");
  let ok=true;
  try{
    for(let i=0;i<p.length;i+=50){
      const batch=p.slice(i,i+50);
      const r=await fetch(SHEET_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({events:batch}),keepalive:!!(opts&&opts.keepalive)});
      const j=await r.json();
      if(!j || !j.ok || !Array.isArray(j.done)) throw new Error("sheet said no");
      const done=new Set(j.done.map(String));
      savePending(loadPending().filter(e=>!done.has(String(e.id))));
      if(done.size<batch.length) ok=false;
    }
  }catch(e){ ok=false; }
  flushing=false; sheetRows=null;
  if(ok && !toSend().length) setSync("cloud");
  else if(ok) flushLog(opts);  // more was queued while this send was out (several ☆ in a row): send it now
  else { setSync("offline"); retryTimer=setTimeout(flushLog, 60000); }
}
// Leaving or hiding the page (phone locked, tab closed, app switched): queue the running
// Number Gym streak and try to send. Whatever doesn't get through is sent on the next visit.
// leaveHook (the Gym's logRun) is safe to call twice: it resets the run after queueing it.
function onHide(){ if(leaveHook) leaveHook(); flushLog({keepalive:true}); }
window.addEventListener("pagehide", onHide);
document.addEventListener("visibilitychange", ()=>{ if(document.visibilityState==="hidden") onHide(); else flushLog(); });
window.addEventListener("online", ()=>flushLog());
async function fetchSheet(){
  if(!SHEET_URL) return;
  try{ const r=await fetch(SHEET_URL+"?t="+Date.now()); const j=await r.json(); sheetRows=Array.isArray(j.rows)?j.rows:[]; sheetSaved=Array.isArray(j.saved)?j.saved:[]; sheetErr=false; pullMine(); }
  catch(e){ sheetErr=true; }
}
// Copies this person's Sheet record into this device's state, so the lesson list
// shows work done on another device (or before the browser's storage was cleared).
function pullMine(){
  const k=nameKey(myName); if(!k || !sheetRows) return false;
  const me=aggregate(sheetRows).find(p=>nameKey(p.name)===k); if(!me) return false;
  const before=JSON.stringify(state); state=mergeState(state, me.data);
  if(JSON.stringify(state)===before) return false;
  save(); return true;
}
// Test accounts, kept out of Progress for everyone except whoever is studying as that name
// on this device. Compared lowercased with spaces removed.
const HIDDEN_NAMES = ["testuser"];
const flatName = n => String(n||"").replace(/\s+/g,"").toLowerCase();
const testName = n => HIDDEN_NAMES.includes(flatName(n));
const hiddenName = n => testName(n) && flatName(n)!==flatName(myName);
function aggregate(rows){
  const by={};
  for(const r of rows){
    const name=normName(r.who); if(!name || hiddenName(name)) continue;
    const k=name.toLowerCase(), p=by[k]||(by[k]={name, data:{lessons:{},gym:{},review:{best:0}}, last:0});
    const ts=+new Date(r.when)||0; if(ts>p.last) p.last=ts;
    const right=+r.right||0, total=+r.total||0, pct=total?right/total:0;
    const L = id => p.data.lessons[id]||(p.data.lessons[id]={slides:false,best:0,tries:0,at:0});
    if(r.kind==="lesson"){ const x=L(r.item); x.best=Math.max(x.best,pct); x.tries++; }
    else if(r.kind==="slides" && LOG_RE.test(r.item)){ /* question and session marks: read by missLog() and recentSessions() */ }
    else if(r.kind==="slides" && COV_RE.test(r.item)){ const x=L(r.item.slice(4)); if(r.item[0]==="c") x.cov=true; else delete x.cov; }
    else if(r.kind==="slides"){ L(r.item).slides=true; }
    else if(r.kind==="review"){ p.data.review.best=Math.max(p.data.review.best,pct); }
    else if(r.kind==="gym"){ const g=p.data.gym[r.item]||(p.data.gym[r.item]={best:0,n:0}); g.best=Math.max(g.best,right); }
  }
  return Object.values(by);
}

/* ---------------- routing ---------------- */
let view="home", keyHandler=null, leaveHook=null, lessonTab="slides", slideIdx={};
document.addEventListener("keydown", e=>{ if(keyHandler && !e.metaKey && !e.ctrlKey && !e.altKey) keyHandler(e); });
document.addEventListener("click", e=>{
  const s=e.target.closest("[data-say]"); if(s){ say(s.dataset.say, s.dataset.v); return; }
  const m=e.target.closest("[data-mk]"); if(m){ toggleMine(m); return; }
  const bl=e.target.closest(".dl .e1.blur"); if(bl){ bl.classList.toggle("peek"); return; }  // English set to Blur: tap to peek
  const t=e.target.closest(".tgt"); if(t){ e.stopPropagation(); showGloss(t); return; }
  if(!e.target.closest(".gloss")) hideGloss();
});
document.addEventListener("keydown", e=>{
  if(e.key==="Escape") hideGloss();
  const t=e.target.closest && e.target.closest(".tgt"); if(t && (e.key==="Enter"||e.key===" ")){ e.preventDefault(); e.stopPropagation(); showGloss(t); }
  const bl=e.target.closest && e.target.closest(".dl .e1.blur"); if(bl && (e.key==="Enter"||e.key===" ")){ e.preventDefault(); e.stopPropagation(); bl.classList.toggle("peek"); }
}, true);
window.addEventListener("hashchange", route);
// Target words: the open lesson's vocab entry for a lemma. An entry like "앞 / 옆" matches each part.
let curL=null;
const vocabOf = (L,w) => (L&&L.vocab||[]).find(([k])=>k===w || k.split(" / ").includes(w));
function hideGloss(){ const g=$(".gloss"); if(g) g.remove(); $$(".tgt.on").forEach(x=>x.classList.remove("on")); }
function showGloss(el){
  const was=el.classList.contains("on"); hideGloss(); if(was) return;
  const v=vocabOf(curL, el.dataset.w); if(!v) return;
  el.classList.add("on");
  const g=document.createElement("div"); g.className="gloss"; g.setAttribute("role","tooltip");
  g.innerHTML=`<span class="ko">${esc(v[0])}</span> <span>${esc(v[1])}</span>${sayBtn(v[0])}`;
  document.body.appendChild(g);
  const r=el.getBoundingClientRect(), w=g.offsetWidth;
  g.style.left=Math.max(8, Math.min(window.scrollX+r.left, window.scrollX+document.documentElement.clientWidth-w-8))+"px";
  g.style.top=(window.scrollY+r.bottom+6)+"px";
}
function route(){
  document.body.classList.remove("on-recap");
  const h=(location.hash||"#home").slice(1);
  keyHandler=null; stopPlay(); hideGloss(); curL=null;
  if(leaveHook){ const f=leaveHook; leaveHook=null; f(); }
  if(h.startsWith("lesson-") && LMAP[h.slice(7)]){ view="lesson"; renderLesson(h.slice(7)); }
  else if(h.startsWith("scene-") && SCENES[h.slice(6)]){ view="scene"; renderScene(h.slice(6)); }
  else if(h==="ear"){ view="scene"; renderEar(); }
  else if(h==="gym"){ view="gym"; renderGym(); }
  else if(h==="who"){ view="who"; renderWho(); }
  else if(h==="review"){ view="review"; renderReview(); }
  else if(h==="say"){ view="say"; renderSayGym(); }
  else if(h==="mine"){ view="mine"; renderMine(); }
  else if(h==="progress"){ view="progress"; renderProgress(); }
  else { view="home"; renderHome(); }
  document.body.classList.toggle("on-scene", view==="scene");
  $$("nav a").forEach(a=>a.setAttribute("aria-current", a.dataset.nav===(view==="lesson"||view==="scene"?"home":view==="mine"?"say":view) ? "page" : "false"));
  onScroll();
}
const app = $("#app");
const wg = s => `<div class="wg" aria-label="${esc(s)}">${[...s].map(ch=>ch===" "?'<span class="sp"></span>':`<span>${esc(ch)}</span>`).join("")}</div>`;

/* ---------------- what's new ---------------- */
// Content added after a lesson first went up carries added:"YYYY-MM-DD": on a slide (new, or changed),
// a practice question (ex or pool) or a Say-it sentence. It shows a small New badge for NEW_DAYS days.
// The lesson's "Added since you were last here" note, and the New chip on the lessons list, stay until you
// tap Got it or finish Practice what's new. This device keeps, per lesson, the newest date you've acknowledged.
// A lesson you haven't started gets no note: all of it is new to you.
const NEW_KEY="uri-hangugeo.seenNew.v1", NEW_DAYS=30;
let seenNew={}; try{ const o=JSON.parse(localStorage.getItem(NEW_KEY)||"{}"); if(o && typeof o==="object") seenNew=o; }catch(e){}
const isFresh = x => !!(x && x.added) && (Date.now()-Date.parse(x.added+"T00:00:00"))/864e5 < NEW_DAYS;
const newB = x => isFresh(x) ? `<span class="newb">New</span>` : "";
const NEWCHIP = `<span class="newb">New</span>`;
function newOf(L){
  const s=seenNew[L.id]||"", un=x=>!!(x && x.added && x.added>s);
  return { slides:(L.slides||[]).map((x,i)=>({x,i})).filter(o=>un(o.x)), ex:L.ex.concat(L.pool||[]).filter(un), say:(L.say||[]).filter(un) };
}
const newN = n => n.slides.length+n.ex.length+n.say.length;
const hasNew = L => status(L.id)!=="new" && newN(newOf(L))>0;
const lastAdded = L => [...(L.slides||[]), ...L.ex, ...(L.pool||[]), ...(L.say||[])].reduce((m,x)=>x&&x.added&&x.added>m?x.added:m, "");
function markNewSeen(L){ seenNew[L.id]=lastAdded(L); try{ localStorage.setItem(NEW_KEY, JSON.stringify(seenNew)); }catch(e){} const b=$("#whatsnew"); if(b) b.remove(); }
const plural = (n,w) => `${n} ${w}${n===1?"":"s"}`;
const fmtDay = d => new Date(d+"T00:00:00").toLocaleDateString(undefined,{month:"short",day:"numeric"});
function whatsNewHTML(L){
  if(!hasNew(L)) return "";
  const n=newOf(L), pr=n.ex.length+n.say.length;
  return `<section class="whatsnew" id="whatsnew" aria-label="What's new in this lesson">
    <div class="wn-h">${NEWCHIP}<b>Added since you were last here</b><span class="muted">${fmtDay(lastAdded(L))}</span></div>
    <ul>${n.slides.map(o=>`<li><button class="linkbtn" data-wslide="${o.i}">Slide ${o.i+1}: ${hl(o.x.h)}</button></li>`).join("")}${n.ex.length?`<li>${plural(n.ex.length,"practice question")}</li>`:""}${n.say.length?`<li>${plural(n.say.length,"Say-it sentence")}</li>`:""}</ul>
    <div class="brow">${pr?`<button class="btn primary" id="wnGo">Practice what's new</button>`:""}<button class="btn" id="wnSeen">Got it</button></div>
  </section>`;
}
const toTabs = () => window.scrollTo({top:$(".tabs").offsetTop-8});
function wireWhatsNew(L){
  $$("[data-wslide]").forEach(b=>b.onclick=()=>{ slideIdx[L.id]=+b.dataset.wslide; goTab(L,"slides",true); toTabs(); });
  const g=$("#wnGo"); if(g) g.onclick=()=>{ goTab(L,"new",true); toTabs(); };
  const s=$("#wnSeen"); if(s) s.onclick=()=>{ markNewSeen(L); toast("Marked as seen"); };
}
// Practice what's new: the new questions, then the new Say-it sentences. It doesn't touch the Practice score.
function renderNewPractice(L,pane){
  const n=newOf(L), cards=n.say.map(it=>({L,it}));
  pane.innerHTML=`<p class="muted" style="margin-top:0">Only what was added since you were last here${n.ex.length&&cards.length?": the questions first, then the sentences to say":""}. This doesn't change your Practice score.</p><div id="nq"></div>`;
  const box=$("#nq",pane);
  const end=score=>{ markNewSeen(L); box.className="";
    box.innerHTML=`<div class="score"><div class="eyebrow">What's new</div>${score?`<div class="big">${score}</div>`:""}<p class="muted" style="margin:0">Done. The note is cleared for this lesson; the New badges stay for a few weeks.</p>
      <div class="brow"><button class="btn primary" id="wnFull">Full practice →</button><button class="btn" id="wnSl">Slides</button></div></div>`;
    $("#wnFull",pane).onclick=()=>goTab(L,"practice",true); $("#wnSl",pane).onclick=()=>goTab(L,"slides",true); };
  const says=()=>sayRun(box, cards, {done:()=>end("")});
  if(!n.ex.length){ if(cards.length) says(); else end(""); return; }
  quiz(box, shuffle(n.ex.slice()), (right,total)=>{
    if(!cards.length){ end(`${right} / ${total}`); return; }
    box.className="";
    box.innerHTML=`<div class="score"><div class="eyebrow">New questions</div><div class="big">${right} / ${total}</div><div class="brow"><button class="btn primary" id="wnSay">Say the new sentences →</button></div></div>`;
    $("#wnSay",pane).onclick=says;
  });
}

/* ---------------- contents and back to top ---------------- */
// The lessons list's sections: a column beside the page on wide screens, a sticky row of chips on narrow ones.
const tocHTML = () => `<nav class="toc" aria-label="Sections">${UNITS.map(U=>{ const ls=inUnit(U.u), d=ls.filter(l=>status(l.id)==="done").length, nw=ls.some(hasNew);
  return `<button data-toc="u${U.u}"><span>${U.name}${nw?NEWCHIP:""}</span><span class="tn">${d}/${ls.length}</span></button>`; }).join("")}<button data-toc="tools"><span>Tools</span></button></nav>`;
const smooth = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
function scrollToId(id){ const el=document.getElementById(id); if(el) window.scrollTo({top:el.getBoundingClientRect().top+scrollY-hdrH()-tocH()-12, behavior:smooth()}); }
// On narrow screens the chip row sticks under the header, so it covers that much more of the page.
const tocH = () => { const t=$(".toc"); return t && getComputedStyle(t).position==="sticky" ? t.offsetHeight : 0; };
const totop=document.createElement("button");
totop.type="button"; totop.className="btn totop"; totop.hidden=true; totop.setAttribute("aria-label","Back to top"); totop.textContent="↑ Top";
totop.onclick=()=>window.scrollTo({top:0, behavior:smooth()});
document.body.prepend(totop);  // first in Tab order: it is hidden again once Tab has moved up the page
function onScroll(){
  totop.hidden = scrollY<600;
  const toc=$(".toc"); if(!toc) return;
  const bs=$$("[data-toc]",toc), off=hdrH()+tocH()+40; let cur=null;
  bs.forEach(b=>{ const el=document.getElementById(b.dataset.toc); if(el && el.getBoundingClientRect().top<=off) cur=b; });
  bs.forEach(b=>b.setAttribute("aria-current", b===cur?"true":"false"));
  if(cur && getComputedStyle(toc).position==="sticky" && !cur.dataset.seen){ bs.forEach(b=>delete b.dataset.seen); cur.dataset.seen="1"; cur.scrollIntoView({block:"nearest", inline:"nearest"}); }
}
addEventListener("scroll", onScroll, {passive:true});
// Narrow screens: the chip row scrolls sideways, so its right edge fades while more chips are off screen.
function tocFade(){ const t=$(".toc"); if(t) t.classList.toggle("more", t.scrollWidth-t.scrollLeft-t.clientWidth>4); }
addEventListener("resize", tocFade);

/* ---------------- home ---------------- */
function renderHome(){
  const next = inUnit(2).find(l=>status(l.id)!=="done") || inUnit(3).find(l=>status(l.id)!=="done") || inUnit(1).find(l=>status(l.id)!=="done");
  const doneN = LESSONS.filter(l=>status(l.id)==="done").length;
  app.innerHTML = `
  <section class="hero">
    <div class="eyebrow">After the KSM textbook · ${inUnit(2).length} new · ${inUnit(3).length} talk · ${inUnit(4).length} scenarios · ${inUnit(5).length} topics · ${inUnit(1).length} review · ${doneN} done</div>
    ${wg("우리 한국어")}
    <p class="lede">New lessons that pick up where class stopped: the past tense, plans and suggestions, ordering and shopping, and joining sentences. The lessons from class are below as review. Each lesson has slides to teach from, a practice quiz, flashcards and a study-together plan.</p>
    <div class="continue">
      ${next ? `<a class="btn primary" href="#lesson-${next.id}">${status(next.id)==="new"?"Start":"Continue"}: ${esc(next.title)}</a>` : `<a class="btn primary" href="#review">All lessons done. Mixed review</a>`}
      ${Object.values(SCENES).map(S=>`<a class="btn" href="#scene-${S.id}">Scene: ${esc(S.title)}</a>`).join("")}
      <a class="btn" href="#ear">Catch it: real voices</a>
      <a class="btn" href="#gym">Number Gym</a>
    </div>
  </section>
  ${tocHTML()}
  ${LESSONS.some(hasNew)?`<div class="card updated">${NEWCHIP}<span><b>Updated since you last looked:</b> ${LESSONS.filter(hasNew).map(l=>`<a href="#lesson-${l.id}">${esc(l.title)}</a>`).join(" · ")}</span></div>`:""}
  ${!myName?`<a class="card nameprompt" href="#who"><span><b>Who's studying?</b> Set your name so your scores show up on the Progress page.</span><span class="btn">Set name</span></a>`:""}
  ${UNITS.map(U=>`<h2 class="unit-h" id="u${U.u}">${U.name}</h2>
  ${U.u===4?`<p class="muted unit-p">Real situations that use several lessons at once. Each one opens when you've done the lessons it builds on; tap a lesson to go to it.</p>`:""}
  ${U.u===5?`<p class="muted unit-p">Everyday words by topic, learned the way they stick: a short passage, then the same scene three times (A, B, C) so every word comes back in context. Always open; the lessons each one leans on are linked if you need them.</p>`:""}
  <div class="list">
    ${inUnit(U.u).map((l,i)=>{ if(isScn(l)) return scnRow(l,i); if(isTopic(l)) return topicRow(l,i); const st=status(l.id), r=state.lessons[l.id];
      return `<a class="row" href="#lesson-${l.id}">
        <div class="num">${i+1}</div>
        <div><h3>${esc(l.title)} <span class="k">${esc(l.ko)}</span>${hasNew(l)?NEWCHIP:""}</h3><p>${esc(l.blurb)}</p>${r&&r.cov&&st==="done"?"":pipsHTML(l.id)}</div>
        <span class="chip ${st}">${r&&r.cov&&!(r.slides&&r.best>=0.8)?"Covered in class":STATUS_TXT[st]}</span>
      </a>`;}).join("")}
  </div>`).join("")}
  <div class="tools" id="tools">
    <a class="tool" href="#say"><h3>Say it in Korean</h3><p>English sentences to say out loud in Korean, polite or 반말, then check. Ones you miss come back first.</p></a>
    <a class="tool" href="#gym"><h3>Number Gym</h3><p>Endless drills: Sino and native numbers, clock times, counters, ages and prices.</p></a>
    <a class="tool" href="#review"><h3>Mixed review</h3><p>Twelve questions from the lessons you've started, with the ones you got wrong first. Good for warming up before class time together.</p></a>
    <a class="tool" href="#progress"><h3>Progress</h3><p>Lesson scores for each of us, side by side.</p></a>
  </div>`;
  $$("[data-toc]").forEach(b=>b.onclick=()=>scrollToId(b.dataset.toc));
  const toc=$(".toc"); if(toc){ toc.addEventListener("scroll", tocFade, {passive:true}); tocFade(); }
}

// A scenario on the lessons list: its title, then one chip per lesson it builds on (ticked when done).
const needChip = id => { const N=LMAP[id], st=status(id);
  return `<a class="need ${st}" href="#lesson-${id}" title="${esc(N.title)}: ${STATUS_TXT[st]}"><span class="ko">${esc(N.ko)}</span>${st==="done"?'<span class="tick" aria-label="done">✓</span>':""}</a>`; };
function scnRow(l,i){
  const left=needsLeft(l), st=status(l.id), all=l.needs.length;
  return `<div class="row scn${left.length?" locked":""}">
    <div class="num">${i+1}</div>
    <div><h3><a class="rowlink" href="#lesson-${l.id}">${esc(l.title)}</a> <span class="k">${esc(l.ko)}</span>${hasNew(l)?NEWCHIP:""}</h3><p>${esc(l.blurb)}</p>
      <div class="needs" aria-label="Builds on">${l.needs.map(needChip).join("")}</div>${left.length?"":pipsHTML(l.id)}</div>
    ${left.length ? `<span class="chip lock">Locked · ${all-left.length} of ${all}</span>`
      : `<span class="chip ${st==="new"?"open":st}">${st==="new"?"Open":STATUS_TXT[st]}</span>`}
  </div>`;
}

// A topic on the lessons list: never locked. Its uses[] are plain links to the lessons it leans on.
function topicRow(l,i){
  const st=status(l.id);
  return `<div class="row scn">
    <div class="num">${i+1}</div>
    <div><h3><a class="rowlink" href="#lesson-${l.id}">${esc(l.title)}</a> <span class="k">${esc(l.ko)}</span>${hasNew(l)?NEWCHIP:""}</h3><p>${esc(l.blurb)}</p>
      ${(l.uses||[]).length?`<div class="needs uses" aria-label="Leans on">${l.uses.map(needChip).join("")}</div>`:""}${pipsHTML(l.id)}</div>
    <span class="chip ${st==="new"?"open":st}">${st==="new"?`${l.vocab.length} words`:STATUS_TXT[st]}</span>
  </div>`;
}

/* ---------------- lesson ---------------- */
function renderLesson(id){
  const L=LMAP[id], n=lnum(L), U=unitInfo(L), scn=isScn(L), left=scn?needsLeft(L):[];
  curL=L; if(lessonTab==="new") lessonTab="slides";
  const gated = left.length>0 && !openAnyway.has(L.id);
  app.innerHTML = `
  <a class="crumb" href="#home">← All lessons</a>
  <div class="lhead">
    <div class="eyebrow">${scn?`Scenario ${n} of ${inUnit(4).length}`:isTopic(L)?`Topic ${n} of ${inUnit(5).length} · ${L.vocab.length} words`:`${U.short} · Lesson ${n} of ${inUnit(U.u).length}`}</div>
    ${wg(L.ko)}
    <h1>${esc(L.title)}</h1>
    ${L.src.length?`<div class="src">Full explanation on How to Study Korean: ${L.src.map(k=>`<a href="${SRC[k].u}" target="_blank" rel="noopener">${SRC[k].n} (${esc(SRC[k].t)})</a>`).join(" · ")}</div>`:""}
    ${unitOf(L)===1?covHTML(L):""}
    ${gated||(L.slides||[]).length===0?"":`<div id="lpips">${pipsHTML(L.id,true)}</div>`}
    ${gated?"":`<button class="btn primary studytog" id="studyTog">Study together ▶</button>${SCENES[L.id]?` <a class="btn studytog" href="#scene-${L.id}">Scene drill →</a>`:""}`}
    ${isTopic(L)&&(L.uses||[]).length?`<div class="needs uses"><span class="muted">Leans on</span>${L.uses.map(needChip).join("")}</div>`:""}
  </div>
  ${scn?gateHTML(L,left,gated):""}
  ${gated?"":whatsNewHTML(L)}
  ${gated?"":`<div class="tabs" role="tablist">
    ${lessonTabs(L).map(([k,t])=>`<button role="tab" id="tab-${k}" data-tab="${k}" aria-selected="${lessonTab===k}">${t}</button>`).join("")}
  </div>
  <div id="pane"></div>`}`;
  $$("[data-cov]").forEach(b=>b.onclick=e=>{ e.preventDefault(); const k=b.dataset.cov, on=!(state.lessons[k]&&state.lessons[k].cov); setCovered(k,on); toast(on?"Marked as covered in class":"No longer marked as covered"); renderLesson(id); });
  const oa=$("#openAnyway"); if(oa) oa.onclick=()=>{ openAnyway.add(L.id); renderLesson(id); };
  if(gated) return;
  $$(".tabs button").forEach(b=>b.onclick=()=>goTab(L, b.dataset.tab, true));
  wirePips(L); wireWhatsNew(L);
  $("#studyTog").onclick=()=>{ startSession(L); window.scrollTo({top:$(".tabs").offsetTop-8}); };
  showTab(L);
}
// Unit 1 lessons were taught in class: one tap counts one as done without redoing the quiz.
function covHTML(L){
  const r=state.lessons[L.id], cov=!!(r&&r.cov), done=status(L.id)==="done";
  if(done && !cov) return "";
  return `<div class="covrow">${cov?`<span class="chip done">Covered in class</span><button class="linkbtn" data-cov="${L.id}">Undo</button>`
    :`<button class="btn" data-cov="${L.id}">Covered in class</button><span class="muted">Counts this review lesson as done, for scenarios that build on it.</span>`}</div>`;
}
// The lessons a scenario builds on. Locked: a checklist with a way into each lesson, and Open anyway.
function gateHTML(L,left,gated){
  const all=L.needs.length;
  const rows=L.needs.map(id=>{ const N=LMAP[id], st=status(id), r=state.lessons[id];
    return `<li class="gl ${st}"><a href="#lesson-${id}"><span class="gtick" aria-hidden="true">${st==="done"?"✓":""}</span><span class="ko">${esc(N.ko)}</span> <span>${esc(N.title)}</span></a>
      <span class="chip ${st}">${STATUS_TXT[st]}${r&&r.best&&st!=="done"?` · ${Math.round(r.best*100)}%`:""}</span>
      ${unitOf(N)===1&&st!=="done"?`<button class="linkbtn" data-cov="${id}">Covered in class</button>`:""}</li>`; }).join("");
  if(!left.length) return `<details class="gate open"><summary>Builds on ${all} lessons, all done ✓</summary><ul class="glist">${rows}</ul></details>`;
  if(!gated) return `<details class="gate open early"><summary>Opened early: ${all-left.length} of ${all} lessons done. Show them</summary><ul class="glist">${rows}</ul></details>`;
  return `<section class="gate shut">
    <div class="gtop"><div><div class="eyebrow">Locked</div>
      <h2>${all-left.length} of ${all} lessons done</h2>
      <p class="muted">Finish ${left.length===1?"this lesson":`these ${left.length} lessons`} and the scenario opens. Tap one to go straight to it.</p></div>
      <div class="gbar" role="progressbar" aria-valuemin="0" aria-valuemax="${all}" aria-valuenow="${all-left.length}"><i style="width:${Math.round((all-left.length)/all*100)}%"></i></div></div>
    <ul class="glist">${rows}</ul>
    <div class="brow"><button class="btn" id="openAnyway">Open anyway</button><span class="muted">For studying together when one of you is ahead.</span></div>
  </section>`;
}
// The Say it and Dialogue tabs show only on lessons that have them.
// A topic reads in the order it's learned: the passage, the three conversations, then the words in context.
const lessonTabs = L => isTopic(L) ? [["slides","Slides"],["plan","Study together"],...(L.passage?[["passage","Passage"]]:[]),...(L.dlg?[["dlg","Conversations"]]:[]),["words","Words"],["practice","Practice"],...(L.say&&L.say.length?[["say","Say it"]]:[]),...(L.roles&&L.roles.length?[["roles","Role cards"]]:[]),["recap","Recap"]]
  : [["slides","Slides"],["plan","Study together"],["practice","Practice"],...(L.say&&L.say.length?[["say","Say it"]]:[]),...(L.dlg?[["dlg","Dialogue"]]:[]),...(L.roles&&L.roles.length?[["roles","Role cards"]]:[]),["words","Words"],["recap","Recap"]];
// fromTab: a tab was clicked. Otherwise a button inside a tab asked for another one (Practice's
// "Say it in Korean →"); in a session that moves to the matching step instead of leaving it.
function goTab(L,k,fromTab){
  if(document.fullscreenElement) document.exitFullscreen().catch(()=>{});
  if(!fromTab && lessonTab==="session"){ const j=L.plan.findIndex(p=>stepKind(L,p[1])===k); if(j>=0){ sesStep[L.id]=j; showTab(L); return; } }
  lessonTab=k; showTab(L);
}
// The session sits under the Study together tab, and only for the lesson it was started in.
function showTab(L){
  keyHandler=null; stopPlay();
  if(lessonTab==="session" && sesFor!==L.id) lessonTab="plan";
  if(lessonTab==="new" && !hasNew(L) && !$("#nq")) lessonTab="slides";
  if(lessonTab!=="session" && lessonTab!=="new" && !lessonTabs(L).some(([k])=>k===lessonTab)) lessonTab="slides";
  $$(".tabs button").forEach(x=>x.setAttribute("aria-selected", x.dataset.tab===(lessonTab==="session"?"plan":lessonTab)));
  const pane=$("#pane");
  document.body.classList.toggle("on-recap", lessonTab==="recap");
  if(lessonTab==="session") renderSession(L,pane);
  else if(lessonTab==="new") renderNewPractice(L,pane);
  else if(lessonTab==="slides") renderSlides(L,pane);
  else if(lessonTab==="practice") renderPractice(L,pane);
  else if(lessonTab==="say") renderSayTab(L,pane);
  else if(lessonTab==="passage") renderPassage(L,pane);
  else if(lessonTab==="dlg") renderDlgTab(L,pane);
  else if(lessonTab==="roles") renderRoles(L,pane);
  else if(lessonTab==="words") renderWords(L,pane);
  else if(lessonTab==="recap") renderRecap(L,pane);
  else renderPlan(L,pane);
}
const tableHTML = t => `<div class="tw"><table><thead><tr>${t[0].map(c=>`<th>${hl(c)}</th>`).join("")}</tr></thead><tbody>${t.slice(1).map(r=>`<tr>${r.map(c=>`<td class="ko">${hl(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
// A change chain (stem -> ... -> final form); withSay adds a play button for the final form.
const chainHTML = (c,withSay) => `<div class="chain">${c.map((x,j)=>(j?`<span class="arr" aria-label="becomes"></span>`:"")+`<span class="stp ko${j===c.length-1?" fin":""}">${hl(x)}</span>`).join("")}${withSay?sayBtn(c[c.length-1]):""}</div>`;
const exHTML = ([k,e,ban]) => `<div class="ex">${sayBtn(k)}<div><div class="k1 ko">${hl(k)}</div><div class="e1">${esc(e)}</div></div>${mineBtn(k,e,ban,curL&&curL.id)}</div>`;
function present(el){ if(el.requestFullscreen) el.requestFullscreen().catch(()=>toast("Full screen isn't available here.")); else toast("Full screen isn't available here."); }
function slideHTML(s){
  let h=`<h2>${hl(s.h)}</h2>`;
  // A change chain leads: the worked example first, then the rule in p.
  if(s.steps) h+=`<div class="steps">${s.steps.map(c=>chainHTML(c,true)).join("")}</div>`;
  if(s.p) h+=`<p>${hl(s.p)}</p>`;
  if(s.t) h+=tableHTML(s.t);
  if(s.ex) h+=`<div class="exs">${s.ex.map(exHTML).join("")}</div>`;
  if(s.note) h+=[].concat(s.note).map(noteHTML).join("");
  return h;
}
// "Watch out:" marks an exception you'll hit; "See also:" points to another lesson.
function noteHTML(n){
  const m=/^(Watch out|See also):\s*/.exec(n);
  if(!m) return `<div class="note">${hl(n)}</div>`;
  return `<div class="note ${m[1]==="Watch out"?"warn":"see"}"><span class="nlab">${m[1]}</span>${hl(n.slice(m[0].length))}</div>`;
}
function renderSlides(L,pane){
  const rec=lessonRec(L.id); if(!rec.at){ rec.at=Date.now(); save(); }
  let i=Math.min(slideIdx[L.id]||0, L.slides.length-1);
  // The last slide leads to the next content tab in this lesson's order (Passage for a topic, Practice for
  // grammar), skipping Study together, which sits right after Slides.
  const tabs=lessonTabs(L), after=tabs.slice(tabs.findIndex(([k])=>k==="slides")+1).find(([k])=>k!=="plan")||["practice","Practice"];
  pane.innerHTML = `<ul class="goals">${L.goals.map(g=>`<li>${hl(g)}</li>`).join("")}</ul>
    <section class="slide" id="slide" aria-live="polite"></section>
    <div class="snav">
      <button class="btn" id="prev">← Back</button>
      <div class="dots" id="dots"></div>
      <div class="brow"><button class="btn" id="fs">Present</button><button class="btn primary" id="next">Next →</button></div>
    </div>`;
  const draw=()=>{
    slideIdx[L.id]=i;
    $("#slide").innerHTML = `<div class="slidetop"><div class="count">Slide ${i+1} / ${L.slides.length}${newB(L.slides[i])}</div>${legendHTML(rolesIn(L.slides[i]))}</div>`+slideHTML(L.slides[i]);
    $("#dots").innerHTML = L.slides.map((s,j)=>`<button${isFresh(s)?' class="new"':""} aria-label="Slide ${j+1}${isFresh(s)?" (new)":""}" aria-current="${j===i}" data-j="${j}"></button>`).join("");
    $$("#dots button").forEach(b=>b.onclick=()=>{ i=+b.dataset.j; draw(); });
    $("#prev").disabled = i===0;
    $("#next").textContent = i===L.slides.length-1 ? `Go to ${after[1].toLowerCase()} →` : "Next →";
    if(i===L.slides.length-1) markSlides(L);
  };
  $("#prev").onclick=()=>{ if(i>0){ i--; draw(); } };
  $("#next").onclick=()=>{ if(i<L.slides.length-1){ i++; draw(); } else goTab(L,after[0]); };
  $("#fs").onclick=()=>present($("#slide"));
  keyHandler=e=>{ if(e.key==="ArrowRight"){ if(i<L.slides.length-1){ i++; draw(); } } else if(e.key==="ArrowLeft"){ if(i>0){ i--; draw(); } } };
  draw();
}
// Every place a topic's target word is marked: vocab entry -> [{ko, en, where}], passage first, then the
// conversations' As-spoken scripts in order. Words and the cloze practice are both built from this.
function tgtUses(L){
  const out=new Map((L.vocab||[]).map(([k])=>[k,[]]));
  const add=(ko,en,where)=>{ const seen=new Set();
    for(const m of String(ko).matchAll(TGT_RE)){ const v=vocabOf(L, m[2]||strip(m[1])); if(v && !seen.has(v[0])){ seen.add(v[0]); out.get(v[0]).push({ko,en,where,form:strip(m[1])}); } } };
  if(L.passage) L.passage.lines.forEach(([ko,en])=>add(ko,en,"Passage"));
  dlgList(L).forEach((D,i)=>D.lines.forEach(l=>add(l[1],l[2],D.title||`Conversation ${i+1}`)));
  return out;
}
const ctxHTML = u => `<div class="ex">${sayBtn(u.ko)}<div><div class="k1 ko">${hl(u.ko)}</div><div class="e1">${esc(u.en)} <span class="wwhere">${esc(u.where)}</span></div></div></div>`;
// A topic's Words tab: each word with how often you met it and the first sentence it came in.
function renderTopicWords(L,pane){
  const U=tgtUses(L);
  pane.innerHTML = `<p class="muted" style="margin-top:0">Every word with the sentence you first met it in. Try to remember the meaning from the sentence before you tap the word.</p>
  <div class="wlist">${L.vocab.map(([k,e])=>{ const us=U.get(k)||[];
    return `<div class="wrow" data-k="${esc(k)}"><div class="whead"><button class="wface"><span class="f1 ko">${esc(k)}</span><span class="b1">${esc(e)}</span></button>${sayBtn(k)}<span class="wn">met ${us.length}×</span></div>
      ${us.length?`<div class="wctx">${ctxHTML(us[0])}${us.length>1?`<details class="wall"><summary>The other ${us.length-1}</summary><div class="exs">${us.slice(1).map(ctxHTML).join("")}</div></details>`:""}</div>`:""}</div>`; }).join("")}</div>
  <div class="brow" style="margin-top:14px"><button class="btn" id="shuf">Shuffle</button><button class="btn" id="flipall">Show all meanings</button></div>`;
  $$(".wrow",pane).forEach(r=>{ const k=r.dataset.k; $$(".tgt",r).forEach(t=>{ const v=vocabOf(L,t.dataset.w); if(v&&v[0]===k) t.classList.add("me"); }); });
  $$(".wface",pane).forEach(b=>b.onclick=()=>b.closest(".wrow").classList.toggle("flipped"));
  $("#shuf",pane).onclick=()=>{ L.vocab=shuffle(L.vocab.slice()); renderTopicWords(L,pane); };
  $("#flipall",pane).onclick=()=>{ const any=$$(".wrow:not(.flipped)",pane).length; $$(".wrow",pane).forEach(c=>c.classList.toggle("flipped", !!any)); };
}
// The passage: a short piece of connected Korean that sets the scene before the conversations.
// English sits under each sentence; with English hidden, tap a sentence to see just its English.
function renderPassage(L,pane){
  const P=L.passage;
  const draw=()=>{
    pane.innerHTML = `${P.intro?`<p class="dscene">${hl(P.intro)}</p>`:""}
      <div class="brow"><button class="btn primary" id="pplay"></button>${enSwHTML()}</div>
      <article class="psg${dlgEnM==="hide"?" noen":dlgEnM==="blur"?" blur":""}" id="psg">${P.title?`<h3>${esc(P.title)}</h3>`:""}${P.lines.map(([k,e],j)=>`<div class="pl" data-j="${j}"><div><div class="ko pko">${hl(k)}</div><div class="e1">${esc(e)}</div></div>${sayBtn(k)}</div>`).join("")}</article>
      <p class="muted dtip">${dlgEnM==="hide"?"Tap a sentence to see its English. ":dlgEnM==="blur"?"Tap a sentence to unblur its English. ":""}Tap an underlined word for its meaning.</p>
      ${L.dlg?`<div class="brow"><button class="btn" id="todlg">Conversations →</button></div>`:""}`;
    const box=$("#psg",pane);
    playBtn($("#pplay",pane), box, P.lines.map((l,j)=>[l[0],0,j]), "▶ Play all");
    wireEnSw(pane, draw);
    $$(".pl",box).forEach(r=>r.onclick=e=>{ if(e.target.closest(".tgt,.say")) return; r.classList.toggle("show"); });
    const td=$("#todlg",pane); if(td) td.onclick=()=>goTab(L,"dlg");
  };
  touch(L); draw();
}
function renderWords(L,pane){
  if(L.passage) return renderTopicWords(L,pane);
  pane.innerHTML = `<p class="muted" style="margin-top:0">Tap a card to see the meaning. Try to say it before you flip.</p>
  <div class="cards">${L.vocab.map(([k,e])=>`<div class="fc"><button class="fc-face"><span><span class="f1 ko">${esc(k)}</span><span class="b1">${esc(e)}</span></span></button>${sayBtn(k)}</div>`).join("")}</div>
  <div class="brow" style="margin-top:14px"><button class="btn" id="shuf">Shuffle</button><button class="btn" id="flipall">Flip all</button></div>`;
  $$(".fc-face",pane).forEach(b=>b.onclick=()=>b.parentElement.classList.toggle("flipped"));
  $("#shuf",pane).onclick=()=>{ L.vocab=shuffle(L.vocab.slice()); renderWords(L,pane); };
  $("#flipall",pane).onclick=()=>{ const any=$$(".fc:not(.flipped)",pane).length; $$(".fc",pane).forEach(c=>c.classList.toggle("flipped", !!any)); };
}
// One-screen recap, derived from the lesson's own data. Optional L.recap={rules:[...], ex:[[ko,en],...]} overrides
// the goals list and the sentences. Prints alone on one page (see @media print).
function renderRecap(L,pane){
  const R=L.recap||{}, sl=L.slides||[];
  const rules=R.rules||L.goals||[];
  const chains=[], seen=new Set();
  sl.forEach(s=>(s.steps||[]).forEach(c=>{ const k=c.join("|"); if(!seen.has(k)){ seen.add(k); chains.push(c); } }));
  const tabs=sl.filter(s=>s.t).slice(0,2).map(s=>s.t);
  const fromSay=!R.ex && L.say && L.say.length;
  const ex=(R.ex || (fromSay ? L.say.map(x=>[x.ko,x.en,x.ban]) : [].concat(...sl.map(s=>s.ex||[])))).slice(0,5);
  pane.innerHTML=`<article class="recap" id="recap">
    <div class="rchead"><div><span class="ko rcko">${esc(L.ko)}</span> <strong>${esc(L.title)}</strong></div>
      <button class="btn rcprint" id="rcprint">Print</button></div>
    <div class="rcgrid">
      <div class="rccol">
        ${rules.length?`<h3>${R.rules?"Rules":"You can"}</h3><ul class="rcl">${rules.map(g=>`<li>${hl(g)}</li>`).join("")}</ul>`:""}
        ${chains.length?`<h3>How it changes</h3><div class="rcsteps">${chains.map(c=>chainHTML(c)).join("")}</div>`:""}
      </div>
      <div class="rccol">
        ${tabs.map(tableHTML).join("")}
      </div>
    </div>
    ${ex.length?`<h3>${fromSay?"Five sentences":"Examples"}</h3><div class="exs rcex">${ex.map(exHTML).join("")}</div>`:""}
    ${isTopic(L)?`<h3>The ${L.vocab.length} words</h3><div class="rcwords">${L.vocab.map(([k,e])=>`<div><span class="ko">${esc(k)}</span> <span class="muted">${esc(e)}</span></div>`).join("")}</div>`:""}</article>`;
  $("#rcprint",pane).onclick=()=>window.print();
}
function renderPlan(L,pane){
  const total=planMins(L);
  pane.innerHTML = `<div class="planhead"><p class="muted" style="margin:0">A ${total}-minute session for teaching this together. Run it step by step on a shared screen.</p><button class="btn primary" id="runses">Run as a session →</button></div>
  <div class="plan">${L.plan.map(([m,t,d])=>`<div class="step"><div class="min">${m}′</div><div><h3>${esc(t)}</h3><p>${hl(d)}</p></div></div>`).join("")}</div>
  <h3 class="section-h">Conversation questions</h3>
  <div class="talk">${L.talk.map(talkHTML).join("")}</div>
  <h3 class="section-h">After the session</h3>
  <p style="margin:0">${afterHTML(L)}</p>`;
  $("#runses",pane).onclick=()=>startSession(L);
}
const afterHTML = L => `${esc(L.after)} ${L.src.map(k=>`<a href="${SRC[k].u}" target="_blank" rel="noopener">${SRC[k].n}</a>`).join(" · ")}`;
// A conversation question: [korean, english] or [korean, english, sample answer, its english, follow-up, its english].
// The sample answer and follow-up stay folded until you open them, so you answer first.
function talkHTML(t){
  const [k,e,a,ae,f,fe]=t;
  return `<div class="ex tq">${sayBtn(k)}<div><div class="k1 ko">${esc(k)}</div><div class="e1">${esc(e)}</div>
    ${a?`<details class="tqa"><summary>Sample answer${f?" and a follow-up":""}</summary>
      <div class="tqrow"><span class="lvtag">Answer</span><span class="ko">${esc(a)}</span>${sayBtn(a)}</div><div class="e1">${esc(ae||"")}</div>
      ${f?`<div class="tqrow"><span class="lvtag">Then ask</span><span class="ko">${esc(f)}</span>${sayBtn(f)}</div><div class="e1">${esc(fe||"")}</div>`:""}
    </details>`:""}</div></div>`;
}

/* ---------------- session mode ---------------- */
// The lesson plan run one step per screen, each with what it needs on screen: the warm-up questions,
// the slides the step names, or the Practice, Say it or Dialogue tab itself. The kind of step comes from
// its title and the slides from its text ("Slides 4 to 6", "Slide 7", "Slides 4 and 5", "then slide 5"),
// so plans need no extra fields. Only one lesson's session is live at a time (sesFor).
let sesStep={}, sesFor=null;
// Starts the lesson's session at step 1: the header's "Study together" button and the plan's "Run as a session".
function startSession(L){ sesFor=L.id; sesStep[L.id]=0; goTab(L,"session",true); }
function stepKind(L,t){
  if(/^warm/i.test(t)) return "warm";
  if(/^check$/i.test(t)) return "practice";
  if(/^say it$/i.test(t) && L.say && L.say.length) return "say";
  if(/^(dialogue|conversations?( [abc])?)$/i.test(t) && L.dlg) return "dlg";
  if(/^passage$/i.test(t) && L.passage) return "passage";
  if(/^words( in context)?$/i.test(t) && L.passage) return "words";
  if(/^role cards$/i.test(t) && L.roles && L.roles.length) return "roles";
  return "do";
}
function stepSlides(L,text){
  const out=new Set();
  for(const m of text.matchAll(/\bslides? (\d+(?:\s*(?:,|and|to|-|–)\s*\d+)*)/gi)){
    const tk=m[1].split(/\s*(,|and|to|-|–)\s*/);
    for(let i=0;i<tk.length;i+=2){
      const v=+tk[i], sep=tk[i-1];
      if(sep && /^(to|-|–)$/.test(sep)) for(let x=+tk[i-2]+1;x<=v;x++) out.add(x); else out.add(v);
    }
  }
  return [...out].filter(x=>x>=1 && x<=L.slides.length).sort((a,b)=>a-b).map(x=>x-1);
}
// Other places a step's text sends you, as buttons that open them under the step.
const SES_MORE=[[/Words tab/,"words","Words"],[/Passage tab/,"passage","Passage"],[/(Dialogue|Conversations) tab/,"dlg","Dialogue"],[/Practice tab/,"practice","Practice"],[/Say it tab/,"say","Say it"],[/Role cards tab/,"roles","Role cards"]];
function renderSession(L,pane){
  const n=L.plan.length, i=Math.min(sesStep[L.id]||0, n);
  keyHandler=null; stopPlay();
  const chips=`<div class="seschips" role="group" aria-label="Steps">${L.plan.map(([m,t],j)=>`<button data-st="${j}" aria-current="${j===i}"${j<i?' class="past"':""}><span class="sn">${j+1}</span>${esc(t)}</button>`).join("")}</div>`;
  if(i>=n){
    if((L.slides||[]).length) markSlides(L);
    pane.innerHTML = `<div class="seshead"><button class="btn" id="sesplan">← Study together</button></div>${chips}
      <div class="sescard score"><div class="eyebrow">Session done</div><div class="big">${planMins(L)}′</div>
      <p style="margin:0;max-width:60ch">${afterHTML(L)}</p>
      <div class="brow"><button class="btn" id="sesagain">From the top</button>${nextLesson(L)?`<a class="btn primary" href="#lesson-${nextLesson(L).id}">Next lesson →</a>`:""}</div></div>
      <div class="card sessave" id="sessave"></div>`;
    sesWire(L,pane);
    $("#sesagain",pane).onclick=()=>{ sesStep[L.id]=0; delete sesSaved[L.id]; renderSession(L,pane); };
    sesSave(L, $("#sessave",pane));
    return;
  }
  const [m,t,d]=L.plan[i], kind=stepKind(L,t), sl=kind==="do"||kind==="warm" ? stepSlides(L,t+" "+d) : [];
  const more=kind==="do"||kind==="warm" ? SES_MORE.filter(([re,k])=>re.test(d) && lessonTabs(L).some(([x])=>x===k)) : [];
  pane.innerHTML = `<div class="seshead"><button class="btn" id="sesplan">← Study together</button>
      <div class="stimer" id="stimer"><span class="tclock" aria-live="off"></span><button class="btn" id="stgo"></button><button class="btn" id="stre">Reset</button></div></div>
    ${chips}
    <div class="sescard">
      <div class="eyebrow">Step ${i+1} of ${n} · ${m} minutes</div>
      <h2 class="sesh">${esc(t)}</h2>
      <p class="sesdo">${hl(d)}</p>
      ${more.length||/Number Gym/.test(d)?`<div class="brow sesmore">${more.map(([,k,lab])=>`<button class="btn" data-more="${k}" aria-pressed="false">${lab}</button>`).join("")}${/Number Gym/.test(d)?`<a class="btn" href="#gym">Number Gym ↗</a>`:""}</div>`:""}
    </div>
    <div id="sesx"></div>
    <div class="snav"><button class="btn" id="sesprev"${i===0?" disabled":""}>← Back</button><button class="btn primary" id="sesnext">${i===n-1?"Finish":"Next step →"}</button></div>`;
  sesWire(L,pane);
  sesTimer($("#stimer",pane), +m);
  const x=$("#sesx",pane);
  if(kind==="warm") x.innerHTML=`<div class="talk sestalk">${L.talk.map(talkHTML).join("")}</div>`;
  if(kind==="practice") renderPractice(L,x);
  if(kind==="say") renderSayTab(L,x);
  if(kind==="dlg"){ const m=/ ([abc])$/i.exec(t); if(m) dlgScene[L.id]=Math.min("abc".indexOf(m[1].toLowerCase()), dlgList(L).length-1); renderDlgTab(L,x); }
  if(kind==="passage") renderPassage(L,x);
  if(kind==="words") renderWords(L,x);
  if(kind==="roles") renderRoles(L,x);
  if(sl.length){ const box=document.createElement("div"); x.prepend(box); sesSlides(L,box,sl); }
  $$("[data-more]",pane).forEach(b=>b.onclick=()=>{
    const on=b.getAttribute("aria-pressed")!=="true";
    $$("[data-more]",pane).forEach(o=>o.setAttribute("aria-pressed","false"));
    let mx=$("#sesmorex",pane); if(mx) mx.remove();
    keyHandler=null; stopPlay();
    if(!on) return;
    b.setAttribute("aria-pressed","true");
    mx=document.createElement("div"); mx.id="sesmorex"; mx.className="sesmorex"; x.append(mx);
    const k=b.dataset.more;
    if(k==="words") renderWords(L,mx); else if(k==="passage") renderPassage(L,mx); else if(k==="dlg") renderDlgTab(L,mx); else if(k==="roles") renderRoles(L,mx); else if(k==="practice") renderPractice(L,mx); else renderSayTab(L,mx);
  });
}
// End of a session: who was there and which steps felt shaky, sent to the Sheet (ses- / shk- marks)
// and shown on the Progress page. Names come from the Sheet; the person on this device is ticked.
const sesSaved={};   // lesson id -> saved during this visit
async function sesSave(L, box){
  if(sesSaved[L.id]){ box.innerHTML=`<h3>Session saved</h3><p class="muted" style="margin:0">It's on the Progress page under Recent sessions.</p>`; return; }
  if(!myName){ box.innerHTML=`<h3>Save this session</h3><p class="muted" style="margin:0"><a href="#who">Set your name</a> first, so the session is saved under it.</p>`; return; }
  const names=()=>{ const out=[myName]; for(const p of sheetRows?aggregate(sheetRows):[]) if(!testName(p.name) && !out.some(n=>nameKey(n)===nameKey(p.name))) out.push(p.name); return out; };
  const draw=()=>{
    // a redraw (names arriving from the Sheet) keeps whatever was already ticked
    const on=$$(".tog",box).length ? new Set($$(".tog[aria-pressed=true]",box).map(b=>b.dataset.who!=null?"w:"+nameKey(b.dataset.who):"s:"+b.dataset.shk)) : null;
    box.innerHTML=`<h3>Save this session</h3>
      <p class="muted" style="margin:0 0 10px">For the Progress page: who was here, and what to go over next time.</p>
      <div class="sslab">Who was here?</div><div class="brow">${names().map((n,i)=>`<button class="btn tog" data-who="${esc(n)}" aria-pressed="${on?on.has("w:"+nameKey(n)):i===0}">${esc(n)}</button>`).join("")}</div>
      <div class="sslab">Anything shaky? Tap the steps to go over again.</div><div class="brow">${L.plan.map(([,t],j)=>`<button class="btn tog" data-shk="${j}" aria-pressed="${!!on&&on.has("s:"+j)}">${esc(t)}</button>`).join("")}</div>
      <div class="brow" style="margin-top:12px"><button class="btn primary" id="sssave">Save session</button></div>`;
    $$(".tog",box).forEach(b=>b.onclick=()=>b.setAttribute("aria-pressed", b.getAttribute("aria-pressed")!=="true"));
    $("#sssave",box).onclick=()=>{
      const who=$$("[data-who]",box).filter(b=>b.getAttribute("aria-pressed")==="true").map(b=>b.dataset.who);
      if(!who.length){ toast("Tick at least one name."); return; }
      who.forEach(n=>logMark("ses-"+L.id, n));
      $$("[data-shk]",box).filter(b=>b.getAttribute("aria-pressed")==="true").forEach(b=>logMark("shk-"+L.id+"-"+b.dataset.shk));
      sesSaved[L.id]=true; sesSave(L, box);
    };
  };
  draw();
  if(SHEET_URL && sheetRows===null){ await fetchSheet(); if(box.isConnected && !sesSaved[L.id]) draw(); }
}
function sesWire(L,pane){
  const go=j=>{ sesStep[L.id]=j; renderSession(L,pane); window.scrollTo({top:$(".tabs").offsetTop-8}); };
  $("#sesplan",pane).onclick=()=>goTab(L,"plan",true);
  $$("[data-st]",pane).forEach(b=>b.onclick=()=>go(+b.dataset.st));
  const p=$("#sesprev",pane), nx=$("#sesnext",pane), i=sesStep[L.id]||0;
  if(p) p.onclick=()=>go(i-1);
  if(nx) nx.onclick=()=>{ if(i===lastSlideStep(L)) markSlides(L); go(i+1); };
}
// The last plan step that shows slides: moving on from it counts the slides as seen.
function lastSlideStep(L){ let k=-1; L.plan.forEach(([,t,d],j)=>{ const kind=stepKind(L,t); if((kind==="do"||kind==="warm") && stepSlides(L,t+" "+d).length) k=j; }); return k; }
// The slides a step names, with Back / Next and Present. Arrow keys move between them.
function sesSlides(L,box,idx){
  let i=0;
  const draw=()=>{
    const s=L.slides[idx[i]];
    if(idx[i]===L.slides.length-1) markSlides(L);
    box.innerHTML = `<section class="slide sesslide"><div class="slidetop"><div class="count">Slide ${idx[i]+1} of ${L.slides.length}</div>${legendHTML(rolesIn(s))}</div>${slideHTML(s)}</section>
      ${idx.length>1?`<div class="snav"><button class="btn" data-sv="-1"${i===0?" disabled":""}>← Slide ${i?idx[i-1]+1:""}</button><span class="muted">${i+1} of ${idx.length} for this step</span><div class="brow"><button class="btn" data-fs>Present</button><button class="btn" data-sv="1"${i===idx.length-1?" disabled":""}>Slide ${i<idx.length-1?idx[i+1]+1:""} →</button></div></div>`
      :`<div class="snav"><span></span><button class="btn" data-fs>Present</button></div>`}`;
    $$("[data-sv]",box).forEach(b=>b.onclick=()=>{ i+=+b.dataset.sv; draw(); });
    $("[data-fs]",box).onclick=()=>present($(".slide",box));
  };
  keyHandler=e=>{ if(e.key==="ArrowRight" && i<idx.length-1){ i++; draw(); } else if(e.key==="ArrowLeft" && i>0){ i--; draw(); } };
  draw();
}
// Counts down the step's minutes, then keeps counting over time (+0:42) without any sound.
// It stops itself once the step is no longer on the page.
function sesTimer(el, mins){
  const full=mins*60; let left=full, iv=null;
  const clock=$(".tclock",el), btn=$("#stgo",el);
  const show=()=>{ const s=Math.abs(left);
    clock.textContent=(left<0?"+":"")+Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
    el.classList.toggle("over", left<=0); btn.textContent=iv?"Pause":left===full?"Start timer":"Resume"; };
  const tick=()=>{ if(!el.isConnected){ clearInterval(iv); return; } left--; show(); };
  btn.onclick=()=>{ if(iv){ clearInterval(iv); iv=null; } else iv=setInterval(tick,1000); show(); };
  $("#stre",el).onclick=()=>{ clearInterval(iv); iv=null; left=full; show(); };
  show();
}

/* ---------------- scenes (lesson 4) ---------------- */
const SC_ITEMS=[["고양이","🐱"],["강아지","🐶"],["책","📕"],["가방","👜"],["사과","🍎"],["휴대폰","📱"],["공","⚽"]];
const SC_POS=[{ref:"책상",pos:"위",x:115,y:106},{ref:"책상",pos:"아래",x:115,y:188},{ref:"책상",pos:"옆",x:18,y:188},{ref:"상자",pos:"안",x:258,y:184},{ref:"상자",pos:"위",x:258,y:134},{ref:"상자",pos:"옆",x:318,y:188}];
function makeScene(){
  const [item,emo]=pick(SC_ITEMS), p=pick(SC_POS);
  const sent = q => `${iGa(item)} ${q.ref} ${q.pos}에 있어요.`;
  const others = shuffle(SC_POS.filter(q=>q!==p)).slice(0,3).map(sent);
  const svg = `<svg class="scene" viewBox="0 0 340 215" role="img" aria-label="${esc(item)} near a desk and a box">
    <line class="floor" x1="0" y1="192" x2="340" y2="192"/>
    <rect class="furn" x="40" y="110" width="150" height="10" rx="2"/><rect class="furn" x="48" y="120" width="8" height="72"/><rect class="furn" x="174" y="120" width="8" height="72"/>
    <rect class="box" x="222" y="138" width="72" height="54" rx="3"/>
    <text x="${p.x}" y="${p.y}" font-size="30" text-anchor="middle">${emo}</text>
    <text class="lbl" x="115" y="209" text-anchor="middle">책상</text><text class="lbl" x="258" y="209" text-anchor="middle">상자</text>
  </svg>`;
  return {k:"scene", svg, q:`${iGa(item)} 어디에 있어요?`, sub:"Look at the picture and pick the answer.", c:[sent(p),...others], why:`${p.ref} ${p.pos}에: the reference object comes first, then the position word, then 에.`};
}

/* ---------------- quiz engine ---------------- */
function quiz(el, items, done){
  let i=0, right=0;
  el.className="quiz";
  const show=()=>{
    if(i>=items.length){ keyHandler=null; done(right, items.length); return; }
    const it=items[i];
    el.innerHTML = `<div class="qhead"><span>Question ${i+1} of ${items.length}${newB(it)}</span><span>${right} correct</span></div>
      <div class="qbar"><i style="width:${(i/items.length*100).toFixed(1)}%"></i></div>
      <div class="qbody"></div><div class="qfoot" hidden></div>`;
    const body=$(".qbody",el), foot=$(".qfoot",el);
    const finish=(ok, answer)=>{
      if(ok) right++;
      noteResult(it, ok);
      foot.hidden=false; foot.className="qfoot "+(ok?"ok":"no");
      // "wrong": the answer is the mistaken sentence, so say the corrected one (it.fix) instead.
      // Listening items: say the Korean again, and show what was said with its meaning.
      const spoken = it.k==="wrong" ? (it.fix||"") : it.ear ? it.ko : answer;
      const kor = /[가-힣]/.test(spoken);
      const fixed = it.k==="wrong" && it.fix ? `<p>Corrected: <span class="ko">${hl(it.fix)}</span></p>` : "";
      const heard = it.ear ? `<p>You heard: <span class="ko">${esc(it.ko)}</span> · ${esc(it.en)}</p>` : "";
      foot.innerHTML = `<div><strong>${ok?"Correct":"Not quite"}</strong>${!ok?` · ${it.k==="wrong"?"the wrong one":"answer"}: <span class="${it.k==="hear"?"":"ko"}">${esc(answer)}</span>`:""}${kor?" "+sayBtn(spoken):""}${fixed}${heard}${it.why?`<p>${hl(it.why)}</p>`:""}</div>
        <button class="btn primary" id="qnext">${i+1<items.length?"Next":"See score"}</button>`;
      const nb=$("#qnext",el); nb.onclick=()=>{ i++; show(); }; nb.focus({preventScroll:true});
      keyHandler=e=>{ if(e.key==="Enter"){ e.preventDefault(); nb.click(); } };
    };
    if(it.k==="build" || it.k==="conj" || it.k==="hearb") buildQ(body,it,finish); else mcQ(body,it,finish);
    earKeys(body,it);
  };
  show();
}
function mcQ(body,it,finish){
  const ans=it.c[0], opts=shuffle(it.c.slice());
  // "wrong" and "fix" are multiple choice with a different header: pick the wrong sentence, or the fixed version of the one shown.
  const sub = it.sub || (it.k==="wrong" ? "Exactly one has a mistake." : it.k==="fix" ? "Pick the corrected sentence." : it.k==="hear" ? "Listen, then pick what it means." : "");
  const head = it.ear ? earHTML() : it.k==="fix" ? `<div class="fixlab">Fix it</div><div class="qq ko fixq">${hl(it.q)}</div>` : `<div class="qq ko">${hl(it.q)}</div>`;
  body.innerHTML = `${it.svg||""}${head}${sub?`<div class="qsub">${esc(sub)}</div>`:""}
    <div class="choices">${opts.map((o,j)=>`<button class="choice" data-j="${j}"><span class="kbd">${j+1}</span><span class="${it.k==="hear"?"":"ko"}">${esc(o)}</span></button>`).join("")}</div>`;
  const btns=$$(".choice",body);
  btns.forEach(b=>b.onclick=()=>{
    const o=opts[+b.dataset.j];
    btns.forEach(x=>{ x.disabled=true; if(opts[+x.dataset.j]===ans) x.classList.add("right"); });
    if(o!==ans) b.classList.add("wrong");
    finish(o===ans, ans);
  });
  keyHandler=e=>{ const n=+e.key; if(n>=1 && n<=btns.length && !btns[0].disabled) btns[n-1].click(); };
}
// Shows where a built sentence went wrong. Against the closest accepted answer, the longest run of tiles
// already in the right order stays green, the rest flash red, and a dashed gap marks where something is missing.
function markTiles(zone, got, answers){
  let best=null;
  for(const a of answers){ if(!a) continue;
    const n=got.length, m=a.length, T=Array.from({length:n+1},()=>new Array(m+1).fill(0));
    for(let i=n-1;i>=0;i--) for(let j=m-1;j>=0;j--) T[i][j]=got[i]===a[j] ? T[i+1][j+1]+1 : Math.max(T[i+1][j],T[i][j+1]);
    if(!best || T[0][0]-m>best.T[0][0]-best.a.length) best={a,T};
  }
  if(!best) return;
  const {a,T}=best, els=$$(".tile",zone), gap=el=>{ const g=document.createElement("span"); g.className="tgap"; g.setAttribute("aria-label","something is missing here"); zone.insertBefore(g, el||null); };
  let i=0, j=0, open=false;
  while(i<got.length || j<a.length){
    if(i<got.length && j<a.length && got[i]===a[j]){ els[i].classList.add("tok"); i++; j++; open=false; }
    else if(j>=a.length || (i<got.length && T[i+1][j]>=T[i][j+1])){ els[i].classList.add("tbad"); i++; }
    else { if(!open) gap(els[i]); open=true; j++; }
  }
}
// The tiles that spell a conjugated form, in order (null if they can't).
function splitTiles(word, tiles){
  if(!word) return [];
  for(const t of new Set(tiles)) if(t && word.startsWith(t)){ const left=tiles.slice(); left.splice(left.indexOf(t),1); const r=splitTiles(word.slice(t.length), left); if(r) return [t,...r]; }
  return null;
}
function buildQ(body,it,finish){
  // "conj": the tiles are syllables or parts (it.tiles) that join with no spaces; ok may be a string or an array.
  const conj=it.k==="conj", oks=[].concat(it.ok), glue=conj?"":" ";
  const words=conj ? it.tiles.slice() : oks[0].split(" ").concat(it.x||[]);
  const tiles=shuffle(words.map((w,idx)=>({w,idx}))); let placed=[];
  const head = it.ear ? earHTML() : `<div class="qq${conj?" ko":""}">${esc(it.q)}</div>`;
  body.innerHTML = `${head}<div class="qsub">${conj?"Tap the pieces in order. Some pieces don't belong.":it.ear?"Listen, then tap the words in order. One word doesn't belong.":"Tap the words in order. One word doesn't belong."}</div>
    <div class="zone" id="zone" aria-label="Your sentence"></div><div class="bank" id="bank"></div>
    <div class="brow"><button class="btn primary" id="chk" disabled>Check</button><button class="btn" id="clr">Clear</button></div>`;
  // The bank is drawn once and never reflows: a picked word stays put and goes dark,
  // and a copy flies up into the sentence. Tap the dark word (or its copy) to take it back.
  const zone=$("#zone",body), bank=$("#bank",body);
  bank.innerHTML = tiles.map(t=>`<button class="tile ko" data-i="${t.idx}">${esc(t.w)}</button>`).join("");
  const bankBtn=i=>bank.querySelector(`[data-i="${i}"]`);
  const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fly=(from,to)=>{
    if(still || !from || !to || !to.animate) return;
    const a=from.getBoundingClientRect(), b=to.getBoundingClientRect();
    const g=to.cloneNode(true); g.classList.add("tile-ghost"); g.removeAttribute("data-i");
    Object.assign(g.style,{left:b.left+"px",top:b.top+"px",width:b.width+"px",height:b.height+"px"});
    document.body.appendChild(g); to.style.visibility="hidden";
    g.animate([{transform:`translate(${a.left-b.left}px,${a.top-b.top}px)`},{transform:"none"}],
      {duration:220,easing:"cubic-bezier(.2,.7,.3,1)"}).onfinish=()=>{ g.remove(); to.style.visibility=""; };
  };
  const remove=i=>{ placed=placed.filter(t=>t.idx!==i); draw(); };
  const draw=(flyFrom)=>{
    // Reserve room for every tile, so a sentence that wraps never pushes the bank down.
    zone.style.minHeight=(bank.offsetHeight+18)+"px";
    zone.innerHTML = placed.map(t=>`<button class="tile ko" data-i="${t.idx}">${esc(t.w)}</button>`).join("") || `<span class="muted" style="font-size:14px">Your ${conj?"answer":"sentence"} goes here</span>`;
    $$(".tile",zone).forEach(b=>b.onclick=()=>remove(+b.dataset.i));
    tiles.forEach(t=>{ const b=bankBtn(t.idx), u=placed.includes(t); b.classList.toggle("used",u); b.setAttribute("aria-pressed",u); });
    $("#chk",body).disabled = !placed.length;
    if(flyFrom!=null) fly(bankBtn(flyFrom), zone.querySelector(`[data-i="${flyFrom}"]`));
  };
  $$(".tile",bank).forEach(b=>b.onclick=()=>{
    const i=+b.dataset.i;
    if(placed.some(t=>t.idx===i)) return remove(i);
    placed.push(tiles.find(t=>t.idx===i)); draw(i);
  });
  $("#clr",body).onclick=()=>{ placed=[]; draw(); };
  $("#chk",body).onclick=()=>{
    const s=placed.map(t=>t.w).join(glue); const ok=oks.includes(s);
    if(!ok) markTiles(zone, placed.map(t=>t.w), oks.map(o=>conj?splitTiles(o,it.tiles):o.split(" ")));
    $$(".tile",body).forEach(b=>b.disabled=true); $("#chk",body).disabled=true; $("#clr",body).disabled=true;
    finish(ok, oks[0]);
  };
  keyHandler=e=>{ if(e.key==="Enter" && !$("#chk",body).disabled){ e.preventDefault(); $("#chk",body).click(); } };
  draw();
}
// Listening (roadmap 3.7): the Korean is played and never shown until the answer. "hear" picks the
// meaning from four; "hearb" rebuilds the sentence from word tiles plus one stray word.
const earHTML = () => `<div class="ear"><button class="btn primary" id="earp">${PLAY} Play again</button><span class="muted">or press R</span></div>`;
// Plays the sentence as the question opens (inside the Next tap, so phones allow it) and binds R and the button.
function earKeys(body,it){
  if(!it.ear) return;
  $("#earp",body).onclick=()=>say(it.ko); say(it.ko);
  const h=keyHandler;
  keyHandler=e=>{ if((e.key==="r"||e.key==="R") && !e.ctrlKey && !e.metaKey && !e.altKey){ e.preventDefault(); say(it.ko); return; } if(h) h(e); };
}
// Two per Practice run, made from the lesson's Say-it sentences (polite form), only on devices with a
// Korean voice. They aren't tracked as misses, since they change every run.
function listenItems(L){
  if(!("speechSynthesis" in window) || !koVoices.length) return [];
  const S=(L.say||[]).map(s=>({ko:strip(s.ko||"").trim(), en:s.en})).filter(s=>s.ko && s.en);
  if(S.length<4) return [];
  const [a,b]=shuffle(S.slice());
  const others=x=>shuffle(S.filter((s,i)=>s.ko!==x.ko && s.en!==x.en && S.findIndex(t=>t.en===s.en)===i));
  const bare=w=>w.replace(/[.,?!…]/g,"");
  const words=b.ko.split(/\s+/), stray=others(b).flatMap(s=>s.ko.split(/\s+/).map(bare)).filter(w=>w && !words.some(x=>bare(x)===w));
  return [
    {k:"hear", ear:true, ko:a.ko, en:a.en, q:"", c:[a.en, ...others(a).slice(0,3).map(s=>s.en)]},
    {k:"hearb", ear:true, ko:b.ko, en:b.en, q:"", ok:[words.join(" ")], x:stray.length?[pick(stray)]:[]},
  ];
}
function practiceItems(L){
  const items=L.ex.slice();
  if(L.pool) items.push(...shuffle(L.pool.slice()).slice(0, L.poolN||3));
  items.push(...listenItems(L));
  for(let s=0;s<(L.scenes||0);s++) items.push(makeScene());
  if(L.passage) items.push(...clozeItems(L, L.clozeN||6));
  return shuffle(items);
}
// Topic cloze: a sentence from the passage or a conversation with one target word blanked, and four
// target words from the same topic to pick from. The English stays on screen, so only one choice fits.
function clozeItems(L,n){
  const U=tgtUses(L);
  return shuffle([...U.keys()].filter(k=>U.get(k).length)).slice(0,n).map(k=>clozeOne(L,U,k));
}
// One cloze for target word k, from a random sentence it's used in. qk is the key its misses go under.
function clozeOne(L,U,k){
  const u=pick(U.get(k)); let hit=false;
  const q=String(u.ko).replace(TGT_RE,(m,f,w)=>{ const v=vocabOf(L,w||strip(f)); if(!hit && v && v[0]===k){ hit=true; return "___"; } return f; });
  // Distractors: forms of the topic's other words, as they appear in the text.
  const forms=[...U.entries()].filter(([kk])=>kk!==k).flatMap(([,us])=>us.map(x=>x.form)).filter(f=>f!==u.form);
  const v=vocabOf(L,k);
  return {k:"mc", q, sub:u.en, c:uniq4(u.form, [...new Set(forms)]), why:`${v[0]}: ${v[1]}. From ${u.where}.`, qk:clozeKey(L,k)};
}
function renderPractice(L,pane){
  pane.innerHTML = `<div id="qz"></div>`;
  quiz($("#qz",pane), practiceItems(L), (right,total)=>{
    const rec=lessonRec(L.id), pct=right/total, prev=rec.best;
    rec.tries++; rec.best=Math.max(rec.best,pct); rec.at=Date.now(); save(); logEvent("lesson", L.id, right, total); refreshPips(L);
    const nextL=nextLesson(L);
    $("#qz",pane).innerHTML = `<div class="score"><div class="eyebrow">Score</div><div class="big">${right} / ${total}</div>
      <p class="muted" style="margin:0">${pct>=0.8?(rec.slides?"Lesson complete.":"Passed. Go through the slides to finish the lesson."):"80% completes the lesson. Look over the slides and try again."}${prev&&pct>prev?" New best.":""}</p>
      <div class="brow"><button class="btn" id="again">Practise again</button>${L.say&&L.say.length?`<button class="btn${pct>=0.8?" primary":""}" id="tosay">Say it in Korean →</button>`:""}${nextL&&pct>=0.8?`<a class="btn${L.say&&L.say.length?"":" primary"}" href="#lesson-${nextL.id}">Next lesson →</a>`:""}</div></div>`;
    $("#again",pane).onclick=()=>renderPractice(L,pane);
    const ts=$("#tosay",pane); if(ts) ts.onclick=()=>goTab(L,"say");
  });
}

/* ---------------- say it in Korean ---------------- */
// English prompt -> say it out loud -> reveal -> rate yourself. Nothing is typed or graded.
// Each item: {en, ko (해요 polite), ban (반말), alt:[other polite answers], banAlt:[other 반말 answers], hint}.
// Ratings stay on this device and are never sent to the Sheet: 0 got it, 1 close, 2 missed it.
const SAY_KEY="uri-hangugeo.say.v1", SAYLV_KEY="uri-hangugeo.sayLevel";
const RATES=[["Got it","got"],["Close","close"],["Missed it","miss"]];
let sayRec={}; try{ const o=JSON.parse(localStorage.getItem(SAY_KEY)||"{}"); if(o && typeof o==="object") sayRec=o; }catch(e){}
let sayLevel="yo"; try{ if(localStorage.getItem(SAYLV_KEY)==="ban") sayLevel="ban"; }catch(e){}
const LV={yo:"해요", ban:"반말"}, LVLONG={yo:"polite 해요", ban:"casual 반말"};
const sayKey = c => c.key || c.L.id+"|"+c.it.en;
function rateSay(c,r){ const k=sayKey(c), x=sayRec[k]||{}; sayRec[k]={r, n:(+x.n||0)+1, at:Date.now()}; try{ localStorage.setItem(SAY_KEY, JSON.stringify(sayRec)); }catch(e){} }
function setSayLevel(v){ sayLevel=v; try{ localStorage.setItem(SAYLV_KEY,v); }catch(e){} }
const sayCards = L => (L.say||[]).map(it=>({L,it}));
const toRedo = cards => cards.filter(c=>{ const x=sayRec[sayKey(c)]; return x && x.r>0; });
// Runs a set of cards in el. opts.from shows which lesson a card came from (the Gym); opts.done(counts, cards) draws the summary.
function sayRun(el, cards, opts){
  let i=0, shown=false; const counts=[0,0,0], rated=[];
  el.className="quiz saycard";
  const draw=()=>{
    if(i>=cards.length){ keyHandler=null; opts.done(counts, rated); return; }
    // A saved sentence from an example or a dialogue line has one form only (no 반말 field): no level switch.
    const c=cards[i], it=c.it, two=!!it.ban, ban=two&&sayLevel==="ban", main=ban?it.ban:it.ko, other=ban?it.ko:it.ban;
    const alts=(ban?it.banAlt:it.alt)||[];
    const from=c.key?`<a href="#mine">My sentences</a>`:`<a href="#lesson-${c.L.id}">${esc(c.L.title)}</a>`;
    el.innerHTML = `<div class="qhead"><span>Say it in Korean${opts.from?` · ${from}`:""}${newB(it)}</span><span>${i+1} / ${cards.length}</span></div>
      <div class="qbar"><i style="width:${(i/cards.length*100).toFixed(1)}%"></i></div>
      ${two?`<div class="modes lvsw" role="group" aria-label="Speech level">${["yo","ban"].map(v=>`<button data-lv="${v}" aria-pressed="${sayLevel===v}">${LVLONG[v]}</button>`).join("")}</div>`:""}
      <div class="sayen">${esc(it.en)}</div>
      ${it.hint?`<div class="sayhint">Hint: ${hl(it.hint)}</div>`:""}
      ${!shown?`<div class="brow"><button class="btn primary" id="reveal">Show answer</button><span class="muted sayk">Say it out loud first · Space</span></div>`
      :`<div class="sayans">${two?`<span class="lvtag">${LV[sayLevel]}</span>`:""}<span class="ko">${hl(main)}</span>${sayBtn(main)}${mineBtn(it.ko,it.en,it.ban,c.src||c.L.id)}</div>
        ${alts.length?`<div class="sayalt">Also fine: ${alts.map(a=>`<span class="ko">${esc(a)}</span>`).join(" · ")}</div>`:""}
        ${two?`<div class="sayother"><span class="lvtag">${LV[ban?"yo":"ban"]}</span><span class="ko">${hl(other)}</span>${sayBtn(other)}</div>`:""}
        ${it.note?`<div class="note saynote">${hl(it.note)}</div>`:""}
        ${canRec()?`<div class="shwrap saysh">${shadowHTML({})}<span class="muted sayk">R record · M my take · C compare</span></div>`:""}
        <div class="rate" role="group" aria-label="How did you do?">${RATES.map(([t,cl],r)=>`<button class="btn ${cl}" data-r="${r}"><span class="kbd">${r+1}</span>${t}</button>`).join("")}</div>`}`;
    $$(".lvsw button",el).forEach(b=>b.onclick=()=>{ setSayLevel(b.dataset.lv); draw(); });
    if(!shown){
      const rb=$("#reveal",el); rb.onclick=()=>{ shown=true; draw(); };
      keyHandler=e=>{ if(e.key===" "||e.key==="Enter"){ e.preventDefault(); rb.click(); } };
    } else {
      const btns=$$(".rate button",el);
      btns.forEach(b=>b.onclick=()=>{ stopPlay(); const r=+b.dataset.r; rateSay(c,r); counts[r]++; rated.push([c,r]); i++; shown=false; draw(); });
      const sh=$(".shwrap",el), act=sh?wireShadow(sh, main, 0):()=>{};
      keyHandler=e=>{ const n=+e.key, k=e.key.toLowerCase(); if(n>=1 && n<=3){ e.preventDefault(); btns[n-1].click(); }
        else if(k==="r") act("rec"); else if(k==="m") act("mine"); else if(k==="c") act("cmp"); };
    }
  };
  draw();
}
function sayScore(counts, rated, again, extra){
  const redo=rated.filter(([,r])=>r>0).map(([c])=>c);
  return {html:`<div class="score"><div class="eyebrow">Set done</div>
    <div class="tally">${RATES.map(([t,cl],r)=>`<span class="${cl}"><b>${counts[r]}</b> ${t.toLowerCase()}</span>`).join("")}</div>
    <p class="muted" style="margin:0">${redo.length?"The ones you marked close or missed come back first in the Say-it Gym.":"Clean run. Try the other speech level next time."}</p>
    <div class="brow">${redo.length?`<button class="btn primary" id="redo">Redo those ${redo.length}</button>`:""}<button class="btn${redo.length?"":" primary"}" id="again">${again}</button>${extra||""}</div></div>`, redo};
}
function renderSayTab(L,pane){
  pane.innerHTML = `<p class="muted" style="margin-top:0">Read the English, say it out loud in Korean, then check. Together: one reads the English, the other answers. Your ratings stay on this device.</p><div id="sq"></div>`;
  const run=cards=>sayRun($("#sq",pane), cards, {done:(counts,rated)=>{
    touch(L);
    const s=sayScore(counts, rated, "Whole set again", (L.dlg?`<button class="btn" id="todlg">Dialogue →</button>`:"")+`<a class="btn" href="#say">Say-it Gym</a>`);
    $("#sq",pane).className=""; $("#sq",pane).innerHTML=s.html;
    const rd=$("#redo",pane); if(rd) rd.onclick=()=>run(s.redo);
    $("#again",pane).onclick=()=>run(sayCards(L));
    const td=$("#todlg",pane); if(td) td.onclick=()=>goTab(L,"dlg");
  }});
  run(sayCards(L));
}
// The Gym mixes sentences from lessons you've opened (all lessons if that's under 8 sentences).
// Missed first, then close, then never tried, then the got-its you haven't seen longest.
const SAY_N=10;
// Saved sentences (My sentences) always join, whichever lesson they came from; one you haven't tried
// yet comes ahead of an untried lesson sentence, since you picked it. A saved Say-it sentence is
// already in its lesson's set, so it isn't added twice.
const sayPri = c => { const x=sayRec[sayKey(c)]; if(!x) return c.key?2.5:2; if(x.r===2) return 4; if(x.r===1) return 3; return Math.min(1.9,(Date.now()-(+x.at||0))/(7*864e5)); };
const byPri = (cards,n) => shuffle(shuffle(cards.slice()).sort((a,b)=>sayPri(b)-sayPri(a)).slice(0,n));
function sayGymCards(){
  const withSay=LESSONS.filter(l=>l.say&&l.say.length), open=withSay.filter(l=>status(l.id)!=="new");
  const src=open.reduce((n,l)=>n+l.say.length,0)>=8 ? open : withSay;
  const lessonCards=[].concat(...src.map(sayCards)), have=new Set(lessonCards.map(c=>strip(c.it.ko)));
  const mine=mineCards().filter(c=>!have.has(c.it.ko));
  const all=lessonCards.concat(mine);
  return {cards:byPri(all,SAY_N), all, open:src===open, nMine:mine.length};
}
function renderSayGym(){
  const g=sayGymCards(), redoN=toRedo(g.all).length;
  app.innerHTML = `<div class="lhead"><div class="eyebrow">Speaking practice</div>${wg("말해 보세요")}<h1>Say it in Korean</h1>
    <p class="lede" style="margin:0">${g.all.length?`${Math.min(SAY_N,g.all.length)} sentences from ${g.open?"the lessons you've opened":"every lesson"}${g.nMine?" and your saved sentences":""}, different each time. Ones you marked missed or close come back first${redoN?` (${redoN} waiting)`:""}. ${progress.connected?"Ratings are saved on your own devices only":"Ratings stay on this device"}.`:"No lessons have Say-it sentences yet."}</p>
    <p class="muted" style="margin:8px 0 0"><a href="#mine">My sentences (${mineList().length})</a> · tap ☆ on any example, dialogue line or answer to save it.</p></div><div id="sq"></div>`;
  if(!g.all.length) return;
  sayRun($("#sq"), g.cards, {from:true, done:(counts,rated)=>{
    const s=sayScore(counts, rated, "New set", `<a class="btn" href="#home">Lessons</a>`);
    $("#sq").className=""; $("#sq").innerHTML=s.html;
    const rd=$("#redo"); if(rd) rd.onclick=()=>sayRun($("#sq"), s.redo, {from:true, done:()=>renderSayGym()});
    $("#again").onclick=renderSayGym;
  }});
}

/* ---------------- my sentences (roadmap 3.5) ---------------- */
// ☆ on any example, dialogue line or Say-it answer saves that sentence to the person studying.
// Saves and removals go to the Sheet as "mine" events (item "save" or "drop", plus key, ko, ban, en,
// src), which the script keeps on its Saved tab, so a list follows its person to any device. Each
// person sees only their own. This device also keeps its own copy, so the list is right before the
// Sheet answers, and it works with no Sheet at all. The latest save or drop of a sentence wins.
// key = a hash of the Korean, so one sentence saved from two places is one entry.
const MINE_KEY="uri-hangugeo.mine.v1", REVIEW_MINE=3, MINE_L={id:"mine", title:"My sentences"};
let mineLocal={}; try{ const o=JSON.parse(localStorage.getItem(MINE_KEY)||"{}"); if(o && typeof o==="object") mineLocal=o; }catch(e){}
let mineVer=0, mineMemo=null;
const mineKey = ko => fnv("mine|"+ko);
// Saves made before a name was set belong to whoever sets it (the Sheet gets them under that name too).
const isMe = who => !normName(who) || nameKey(who)===nameKey(myName);
function mineList(){
  const m=mineMemo; if(m && m.rows===sheetSaved && m.ver===mineVer && m.name===myName) return m.list;
  const by=new Map(), put=x=>{ const p=by.get(x.key); if(!p || x.at>=p.at) by.set(x.key,x); };
  if(myName) for(const r of sheetSaved||[]) if(nameKey(r.who)===nameKey(myName) && r.key)
    put({key:r.key, ko:r.ko, ban:r.ban||"", en:r.en||"", src:r.src||"", at:+new Date(r.when)||0, on:r.act==="save"});
  for(const [key,x] of Object.entries(mineLocal)) if(x && isMe(x.who)) put(Object.assign({}, x, {key}));
  const list=[...by.values()].filter(x=>x.on && x.ko).sort((a,b)=>b.at-a.at);
  mineMemo={rows:sheetSaved, ver:mineVer, name:myName, list, keys:new Set(list.map(x=>x.key))};
  return list;
}
const mineOn = key => (mineList(), mineMemo.keys.has(key));
const mineCards = () => mineList().map(x=>({L:LMAP[x.src]||MINE_L, src:x.src, key:"mine|"+x.key, it:{ko:x.ko, ban:x.ban, en:x.en}}));
function mineBtn(ko,en,ban,src){
  const k=strip(ko), on=mineOn(mineKey(k));
  return `<button class="svmk" data-mk="${esc(k)}" data-en="${esc(en||"")}"${ban?` data-ban="${esc(strip(ban))}"`:""} data-src="${esc(src||"")}" aria-pressed="${on}" aria-label="${on?"Remove from":"Save to"} My sentences" title="${on?"Saved. Tap to remove":"Save to My sentences"}">${on?"★":"☆"}</button>`;
}
function setMine(d,on){
  const key=mineKey(d.ko), at=Date.now();
  mineLocal[key]={who:myName, ko:d.ko, ban:d.ban||"", en:d.en||"", src:d.src||"", at, on};
  try{ localStorage.setItem(MINE_KEY, JSON.stringify(mineLocal)); }catch(e){}
  mineVer++;
  logEvent("mine", on?"save":"drop", 0, 0, null, at, on ? {key, ko:d.ko, ban:d.ban||"", en:d.en||"", src:d.src||""} : {key});
}
function toggleMine(b){
  const d={ko:b.dataset.mk, en:b.dataset.en||"", ban:b.dataset.ban||"", src:b.dataset.src||""}, key=mineKey(d.ko), on=!mineOn(key);
  setMine(d,on);
  $$("[data-mk]").forEach(x=>{ if(x.dataset.mk!==d.ko) return; x.setAttribute("aria-pressed",on); x.textContent=on?"★":"☆";
    x.setAttribute("aria-label",(on?"Remove from":"Save to")+" My sentences"); x.title=on?"Saved. Tap to remove":"Save to My sentences"; });
  if(view==="mine" && !$("#sq.saycard")) renderMine(true);
  else if(view!=="mine") toast(on ? (myName?"Saved to My sentences":"Saved on this device. Set your name to keep it on every device.") : "Removed from My sentences");
}
async function renderMine(quiet){
  if(!quiet && SHEET_URL && myName && sheetRows===null){
    app.innerHTML=`<div class="lhead">${wg("내 문장")}<h1>My sentences</h1><p class="lede" style="margin:0">Loading your list…</p></div>`;
    await fetchSheet(); if(view!=="mine") return;
  }
  const list=mineList(), y=window.scrollY;
  app.innerHTML=`<div class="lhead"><div class="eyebrow">Saved by ${myName?esc(myName):"you"}</div>${wg("내 문장")}<h1>My sentences</h1>
    <p class="lede" style="margin:0">Tap ☆ on any example, dialogue line or Say-it answer to save it here. They join the <a href="#say">Say-it Gym</a> and come up at the end of <a href="#review">Mixed review</a>. ${!SHEET_URL?"Saved on this device.":myName?"Your list follows you to any device; only you see it.":`<a href="#who">Set your name</a> to keep your list on every device.`}</p></div>
    ${list.length?`<div class="brow"><button class="btn primary" id="minego">Practise these (${Math.min(SAY_N,list.length)})</button></div><div id="sq"></div>
    <div class="exs minels">${list.map(x=>`<div class="ex">${sayBtn(x.ko)}<div><div class="k1 ko">${esc(x.ko)}</div>${x.ban?`<div class="mineban"><span class="lvtag">${LV.ban}</span><span class="ko">${esc(x.ban)}</span></div>`:""}<div class="e1">${esc(x.en)}${LMAP[x.src]?` · <a href="#lesson-${x.src}">${esc(LMAP[x.src].title)}</a>`:""}</div></div>${mineBtn(x.ko,x.en,x.ban,x.src)}</div>`).join("")}</div>`
    :`<p class="muted">Nothing saved yet.</p>`}`;
  if(quiet) window.scrollTo(0,y);
  const go=$("#minego"); if(go) go.onclick=()=>{
    $(".minels").hidden=true; go.parentElement.hidden=true;
    sayRun($("#sq"), byPri(mineCards(),SAY_N), {from:true, done:(counts,rated)=>{
      const s=sayScore(counts, rated, "New set", `<button class="btn" id="minels">Back to the list</button>`);
      $("#sq").className=""; $("#sq").innerHTML=s.html;
      const rd=$("#redo"); if(rd) rd.onclick=()=>sayRun($("#sq"), s.redo, {from:true, done:()=>renderMine(true)});
      $("#again").onclick=()=>{ go.click(); }; $("#minels").onclick=()=>renderMine(true);
    }});
  };
}

/* ---------------- dialogue ---------------- */
// One or more short scenes per lesson: dlg is one scene, or an array of scenes that each have a title. A scene is {scene, cast:[[name, "yo"|"ban", english?],...], lines:[[name, korean, english, level?],...], clean?:[same shape], q:[mc items], note?}.
// A line's level defaults to its speaker's; the 4th field marks a switch (지은 talks 반말 to 민수, then polite to the server).
// Three modes: Read (the script, Play all), Role-play (your lines show English until you've said them) and
// Listen first (Korean hidden, then the questions). Nothing here is scored or sent to the Sheet.
const DLGM_KEY="uri-hangugeo.dlgMode", DLGEN_KEY="uri-hangugeo.dlgEn", DLGAUTO_KEY="uri-hangugeo.dlgAuto";
const DLG_MODES=[["read","Read"],["role","Role-play"],["shadow","Shadow"],["listen","Listen first"]];
const lsGet=(k,d)=>{ try{ const v=localStorage.getItem(k); return v===null?d:v; }catch(e){ return d; } };
const lsSet=(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} };
let dlgMode=lsGet(DLGM_KEY,"read"), dlgAuto=lsGet(DLGAUTO_KEY,"1")==="1";
if(!DLG_MODES.some(([k])=>k===dlgMode)) dlgMode="read";
// English under the Korean (dialogues and passages): Show, Blur (tap a line to peek) or Hide. It used to be
// a Show/Hide toggle (DLGEN_KEY), so an old Hide carries over.
const DLGENM_KEY="uri-hangugeo.dlgEnMode", EN_MODES=[["show","Show"],["blur","Blur"],["hide","Hide"]];
let dlgEnM=lsGet(DLGENM_KEY, lsGet(DLGEN_KEY,"1")==="1"?"show":"hide");
if(!EN_MODES.some(([k])=>k===dlgEnM)) dlgEnM="show";
const enSwHTML = () => `<div class="modes ensw" role="group" aria-label="English"><span class="muted">English</span>${EN_MODES.map(([k,t])=>`<button data-enm="${k}" aria-pressed="${dlgEnM===k}">${t}</button>`).join("")}</div>`;
function wireEnSw(box, redraw){ $$("[data-enm]",box).forEach(b=>b.onclick=()=>{ stopPlay(); dlgEnM=b.dataset.enm; lsSet(DLGENM_KEY,dlgEnM); redraw(); }); }
const enOpts = () => ({en:dlgEnM!=="hide", blur:dlgEnM==="blur"});
const DLGS_KEY="uri-hangugeo.dlgStyle", DLG_STYLES=[["spoken","As spoken"],["clean","Clean"]];
let dlgStyle=lsGet(DLGS_KEY,"spoken");
if(!DLG_STYLES.some(([k])=>k===dlgStyle)) dlgStyle="spoken";
const dlgRole={};   // lesson id + scene number -> the speakers you're playing in Role-play
const dlgScene={};  // lesson id -> which scene is open
const dlgList = L => [].concat(L.dlg||[]);
const spkI = (D,who) => D.cast.findIndex(c=>c[0]===who);
const lineLv = (D,l) => l[3] || D.cast[spkI(D,l[0])][1];
// o.ko: show the Korean; o.en: show the English; o.blur: blur that English (tap to peek); o.cls: extra classes ("cur", "mine").
function dlgLineHTML(D,l,j,o){
  const i=spkI(D,l[0]), lv=lineLv(D,l), sw=lv!==D.cast[i][1];
  return `<div class="dl spk${i}${o.cls?" "+o.cls:""}" data-j="${j}">
    <div class="dwho">${esc(l[0])}${sw?`<span class="lvtag" title="Switches to ${LVLONG[lv]} here">${LV[lv]}</span>`:""}</div>
    <div class="dtxt">${o.ko?`<div class="ko dko">${hl(l[1])}</div>`:`<div class="dhid" aria-label="Korean hidden">· · ·</div>`}${o.en?`<div class="e1${o.blur?" blur":""}"${o.blur?` role="button" tabindex="0"`:""}>${esc(l[2])}</div>`:""}</div>
    ${o.ko?`<span class="dlact">${sayBtn(l[1],i)}${mineBtn(l[1],l[2],"",curL&&curL.id)}</span>`:""}
  </div>`;
}
// A dialogue with a clean field has two scripts: As spoken (lines: fillers, fragments, dropped particles)
// and Clean (clean: the same scene in full textbook sentences). The switch swaps the script every mode uses,
// and a question's cwhy (if any) replaces its why, so the explanation quotes the script on screen.
// Keep the reader's place across a re-render of the conversation pane. If the bar is pinned (you've
// scrolled into the script), note the first line showing under it and how far down the script it
// is, redraw, then scroll the line at the same point of the new script back to the same height.
// Scripts can differ in length (Clean drops some lines), so the point is matched by fraction.
const hdrH=()=>{ const h=$("header"); return h?h.getBoundingClientRect().bottom:0; };
function keepPlace(pane, redraw){
  const bar=$(".dbar",pane);
  if(!bar || bar.getBoundingClientRect().top > hdrH()+2){ redraw(); return; }
  const below=bar.getBoundingClientRect().bottom, ls=$$(".dl",pane), cur=ls.find(x=>x.getBoundingClientRect().bottom>below+4);
  const frac=cur?ls.indexOf(cur)/Math.max(1,ls.length-1):null, off=cur?cur.getBoundingClientRect().top:0;
  redraw();
  const nl=$$(".dl",pane);
  if(frac!==null && nl.length>1) window.scrollBy(0, nl[Math.round(frac*(nl.length-1))].getBoundingClientRect().top-off);
  else if(frac!==null && nl.length) window.scrollBy(0, nl[0].getBoundingClientRect().top-off);
  else window.scrollBy(0, pane.getBoundingClientRect().top-hdrH());  // nothing to match: keep the bar at the top
}
{ const setHdr=()=>{ const h=$("header"); if(h) document.documentElement.style.setProperty("--hdr", h.offsetHeight+"px"); };
  setHdr(); addEventListener("resize",setHdr); if(window.ResizeObserver && $("header")) new ResizeObserver(setHdr).observe($("header")); }
function renderDlgTab(L,pane){
  const scenes=dlgList(L), at=Math.min(dlgScene[L.id]||0, scenes.length-1);
  const D0=scenes[at], two=Array.isArray(D0.clean)&&D0.clean.length>0, clean=two&&dlgStyle==="clean";
  const D = clean ? {...D0, lines:D0.clean, q:(D0.q||[]).map(x=>x.cwhy?{...x, why:x.cwhy}:x)} : D0;
  // The scene, mode and script buttons sit in one bar that stays pinned under the header while you
  // scroll, so you can flip As spoken / Clean (or A / B / C) mid-script and stay on the same line.
  pane.innerHTML = `<div class="dbar">${scenes.length>1?`<div class="modes dscenes" role="group" aria-label="Which scene">${scenes.map((s,i)=>`<button data-sc="${i}" aria-pressed="${i===at}">${isTopic(L)?"":`${i+1}. `}${esc(s.title||"Scene")}</button>`).join("")}</div>`:""}
    <div class="dmodes"><div class="modes" role="group" aria-label="How to use the dialogue">${DLG_MODES.map(([k,t])=>`<button data-dm="${k}" aria-pressed="${dlgMode===k}">${t}</button>`).join("")}</div>
    ${two?`<div class="modes dstyle" role="group" aria-label="Which version of the script">${DLG_STYLES.map(([k,t])=>`<button data-ds="${k}" aria-pressed="${(clean?"clean":"spoken")===k}">${t}</button>`).join("")}</div>`:""}</div></div>
    <p class="dscene">${hl(D.scene)}</p>
    <div class="dcast">${D.cast.map(([n,lv,en],i)=>`<span class="dchip spk${i}">${esc(n)}${en?` <span class="muted">${esc(en)}</span>`:""}<span class="lvtag">${LV[lv]}</span></span>`).join("")}</div>
    <div id="dbody"></div>`;
  const re=()=>keepPlace(pane, ()=>renderDlgTab(L,pane));
  $$("[data-sc]",pane).forEach(b=>b.onclick=()=>{ dlgScene[L.id]=+b.dataset.sc; re(); });
  $$("[data-dm]",pane).forEach(b=>b.onclick=()=>{ dlgMode=b.dataset.dm; lsSet(DLGM_KEY,dlgMode); re(); });
  $$("[data-ds]",pane).forEach(b=>b.onclick=()=>{ dlgStyle=b.dataset.ds; lsSet(DLGS_KEY,dlgStyle); re(); });
  stopPlay(); keyHandler=null;
  const body=$("#dbody",pane);
  if(dlgMode==="role") dlgRolePlay(L,D,body); else if(dlgMode==="listen") dlgListen(L,D,body);
  else if(dlgMode==="shadow") dlgShadow(L,D,body); else dlgRead(L,D,body);
}
const markCur = (box,j) => $$("[data-j]",box).forEach(x=>x.classList.toggle("cur", +x.dataset.j===j));
// Play all / Stop on one button. items: [korean, speaker, j], where j is the line's data-j in box.
function playBtn(btn, box, items, label){
  let stop=null;
  const reset=()=>{ stop=null; btn.textContent=label; markCur(box,-1); };
  btn.textContent=label;
  btn.onclick=()=>{ if(stop){ stop(); return; }
    btn.textContent="■ Stop";
    const s=playAll(items.map(([t,v])=>[t,v]), i=>markCur(box,items[i][2]), reset);
    if(btn.textContent!==label) stop=s; };
}
const dlgItems = D => D.lines.map((l,j)=>[l[1], spkI(D,l[0]), j]);
function dlgRead(L,D,body){
  const draw=()=>{
    body.innerHTML = `<div class="brow"><button class="btn primary" id="dplay"></button>${enSwHTML()}</div>
      <div class="dlg" id="dlg">${D.lines.map((l,j)=>dlgLineHTML(D,l,j,{ko:true,...enOpts()})).join("")}</div>
      ${D.note?[].concat(D.note).map(noteHTML).join(""):""}`;
    playBtn($("#dplay",body), $("#dlg",body), dlgItems(D), "▶ Play all");
    wireEnSw(body, ()=>keepPlace(body.parentElement, draw));
  };
  draw();
}
// Role-play: lines appear one at a time. Lines of the parts you picked show only the English until
// you've said them and pressed Show; the rest show (and play, if auto-play is on). Pick two parts when
// you're together, so each of you answers for one and the site plays the third (a shop clerk, say).
function dlgRolePlay(L,D,body){
  const names=D.cast.map(c=>c[0]);
  const rk=L.id+":"+(dlgScene[L.id]||0);
  const me=new Set((dlgRole[rk]||[names[1]]).filter(n=>names.includes(n)));
  if(!me.size) me.add(names[1]);
  const keep=()=>{ dlgRole[rk]=[...me]; };
  const one=()=>me.size===1 ? [...me][0] : null, nextOf=n=>names[(names.indexOf(n)+1)%names.length];
  let k=0, shown=false;
  const draw=()=>{
    const done=k>=D.lines.length, cur=D.lines[k], mine=!done && me.has(cur[0]);
    body.innerHTML = `<div class="dctl"><span class="muted">Your part</span><div class="modes" role="group" aria-label="Your part">${names.map((n,i)=>`<button class="spk${i}" data-me="${esc(n)}" aria-pressed="${me.has(n)}">${esc(n)}</button>`).join("")}</div>
      <button class="btn dauto" id="dauto" aria-pressed="${dlgAuto}">${dlgAuto?"Other lines play aloud":"Other lines silent"}</button></div>
      <p class="muted dtip">Tap the part you're playing. On your line, say it in Korean from the English, then press Show the line to check. Two of you? Tap both names and take one each${names.length>2?"; the site reads the other part":""}.</p>
      <div class="dlg" id="dlg">${D.lines.slice(0, done?k:k+1).map((l,j)=>{
        const hide = j===k && mine && !shown;
        return dlgLineHTML(D,l,j,{ko:!hide, en:hide||dlgEnM!=="hide", blur:!hide&&dlgEnM==="blur", cls:(j===k?"cur":"")+(me.has(l[0])?" mine":"")+(hide?" ask":"")});
      }).join("")}</div>
      <div class="brow">${done
        ? (one()?`<button class="btn primary" id="swap">Swap: be ${esc(nextOf(one()))}</button>`:"")+`<button class="btn${one()?"":" primary"}" id="again">Again</button>`
        : `<button class="btn primary" id="dnext">${mine&&!shown?"Show the line":k===D.lines.length-1?"Finish":"Next"}</button><span class="muted sayk">Space</span>`}</div>`;
    // Tapping a name adds or removes that part; at least one part stays picked.
    $$("[data-me]",body).forEach(b=>b.onclick=()=>{ const n=b.dataset.me;
      if(me.has(n)){ if(me.size>1) me.delete(n); } else me.add(n);
      keep(); k=0; shown=false; enter(); draw(); });
    $("#dauto",body).onclick=()=>{ dlgAuto=!dlgAuto; lsSet(DLGAUTO_KEY,dlgAuto?"1":"0"); if(!dlgAuto) stopPlay(); draw(); };
    if(done){
      keyHandler=null; touch(L);
      const sw=$("#swap",body); if(sw) sw.onclick=()=>{ const n=nextOf(one()); me.clear(); me.add(n); keep(); k=0; shown=false; enter(); draw(); };
      $("#again",body).onclick=()=>{ k=0; shown=false; enter(); draw(); };
      (sw||$("#again",body)).focus({preventScroll:true});
      return;
    }
    const nb=$("#dnext",body);
    nb.onclick=()=>{ if(mine && !shown){ shown=true; say(cur[1], spkI(D,cur[0])); } else { k++; shown=false; enter(); } draw(); };
    nb.focus();
    keyHandler=e=>{ if(e.key===" "||e.key==="Enter"){ e.preventDefault(); nb.click(); } };
  };
  // A new line comes up: play it if it isn't one of yours.
  const enter=()=>{ const l=D.lines[k]; if(l && !me.has(l[0]) && dlgAuto) say(l[1], spkI(D,l[0])); else stopPlay(); };
  enter(); draw();
}
// Listen first: hear it with the Korean hidden, answer the questions, then read the script.
function dlgListen(L,D,body){
  const hasQ=D.q&&D.q.length;
  body.innerHTML = `<p class="muted dtip" style="margin-top:0">Listen without reading. Play it as often as you like${hasQ?", then answer the questions":""}.</p>
    <div class="brow"><button class="btn primary" id="dplay"></button><button class="btn" id="dnext">${hasQ?"Questions →":"Show the script"}</button><button class="btn" id="dline">Line by line</button></div>
    <div class="dlg" id="dlg">${D.lines.map((l,j)=>dlgLineHTML(D,l,j,{ko:false,en:false})).join("")}</div>
    <div id="dq"></div>`;
  playBtn($("#dplay",body), $("#dlg",body), dlgItems(D), "▶ Play");
  $("#dline",body).onclick=()=>dlgCheck(L,D,body);
  const toScript=()=>{ dlgMode="read"; lsSet(DLGM_KEY,dlgMode); renderDlgTab(L,body.parentElement); };
  $("#dnext",body).onclick=()=>{
    if(!hasQ){ toScript(); return; }
    $("#dnext",body).disabled=true;
    const q=$("#dq",body);
    quiz(q, D.q.map(x=>Object.assign({k:"mc"},x)), (right,total)=>{
      touch(L);
      q.className=""; q.innerHTML=`<div class="score"><div class="eyebrow">Listening</div><div class="big">${right} / ${total}</div>
        <div class="brow"><button class="btn primary" id="dread">Read the script</button><button class="btn" id="dagain">Listen again</button></div></div>`;
      $("#dread",q).onclick=toScript;
      $("#dagain",q).onclick=()=>dlgListen(L,D,body);
    });
    q.scrollIntoView({block:"nearest"});
  };
}
// Line by line: each line plays with the Korean hidden. Say how much you got, and the line shows so you
// can check. At the end the lines you didn't fully get are listed, to play again, save, or shadow.
// Kept on screen only: not scored, not sent to the Sheet.
const CHK=[["Understood","got"],["Partly","close"],["Didn't get it","miss"]];
function dlgCheck(L,D,body){
  let k=0; const res=[];
  const play=()=>{ const l=D.lines[k]; if(l) say(l[1], spkI(D,l[0])); };
  const draw=()=>{
    const done=k>=D.lines.length;
    if(done){
      keyHandler=null; touch(L);
      const counts=[0,1,2].map(r=>res.filter(x=>x===r).length), miss=D.lines.map((l,j)=>[l,j]).filter(([,j])=>res[j]>0);
      body.innerHTML = `<div class="score"><div class="eyebrow">Line by line</div>
          <div class="tally">${CHK.map(([t,cl],r)=>`<span class="${cl}"><b>${counts[r]}</b> ${t.toLowerCase()}</span>`).join("")}</div>
          <p class="muted" style="margin:0">${miss.length?"The lines you didn't fully get are below. Play them, save them with ☆, or shadow them.":"You followed every line. Try it with the other script, or shadow it."}</p></div>
        ${miss.length?`<div class="dlg" id="dlg">${miss.map(([l,j])=>dlgLineHTML(D,l,j,{ko:true,en:true,cls:"chk"+res[j]})).join("")}</div>`:""}
        <div class="brow">${miss.length?`<button class="btn primary" id="dsh">Shadow those lines</button>`:""}<button class="btn${miss.length?"":" primary"}" id="dagain">Again</button><button class="btn" id="dread">Read the script</button></div>`;
      const sh=$("#dsh",body); if(sh) sh.onclick=()=>{ dlgShLine[L.id+":"+(dlgScene[L.id]||0)]=miss[0][1]; dlgMode="shadow"; lsSet(DLGM_KEY,dlgMode); renderDlgTab(L,body.parentElement); };
      $("#dagain",body).onclick=()=>dlgCheck(L,D,body);
      $("#dread",body).onclick=()=>{ dlgMode="read"; lsSet(DLGM_KEY,dlgMode); renderDlgTab(L,body.parentElement); };
      return;
    }
    body.innerHTML = `<p class="muted dtip" style="margin-top:0">Each line plays with the Korean hidden. Say how much you got, then check it against the line.</p>
      <div class="dlg" id="dlg">${D.lines.slice(0,k+1).map((l,j)=>dlgLineHTML(D,l,j,j<k?{ko:true,en:true,cls:"chk"+res[j]}:{ko:false,en:false,cls:"cur"})).join("")}</div>
      <div class="brow"><button class="btn" id="dagain">▶ Play again</button><span class="muted sayk">Space · line ${k+1} of ${D.lines.length}</span></div>
      <div class="rate" role="group" aria-label="How much did you understand?">${CHK.map(([t,cl],r)=>`<button class="btn ${cl}" data-c="${r}"><span class="kbd">${r+1}</span>${t}</button>`).join("")}</div>`;
    $("#dagain",body).onclick=play;
    const btns=$$("[data-c]",body);
    btns.forEach(b=>b.onclick=()=>{ res[k]=+b.dataset.c; k++; draw(); play(); });
    keyHandler=e=>{ if(e.key===" "){ e.preventDefault(); play(); return; } const n=+e.key; if(n>=1 && n<=3){ e.preventDefault(); btns[n-1].click(); } };
    const cur=$(".dl.cur",body); if(cur) cur.scrollIntoView({block:"nearest"});
  };
  draw(); play();
}
// Shadow: pick a line (tap it, or ← →), play it, on a loop if you like, and say it along with the voice
// until it comes easily. Then record yourself and compare your take with the voice.
const dlgShLine={};  // lesson id + scene number -> the line picked in Shadow
function dlgShadow(L,D,body){
  const rk=L.id+":"+(dlgScene[L.id]||0);
  let k=Math.min(dlgShLine[rk]||0, D.lines.length-1);
  const draw=()=>{
    dlgShLine[rk]=k; const l=D.lines[k];
    body.innerHTML = `<p class="muted dtip" style="margin-top:0">Pick a line. Play it and say it along with the voice until it comes easily${canRec()?", then record yourself and compare. Your takes stay on this page only and are gone when you leave":""}.</p>
      <div class="brow">${enSwHTML()}</div>
      <div class="dlg" id="dlg">${D.lines.map((x,j)=>dlgLineHTML(D,x,j,{ko:true,...enOpts(),cls:"pick"+(j===k?" cur":"")})
        +(j===k?`<div class="shwrap spk${spkI(D,x[0])}">${shadowHTML({loop:true,play:true})}<span class="muted sayk">Space play${canRec()?" · R record · M my take · C compare":""} · ← → line</span></div>`:"")).join("")}</div>`;
    const act=wireShadow($(".shwrap",body), l[1], spkI(D,l[0]));
    wireEnSw(body, draw);
    const pick=j=>{ if(j<0||j>=D.lines.length||j===k) return; stopPlay(); k=j; draw(); };
    $$(".dl.pick",body).forEach(x=>x.onclick=e=>{ if(e.target.closest("button,.tgt,.e1.blur")) return; pick(+x.dataset.j); });
    keyHandler=e=>{
      if(e.target.closest && e.target.closest("input,textarea")) return;
      const c=e.key.toLowerCase();
      if(e.key===" "){ e.preventDefault(); act("play"); }
      else if(e.key==="ArrowRight"||e.key==="ArrowDown"){ e.preventDefault(); pick(k+1); $(".dl.cur",body).scrollIntoView({block:"nearest"}); }
      else if(e.key==="ArrowLeft"||e.key==="ArrowUp"){ e.preventDefault(); pick(k-1); $(".dl.cur",body).scrollIntoView({block:"nearest"}); }
      else if(c==="r") act("rec"); else if(c==="m") act("mine"); else if(c==="c") act("cmp");
    };
  };
  draw();
}

/* ---------------- role cards (scenarios) ---------------- */
// Each situation has two cards, A and B: who you are, what you want, phrases to reach for, and an
// optional twist folded away so only that partner reads it. No script: you improvise, then swap.
const roleAt={};
function renderRoles(L,pane){
  const R=L.roles, at=Math.min(roleAt[L.id]||0, R.length-1), S=R[at];
  const card=(c,tag)=>`<div class="rcard">
    <div class="rtop"><span class="rtag">${tag}</span><b class="ko">${esc(c.who)}</b>${c.en?` <span class="muted">${esc(c.en)}</span>`:""}<span class="lvtag">${LV[c.lv]||""}</span></div>
    <p class="rgoal">${hl(c.goal)}</p>
    ${c.use&&c.use.length?`<div class="ruse"><div class="eyebrow">Reach for</div>${c.use.map(u=>`<span class="ko">${hl(u)}</span>`).join("")}</div>`:""}
    ${c.secret?`<details class="rsecret"><summary>Only ${tag} opens this</summary><p>${hl(c.secret)}</p></details>`:""}
  </div>`;
  pane.innerHTML = `${R.length>1?`<div class="modes dscenes" role="group" aria-label="Which situation">${R.map((s,i)=>`<button data-rc="${i}" aria-pressed="${i===at}">${i+1}. ${esc(s.title)}</button>`).join("")}</div>`:""}
    <p class="dscene">${hl(S.setup)}</p>
    <div class="rcards">${card(S.a,"Partner A")}${card(S.b,"Partner B")}</div>
    <p class="muted rhow">Decide who's A and who's B. Read only your own card, open your twist if there is one, and talk until you both reach your goal. No script: stumbling is part of it. Then swap cards and go again.</p>`;
  $$("[data-rc]",pane).forEach(b=>b.onclick=()=>{ roleAt[L.id]=+b.dataset.rc; renderRoles(L,pane); });
}

/* ---------------- review ---------------- */
// Twelve questions: up to 5 you got wrong and haven't got right since, then the rest from lessons
// you've started (all lessons until you've started two), lessons practised longer ago coming up more.
function reviewItems(){
  const open=shuffle(openOf(missLog(), myName)).slice(0,5).map(itemOf);
  const touched=LESSONS.filter(L=>{ const r=state.lessons[L.id]; return r && (r.tries||r.slides||r.cov); });
  const from=touched.length>=2 ? touched : LESSONS, now=Date.now(), items=open.slice(), cand=[];
  from.forEach(L=>{ const r=state.lessons[L.id], w=1+Math.min(30,(now-((r&&r.at)||0))/864e5);
    L.ex.concat(L.pool||[]).forEach(it=>{ if(!items.includes(it)) cand.push([it,w]); }); });
  while(items.length<11 && cand.length){
    let x=Math.random()*cand.reduce((s,c)=>s+c[1],0), i=0;
    while(i<cand.length-1 && x>cand[i][1]){ x-=cand[i][1]; i++; }
    items.push(cand[i][0]); cand.splice(i,1);
  }
  if(from.some(L=>L.scenes)) items.push(makeScene());
  return {items:shuffle(items), nOpen:open.length, mine:from!==LESSONS};
}
function renderReview(){
  const R=reviewItems();
  const how=(R.mine?"Questions from the lessons you've started, with ones you practised longest ago coming up more.":"Questions from across every lesson. Once you've started two lessons, it sticks to yours.")
    +(R.nOpen?` ${R.nOpen} ${R.nOpen===1?"is one":"are ones"} you got wrong before.`:"");
  app.innerHTML = `<div class="lhead"><div class="eyebrow">${R.mine?"Your lessons":"All lessons"}</div>${wg("복습")}<h1>Mixed review</h1>
    <p class="lede" style="margin:0">${how} Best score: ${Math.round((state.review.best||0)*100)}%.</p></div><div id="qz"></div>`;
  const items=R.items, mc=byPri(mineCards(),REVIEW_MINE);
  if(mc.length) $(".lede").insertAdjacentHTML("beforeend", ` Then ${mc.length===1?"one":mc.length} of your saved sentences to say.`);
  quiz($("#qz"), items, (right,total)=>{
    const pct=right/total; state.review.best=Math.max(state.review.best||0,pct); save(); logEvent("review", "mixed", right, total);
    const score=extra=>{
      $("#qz").className="";
      $("#qz").innerHTML = `<div class="score"><div class="eyebrow">Score</div><div class="big">${right} / ${total}</div>${extra||""}
        <div class="brow"><button class="btn primary" id="again">New set</button><a class="btn" href="#say">Say it in Korean</a><a class="btn" href="#home">Lessons</a></div></div>`;
      $("#again").onclick=renderReview;
    };
    if(!mc.length) return score();
    sayRun($("#qz"), mc, {from:true, done:counts=>score(`<div class="tally">${RATES.map(([t,cl],r)=>`<span class="${cl}"><b>${counts[r]}</b> ${t.toLowerCase()}</span>`).join("")}</div><p class="muted" style="margin:0">Your saved sentences. They don't count toward the score.</p>`)});
  });
}

/* ---------------- number gym ---------------- */
const GYM_MODES=[["sino","Sino 일 이 삼"],["native","Native 하나 둘"],["time","Time"],["count","Counters & age"],["money","Money"],["date","Dates"],["phone","Phone numbers"],["mix","Mixed"]];
let gymMode="sino";
const COUNT_ITEMS=[["고양이","🐱","마리"],["강아지","🐶","마리"],["사과","🍎","개"],["책","📕","권"],["커피","☕","잔"],["맥주","🍺","잔"],["표","🎫","장"],["차","🚗","대"],["학생","🧑‍🎓","명"]];
const COUNTERS=["개","명","마리","권","잔","장","대"];
function gymQ(mode){
  if(mode==="mix") mode=pick(["sino","native","time","count","money","date","phone"]);
  if(mode==="sino"){
    const r=Math.random(), n = r<.4 ? rand(11,99) : r<.8 ? rand(100,9999) : rand(10000,99999);
    const ans=sino(n);
    const c=[sino(n+1), sino(Math.max(1,n-1)), sino(n+10), n>=100?sino(n+100):sino(n+20), sino(n,true), n<100?native(n):sino(n*10)];
    const sw=String(n).replace(/(\d)(\d)$/,"$2$1");
    return {mode, big:n.toLocaleString("en-US"), alts:[n+1,n-1,n+10,n<10000?n*10:n+100,+sw].filter(x=>x>0&&x!==n).map(x=>x.toLocaleString("en-US")), sub:"Read it with Sino-Korean numbers", ans, c:uniq4(ans,c), why:n>=10000?"Group by 만: "+Math.floor(n/10000)+" 만, then the rest.":"Leave off 일 before 십, 백, 천 and 만."};
  }
  if(mode==="native"){
    const n=rand(1,99), ans=native(n), t=Math.floor(n/10), o=n%10;
    const c=[sino(n), n<99?native(n+1):native(n-2), n>1?native(n-1):native(n+2), t<9&&t>0?NT[t+1]+NO[o]:native(Math.min(99,n+10)), t>1?NT[t-1]+NO[o]:"" , t>0&&o>0?NO[t]+"열"+NO[o]:""];
    return {mode, big:String(n), alts:[n+1,n-1,n+10,n-10,+(String(n).split("").reverse().join(""))].filter(x=>x>0&&x<100&&x!==n).map(String), sub:"Count it in native Korean", ans, c:uniq4(ans,c), why:"Native numbers have a word for each ten: 열, 스물, 서른, 마흔, 쉰, 예순, 일흔, 여든, 아흔."};
  }
  if(mode==="time"){
    const h=rand(1,12), m=pick([0,0,5,10,15,20,25,30,35,40,45,50,55]);
    const mm = x => x ? " "+sino(x)+" 분" : "";
    const ans=nativeA(h)+" 시"+mm(m);
    const c=[sino(h)+" 시"+mm(m), native(h)+" 시"+mm(m), m?nativeA(h)+" 시 "+native(m)+" 분":nativeA(h)+" 시간", nativeA(h%12+1)+" 시"+mm(m), m?nativeA(h)+" 시"+mm((m+30)%60||15):sino(h)+" 시간"];
    const hm=(a,b)=>`${a}:${String(b).padStart(2,"0")}`;
    return {mode, big:hm(h,m), alts:[hm(h%12+1,m), hm(h>1?h-1:12,m), hm(h,(m+10)%60), hm(h,(m+50)%60), hm(h,m===30?0:30)], sub:"What time is it?", ans, c:uniq4(ans,c), why:"Hours are native (with 한, 두, 세, 네 shortened); minutes are Sino."+(m===30?" You can also say "+nativeA(h)+" 시 반.":"")};
  }
  if(mode==="count"){
    if(Math.random()<.3){
      const a=rand(1,99), ans=nativeA(a)+" 살";
      const c=[sino(a)+" 살", native(a)+" 살", nativeA(a===99?98:a+1)+" 살", sino(a)+" 세 살", nativeA(Math.max(1,a-1))+" 살"];
      return {mode, big:`${a} years old`, alts:[a+1,a-1,a+10,a>10?a-10:a+20].filter(x=>x>0&&x<100).map(x=>x+" years old"), sub:"Say the age", ans, c:uniq4(ans,c), why:"Age with 살 uses native numbers. 20 is 스무 살; 21 is 스물한 살."};
    }
    const [nm,emo,ctr]=pick(COUNT_ITEMS), k=rand(1,6), ans=`${nm} ${nativeA(k)} ${ctr}`;
    const wrongC=shuffle(COUNTERS.filter(x=>x!==ctr));
    const c=[`${nm} ${native(k)} ${ctr}`, `${nm} ${sino(k)} ${ctr}`, `${nm} ${nativeA(k)} ${wrongC[0]}`, `${nm} ${nativeA(k)} ${wrongC[1]}`, `${nm} ${nativeA(k===6?5:k+1)} ${ctr}`];
    return {mode, big:emo.repeat(k), alts:[k+1,k-1,k+2].filter(x=>x>0).map(x=>emo.repeat(x)), emo:true, sub:`How do you say this? (${nm})`, ans, c:uniq4(ans,c), why:`${nm} takes ${ctr}, with a native number before it.`};
  }
  if(mode==="date"){
    // 6월 and 10월 drop their last sound: 유월, 시월. Days are Sino with 일.
    const MON = x => x===6 ? "유월" : x===10 ? "시월" : sino(x)+"월";
    const mo=rand(1,12), d=rand(1,28), say=(a,b)=>MON(a)+" "+sino(b)+" 일", ans=say(mo,d);
    const fmt=(a,b)=>new Date(2026,a-1,b).toLocaleDateString("en-US",{month:"long",day:"numeric"});
    const c=[mo===6?"육월 "+sino(d)+" 일":mo===10?"십월 "+sino(d)+" 일":native(mo)+" 월 "+sino(d)+" 일", MON(mo)+" "+native(d)+" 일", say(mo%12+1,d), say(mo,d%28+1)];
    return {mode, big:fmt(mo,d), alts:[fmt(mo%12+1,d), fmt(mo>1?mo-1:12,d), fmt(mo,d%28+1), fmt(mo===6?10:mo===10?6:(mo+5)%12+1,d)], sub:"Say the date", ans, c:uniq4(ans,c), why:"Months and days are Sino numbers. June is 유월 and October is 시월 (not 육월, 십월)."};
  }
  if(mode==="phone"){
    // Read digit by digit with Sino numbers, 0 as 공, and each dash as 에.
    const DG=["공","일","이","삼","사","오","육","칠","팔","구"], rd=x=>[...x].map(ch=>DG[+ch]).join("");
    const four=()=>String(rand(0,9999)).padStart(4,"0"), a=four(), b=four();
    const say=(x,y)=>"공일공에 "+rd(x)+"에 "+rd(y), ans=say(a,b), show=(x,y)=>"010-"+x+"-"+y;
    const bump=(x,i)=>x.slice(0,i)+((+x[i]+rand(1,9))%10)+x.slice(i+1), swap=(x,i)=>x.slice(0,i)+x[i+1]+x[i]+x.slice(i+2);
    const near=[[bump(a,rand(0,3)),b],[a,bump(b,rand(0,3))],[swap(a,rand(0,2)),b],[a,swap(b,rand(0,2))],[b,a]].filter(([x,y])=>x+y!==a+b);
    return {mode, big:show(a,b), alts:near.map(([x,y])=>show(x,y)), sub:"Read the phone number", ans, c:uniq4(ans,near.map(([x,y])=>say(x,y))), why:"Phone numbers are read digit by digit in Sino numbers: 0 is 공, and each dash is read as 에."};
  }
  const n=rand(2,198)*500, ans=sino(n)+" 원";
  const th=Math.floor(n/1000), rest=n%1000;
  const c=[sino(n+1000)+" 원", sino(Math.max(500,n-500))+" 원", sino(n*10)+" 원", sino(th)+"천"+(rest?sino(rest):"")+" 원", sino(n,true)+" 원"];
  return {mode:"money", big:"₩"+n.toLocaleString("en-US"), alts:[n+500,n-500,n+1000,n*10,n+5000].filter(x=>x>0).map(x=>"₩"+x.toLocaleString("en-US")), sub:"Read the price", ans, c:uniq4(ans,c), why:"Money uses Sino numbers, grouped by 만 (10,000)."};
}
// Two switches, kept on this device: Hear it (the number is spoken, never shown, and you pick
// which one you heard) and Quick (a few seconds per question; running out counts as a miss).
const GYMEAR_KEY="uri-hangugeo.gymEar", GYMQUICK_KEY="uri-hangugeo.gymQuick";
let gymEar=lsGet(GYMEAR_KEY,"0")==="1", gymQuick=lsGet(GYMQUICK_KEY,"0")==="1";
const gymSecs = q => (q.mode==="phone"?10:q.mode==="date"?7:6) + (gymEar?3:0);
function renderGym(){
  let streak=0, q=null, answered=false, runBest=0, timer=0;
  const logRun=()=>{ clearTimeout(timer); if(runBest>=3) logEvent("gym", gymMode, runBest, 0); runBest=0; };
  leaveHook=logRun;
  app.innerHTML = `<div class="lhead"><div class="eyebrow">Drills</div>${wg("숫자 연습")}<h1>Number Gym</h1>
    <p class="lede" style="margin:0">Pick a drill and keep going. Press 1 to 4 to answer and Enter for the next one.</p></div>
    <div class="modes">${GYM_MODES.map(([k,t])=>`<button data-m="${k}" aria-pressed="${k===gymMode}">${t}</button>`).join("")}</div>
    <div class="brow gymsw"><button class="btn tog" id="gear" aria-pressed="${gymEar}" title="The number is spoken, not shown. Pick the one you heard.">Hear it</button><button class="btn tog" id="gquick" aria-pressed="${gymQuick}" title="A few seconds per question. Running out counts as a miss.">Quick</button></div>
    <div class="quiz">
      <div class="stats"><span>Streak <b id="gs">0</b></span><span>Best <b id="gb">0</b></span><span>Answered <b id="gn">0</b></span></div>
      <div class="gtime" id="gtime" hidden><i></i></div>
      <div class="qbody"><div id="gbig"></div><div class="qsub" id="gsub" style="text-align:center;margin:0"></div><div class="choices" id="gch"></div></div>
      <div class="qfoot" id="gfoot" hidden></div>
    </div>`;
  const rec = () => state.gym[gymMode] || (state.gym[gymMode]={best:0,n:0});
  const stats=()=>{ $("#gs").textContent=streak; $("#gb").textContent=rec().best; $("#gn").textContent=rec().n; };
  const next=()=>{
    clearTimeout(timer);
    q=gymQ(gymMode); answered=false;
    // Hear it: the choices are the number written out, with near misses (13 or 30, a digit swapped).
    const ans = gymEar ? q.big : q.ans, opts=shuffle(gymEar ? uniq4(q.big, q.alts) : q.c.slice());
    const big=$("#gbig");
    if(gymEar){ big.className="gymq gear"; big.innerHTML=`<button class="btn" id="greplay">${PLAY} Play again</button>`; $("#greplay").onclick=()=>say(q.ans); say(q.ans); }
    else { big.className="gymq"+(q.emo?" emo":""); big.textContent=q.big; }
    $("#gsub").textContent=gymEar ? "Which one did you hear? (R plays it again)" : q.sub;
    $("#gch").innerHTML=opts.map((o,j)=>`<button class="choice" data-j="${j}"><span class="kbd">${j+1}</span><span class="${gymEar?"":"ko"}">${esc(o)}</span></button>`).join("");
    $("#gfoot").hidden=true;
    const btns=$$("#gch .choice");
    const done=(b)=>{
      if(answered) return; answered=true; clearTimeout(timer);
      $("#gtime").hidden=true;
      const o=b?opts[+b.dataset.j]:null, ok=o===ans;
      btns.forEach(x=>{ x.disabled=true; if(opts[+x.dataset.j]===ans) x.classList.add("right"); });
      if(b && !ok) b.classList.add("wrong");
      const r=rec(); r.n++;
      if(ok){ streak++; if(streak>r.best){ r.best=streak; runBest=streak; } } else { logRun(); streak=0; }
      save(); stats();
      const f=$("#gfoot"); f.hidden=false; f.className="qfoot "+(ok?"ok":"no");
      f.innerHTML=`<div><strong>${ok?"Correct":b?"Not quite":"Out of time"}</strong> · ${gymEar?`${esc(q.big)} · `:""}<span class="ko">${esc(q.ans)}</span> ${sayBtn(q.ans)}<p>${hl(q.why)}</p></div><button class="btn primary" id="gnext">Next</button>`;
      $("#gnext").onclick=next; $("#gnext").focus({preventScroll:true});
    };
    btns.forEach(b=>b.onclick=()=>done(b));
    if(gymQuick){
      const tb=$("#gtime"), bar=$("i",tb), secs=gymSecs(q);
      tb.hidden=false; bar.style.transition="none"; bar.style.width="100%";
      requestAnimationFrame(()=>requestAnimationFrame(()=>{ bar.style.transition=`width ${secs}s linear`; bar.style.width="0%"; }));
      timer=setTimeout(()=>{ if(tb.isConnected) done(null); }, secs*1000);
    } else $("#gtime").hidden=true;
    keyHandler=e=>{ const n=+e.key;
      if(!answered && n>=1 && n<=4) btns[n-1].click();
      else if(gymEar && !answered && (e.key==="r"||e.key==="R")) say(q.ans);
      else if(answered && e.key==="Enter"){ e.preventDefault(); next(); } };
  };
  $$(".modes button").forEach(b=>b.onclick=()=>{ logRun(); gymMode=b.dataset.m; streak=0; $$(".modes button").forEach(x=>x.setAttribute("aria-pressed", x===b)); stats(); next(); });
  // Switching either one starts a new streak, so a streak always means one way of drilling.
  $("#gear").onclick=()=>{ logRun(); gymEar=!gymEar; lsSet(GYMEAR_KEY,gymEar?"1":"0"); $("#gear").setAttribute("aria-pressed",gymEar); streak=0; stats(); next(); };
  $("#gquick").onclick=()=>{ logRun(); gymQuick=!gymQuick; lsSet(GYMQUICK_KEY,gymQuick?"1":"0"); $("#gquick").setAttribute("aria-pressed",gymQuick); streak=0; stats(); next(); };
  stats(); next();
}

/* ---------------- who's studying ---------------- */
async function renderWho(){
  app.innerHTML = `<div class="lhead"><div class="eyebrow">Your name</div>${wg("이름")}<h1>Who's studying?</h1>
    <p class="lede" style="margin:0">Your name goes next to your scores on the Progress page. Use the same name on every phone or computer you study on, so the scores add up. Capitals don't matter: min and Min count as the same person.</p></div>
    <form class="card namef" id="namef">
      <label for="nameIn">First name or nickname</label>
      <div class="brow"><input id="nameIn" maxlength="30" autocomplete="nickname" placeholder="Your name"><button class="btn primary" type="submit">Save</button></div>
      <div class="brow" id="known"></div>
    </form>
    <div style="margin-top:16px">${progress.connected?`<button class="btn" type="button" id="clearAll">Clear my progress</button><div id="syncReset"></div>`:""}<div id="syncConnect"></div></div>
    <form class="card namef" id="readerf" style="margin-top:16px">
      <label for="readerIn">Reader link (optional, this device only)</label>
      <p class="muted" style="margin:4px 0 8px;font-size:14px">Paste the address of another study app you use, and a Reader link appears in the menu on this device. It's saved only in this browser, so set it on each device you want it on.</p>
      <div class="brow"><input id="readerIn" type="url" inputmode="url" autocomplete="url" placeholder="https://…"><button class="btn primary" type="submit">Save</button><button class="btn" type="button" id="readerClear">Clear</button></div>
    </form>`;
  progress.connectControl($("#syncConnect"));
  const wipe=$("#clearAll"); if(wipe) wipe.onclick=()=>progress.resetControl($("#syncReset"),{lost:"your progress, sentences, name and settings",
    also:"The shared Sheet is not cleared: lesson scores come back while a name is set."});
  $("#nameIn").value = myName;
  $("#readerIn").value = readerUrl;
  $("#readerf").addEventListener("submit", e=>{ e.preventDefault(); const v=cleanUrl($("#readerIn").value);
    if(v===null){ toast("That doesn't look like a web address."); return; }
    if(!v){ toast("Paste an address first, or use Clear."); return; }
    setReader(v); $("#readerIn").value=v; toast("Saved. Reader is in the menu on this device."); });
  $("#readerClear").onclick=()=>{ setReader(""); $("#readerIn").value=""; toast("Reader link removed from this device."); };
  $("#namef").addEventListener("submit", e=>{ e.preventDefault(); let v=normName($("#nameIn").value); if(!v){ toast("Type a name first."); return; }
    // "min" and "Min" are the same person: reuse the spelling already on the sheet
    const known = sheetRows ? aggregate(sheetRows).map(p=>p.name) : [];
    v = known.find(k=>nameKey(k)===nameKey(v)) || v; setName(v); toast("Saved. Studying as "+myName); location.hash="#home"; });
  if(SHEET_URL){
    if(sheetRows===null) await fetchSheet();
    if(view!=="who" || !sheetRows) return;
    const names=aggregate(sheetRows).map(p=>p.name);
    if(names.length){
      const box=$("#known"); box.innerHTML='<span class="muted" style="font-size:14px">Already on the sheet:</span>';
      names.forEach(n=>{ const b=document.createElement("button"); b.type="button"; b.className="btn"; b.textContent=n; b.onclick=()=>{ $("#nameIn").value=n; }; box.appendChild(b); });
    }
  }
}

/* ---------------- progress ---------------- */
function lastLocal(){ return Math.max(0, ...Object.values(state.lessons).map(x=>+x.at||0)); }
async function renderProgress(){
  if(SHEET_URL && sheetRows===null){
    app.innerHTML = `<div class="lhead">${wg("진도")}<h1>Progress</h1><p class="lede" style="margin:0">Loading scores from the shared sheet…</p></div>`;
    await fetchSheet();
    if(view!=="progress") return;
  }
  const people = sheetRows ? aggregate(sheetRows) : [];
  const meKey = nameKey(myName);
  let me = meKey ? people.find(p=>nameKey(p.name)===meKey) : null;
  if(me){ me.data = mergeState(me.data, state); me.last = Math.max(me.last, lastLocal()); me.isMe = true; }
  else people.unshift({name: myName || "You", data: state, last: lastLocal(), isMe: true});
  people.sort((a,b)=>(b.isMe?1:0)-(a.isMe?1:0));
  const cell = (d,id) => { const x=(d.lessons||{})[id]; if(!x) return '<span class="muted">·</span>';
    if(x.cov && !(x.slides && x.best>=0.8)) return '<span class="chip done">Class</span>';
    const st = recDone(x) ? "done" : "started";
    return `<span class="chip ${st}">${x.best?Math.round(x.best*100)+"%":(x.slides?"Slides":"Opened")}</span>`; };
  const note = !SHEET_URL ? "Progress saves on this device only. Once the shared Google Sheet is set up, everyone's scores show up here."
    : sheetErr ? "Couldn't load the shared sheet just now, so this shows this device only. Try Refresh in a minute."
    : "Scores from the shared Google Sheet, plus anything on this device that hasn't been sent yet.";
  app.innerHTML = `<div class="lhead">${wg("진도")}<h1>Progress</h1><p class="lede" style="margin:0">${note}</p></div>
  ${!myName?`<a class="card nameprompt" href="#who"><span>Set your name so your scores are labelled.</span><span class="btn">Set name</span></a>`:""}
  <div class="card cal" id="cal"></div>
  <div class="card reteach" id="reteach"></div>
  <div class="tw card" style="padding:0"><table class="ptable">
    <thead><tr><th>Lesson</th>${people.map((p,i)=>`<th class="nm" data-i="${i}"></th>`).join("")}</tr></thead>
    <tbody>
      ${UNITS.map(U=>`<tr class="grp"><td colspan="${people.length+1}">${U.name}</td></tr>`+inUnit(U.u).map((l,i)=>`<tr><td>${i+1}. ${esc(l.title)}</td>${people.map(p=>`<td>${cell(p.data,l.id)}</td>`).join("")}</tr>`).join("")).join("")}
      <tr><td>Mixed review (best)</td>${people.map(p=>`<td>${p.data.review&&p.data.review.best?Math.round(p.data.review.best*100)+"%":'<span class="muted">·</span>'}</td>`).join("")}</tr>
      <tr><td>Number Gym (best streak)</td>${people.map(p=>{ const b=Math.max(0,...Object.values(p.data.gym||{}).map(x=>+x.best||0)); return `<td>${b||'<span class="muted">·</span>'}</td>`; }).join("")}</tr>
      <tr><td>Lessons done</td>${people.map(p=>`<td><b>${LESSONS.filter(l=>recDone((p.data.lessons||{})[l.id])).length} / ${LESSONS.length}</b></td>`).join("")}</tr>
      <tr><td>Last studied</td>${people.map(p=>`<td class="muted">${p.last?new Date(p.last).toLocaleDateString(undefined,{month:"short",day:"numeric"}):"–"}</td>`).join("")}</tr>
    </tbody></table></div>
  <div class="brow" style="margin-top:12px">${SHEET_URL?'<button class="btn" id="refresh">Refresh</button>':""}<a class="btn" href="#who">Change name</a></div>
  <p class="muted" style="font-size:14px">A lesson counts as done after the last slide and a practice score of 80% or more. "Class" means a review lesson marked as covered in class.</p>`;
  $$(".nm").forEach(el=>{ const p=people[+el.dataset.i]; el.textContent = p.name + (p.isMe && myName ? " (you)" : ""); });
  const rb=$("#refresh"); if(rb) rb.onclick=()=>{ sheetRows=null; renderProgress(); };
  renderCal(people, studyDays(people));
  renderReteach();
}

/* ---------------- what to reteach ---------------- */
// Practice and review questions someone got wrong and hasn't got right since (most people first,
// then most misses), plus the last few Study together sessions and the steps marked shaky.
const ansOf = it => it.ok ? [].concat(it.ok)[0] : it.c[0];
function renderReteach(){
  const box=$("#reteach"); if(!box) return;
  const log=missLog(), tally=new Map();
  for(const p of log.values()) for(const [k,x] of p.q) if(x.open){
    const t=tally.get(k)||{n:0,who:[],at:0}; t.n+=x.n; t.who.push([p.name,x.n]); t.at=Math.max(t.at,x.at); tally.set(k,t); }
  const top=[...tally].sort((a,b)=>b[1].who.length-a[1].who.length || b[1].n-a[1].n || b[1].at-a[1].at).slice(0,12);
  const groups=new Map(); top.forEach(([k,t])=>{ const L=QBYKEY.get(k).L; if(!groups.has(L)) groups.set(L,[]); groups.get(L).push([k,t]); });
  const qRow=([k,t])=>{ const e=QBYKEY.get(k), it=e.it, v=e.word&&vocabOf(e.L,e.word);
    return `<li>${v?`<div class="rtq ko">${esc(v[0])}</div>
      <div class="rta">Topic word (fill in the blank): ${esc(v[1])}</div>`
      :`<div class="rtq${/[가-힣]/.test(it.q)?" ko":""}">${hl(it.q)}</div>
      <div class="rta">${it.k==="wrong"?"Mistake":"Answer"}: <span class="ko">${esc(ansOf(it))}</span></div>`}
      <div class="rtwho">${t.who.map(([n,c])=>`<span class="chip">${esc(n)}${c>1?" ×"+c:""}</span>`).join("")}</div></li>`; };
  const sess=recentSessions(5);
  const day=t=>new Date(t).toLocaleDateString(undefined,{month:"short",day:"numeric"});
  box.innerHTML = `<h2>What to reteach</h2>
    <p class="muted rtp">Practice and Mixed review questions someone got wrong and hasn't got right since. Topic fill-in-the-blank misses are listed by word. Getting one right clears it for whoever is studying on this device.</p>
    ${top.length?[...groups].map(([L,rows])=>`<h3 class="rth"><a href="#lesson-${L.id}">${esc(L.title)}</a></h3><ul class="rtl">${rows.map(qRow).join("")}</ul>`).join("")
      +`<div class="brow"><button class="btn primary" id="rtgo">Practise these ${top.length}</button></div><div id="rtqz"></div>`
      :`<p class="muted">Nothing to reteach yet. Questions anyone gets wrong show up here until they get them right.</p>`}
    <h3 class="rth">Recent sessions</h3>
    ${sess.length?`<ul class="rtl rts">${sess.map(s=>`<li><b>${day(s.at)}</b> · <a href="#lesson-${s.id}">${esc(LMAP[s.id].title)}</a> · ${s.who.map(esc).join(", ")}${s.shaky.length?`<div class="rta">Shaky: ${s.shaky.map(esc).join(", ")}</div>`:""}</li>`).join("")}</ul>`
      :`<p class="muted">No sessions saved yet. At the end of Study together, "Save this session" records who was there and what felt shaky.</p>`}`;
  const go=$("#rtgo",box); if(!go) return;
  go.onclick=()=>{
    const qz=$("#rtqz",box); go.disabled=true;
    quiz(qz, shuffle(top.map(([k])=>itemOf(k))), (right,total)=>{
      qz.innerHTML=`<div class="score"><div class="eyebrow">Score</div><div class="big">${right} / ${total}</div><div class="brow"><button class="btn primary" id="rtback">Back to the list</button></div></div>`;
      // Sending the marks clears the cached Sheet rows, so reload them before redrawing everyone's list.
      $("#rtback",qz).onclick=async()=>{ if(SHEET_URL && sheetRows===null) await fetchSheet(); if(view==="progress") renderReteach(); };
    });
    qz.scrollIntoView({block:"start"});
  };
}

/* ---------------- study calendar ---------------- */
// A day gets a person's dot when they finished anything that day: a lesson's slides, a practice
// quiz, the mixed review or a Number Gym streak. Dates are in this device's local time.
const pad2 = n => String(n).padStart(2,"0");
const dayKey = t => { const d=new Date(t); return d.getFullYear()+"-"+pad2(d.getMonth()+1)+"-"+pad2(d.getDate()); };
// Person colors: the first five are the original ones, so existing people keep theirs.
const PCOL = ["var(--accent)","var(--mark)","var(--blue)","var(--r-c)","var(--r-e)","var(--r-s)","var(--seal)","var(--ink)"];
const DOT_MAX = 4; // more people than this on one day: show DOT_MAX-1 dots and "+N"
// Day shading: darker the more people studied. Level 4 only when everyone did.
// Test accounts still get a dot on their own device, but never count toward the shading.
const heat = (n,total) => !n ? 0 : n===total ? 4 : Math.min(3, Math.ceil(n/total*3));
let calYM = null;
function studyDays(people){
  const sets = people.map(()=>new Set());
  const at = (who,t) => { t=+t||0; if(t<=0) return; const i=people.findIndex(p=>nameKey(p.name)===nameKey(who)); if(i>=0) sets[i].add(dayKey(t)); };
  // "Covered in class" marks (cov-/unc-) aren't study, so they don't light up a day.
  for(const r of sheetRows||[]) if(!COV_RE.test(r.item)) at(r.who, new Date(r.when));
  // this device: scores not sent yet, and lesson finish times saved locally
  const me = people.find(p=>p.isMe);
  if(me){
    for(const e of loadPending()) if((!e.who || nameKey(e.who)===nameKey(myName)) && !COV_RE.test(e.item)) at(me.name, e.at);
    for(const x of Object.values(state.lessons)) at(me.name, x.at);
  }
  return sets;
}
function renderCal(people, sets){
  const box=$("#cal"); if(!box) return;
  const now=new Date(), today=dayKey(now);
  if(!calYM) calYM=[now.getFullYear(), now.getMonth()];
  const all=[].concat(...sets.map(s=>[...s])).sort();
  const first=all.length ? all[0].slice(0,7) : today.slice(0,7);
  const [y,m]=calYM, ym=y+"-"+pad2(m+1), days=new Date(y,m+1,0).getDate(), lead=new Date(y,m,1).getDay();
  const real=people.map((p,i)=>testName(p.name)?-1:i).filter(i=>i>=0);
  let cells="일월화수목금토".split("").map(d=>`<div class="dow">${d}</div>`).join("");
  for(let i=0;i<lead;i++) cells+='<div class="cd blank"></div>';
  for(let d=1; d<=days; d++){
    const k=ym+"-"+pad2(d), who=people.map((p,i)=>sets[i].has(k)?i:-1).filter(i=>i>=0);
    const h=heat(who.filter(i=>real.includes(i)).length, real.length);
    const cls=["cd", who.length?"on":"", h?"h"+h:"", k===today?"today":"", k>today?"future":""].filter(Boolean).join(" ");
    const label=new Date(y,m,d).toLocaleDateString(undefined,{month:"short",day:"numeric"})+": "+(who.length?who.map(i=>people[i].name).join(", "):"no study");
    const shown=who.length>DOT_MAX ? who.slice(0,DOT_MAX-1) : who, more=who.length-shown.length;
    cells+=`<div class="${cls}" title="${esc(label)}" aria-label="${esc(label)}"><span>${d}</span><span class="dots">${shown.map(i=>`<i style="background:${PCOL[i%PCOL.length]}"></i>`).join("")}${more?`<b>+${more}</b>`:""}</span></div>`;
  }
  const monthName=new Date(y,m,1).toLocaleDateString(undefined,{month:"long",year:"numeric"});
  const legend=people.map((p,i)=>{ const n=[...sets[i]].filter(k=>k.startsWith(ym)).length;
    return `<span><i style="background:${PCOL[i%PCOL.length]}"></i>${esc(p.name)}${p.isMe&&myName?" (you)":""} <span class="muted">· ${n} day${n===1?"":"s"}</span></span>`; }).join("");
  box.innerHTML=`<div class="calhd"><button class="btn" id="calPrev" aria-label="Previous month"${ym<=first?" disabled":""}>‹</button>
    <h2>${monthName}</h2>
    <button class="btn" id="calNext" aria-label="Next month"${ym>=today.slice(0,7)?" disabled":""}>›</button></div>
    <div class="calgrid">${cells}</div>
    <div class="legend">${legend}</div>
    ${real.length>1?`<div class="heatkey muted">Shading: <i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i> fewer to more of you studied; darkest = everyone.</div>`:""}`;
  const go=step=>{ const d=new Date(calYM[0], calYM[1]+step, 1); calYM=[d.getFullYear(), d.getMonth()]; renderCal(people, sets); };
  $("#calPrev").onclick=()=>go(-1); $("#calNext").onclick=()=>go(1);
}

/* ---------------- the same progress on every device (sync.js) ---------------- */
// Scores only go up, as in mergeState. Marks are collected. For ratings, sentences, the name and settings the last
// change wins. The queue of unsent scores and the Reader link stay on this device.
const top2 = (...ks) => (n,o) => ({...n, ...Object.fromEntries(ks.map(k=>[k, typeof n[k]==="boolean"||typeof o[k]==="boolean" ? !!(n[k]||o[k]) : Math.max(+n[k]||0,+o[k]||0)]))});
const SH = ProgressSync.shapes, lessonRule = {known:["slides","best","tries","at"], combine:top2("slides","best","tries","at")};
const lessonShape = {  // "Covered in class" can be taken back, so it is an item of its own
  split: v => { const out={}; for(const [id,r] of Object.entries(v||{})){ if(!r || typeof r!=="object") continue; const {cov,...x}=r; out[id]={v:x}; if(cov) out[id+"#cov"]={v:true}; } return out; },
  join: its => { const out={}; for(const [k,i] of Object.entries(its)) if(!i.x && !k.endsWith("#cov")) out[k]={...i.v}; for(const [k,i] of Object.entries(its)) if(!i.x && k.endsWith("#cov")){ const id=k.slice(0,-4); (out[id]=out[id]||{slides:false,best:0,tries:0,at:0}).cov=true; } return out; },
  rule: k => k.endsWith("#cov") ? {} : lessonRule };
const SETTINGS = [SAYLV_KEY, LOOP_KEY, DLGM_KEY, DLGEN_KEY, DLGAUTO_KEY, DLGENM_KEY, DLGS_KEY, GYMEAR_KEY, GYMQUICK_KEY];
const progress = ProgressSync.start({ app:"korean", version:1, text:[NAME_KEY, ...SETTINGS],
  keys: {
    [LS_KEY]: SH.object({ lessons:lessonShape, gym:SH.map({known:["best","n"], combine:top2("best","n")}), review:SH.value({start:{best:0}, known:["best"], combine:top2("best")}) }),
    [QLOG_KEY]: SH.list({ id:e=>[e.who,e.item,e.at].join("|"), time:e=>+e.at||0, cap:600 }),
    [SAY_KEY]: SH.map({ time:x=>+x.at||0, known:["r","n","at"], combine:(n,o)=>({...n, n:Math.max(+n.n||0,+o.n||0)}) }),
    [MINE_KEY]: SH.map({ time:x=>+x.at||0, strict:true, gone:x=>!x.on, known:["who","ko","ban","en","src","at","on"] }),
    [NEW_KEY]: SH.map({ combine:(n,o)=>n>o?n:o }),
    ...Object.fromEntries([NAME_KEY, ...SETTINGS].map(k=>[k, SH.value()])),
  },
  changed(keys){
    const obj=k=>{ try{ const o=JSON.parse(lsGet(k,"{}")); return o && typeof o==="object" ? o : {}; }catch(e){ return {}; } };
    state=mergeState(obj(LS_KEY),{}); seenNew=obj(NEW_KEY); sayRec=obj(SAY_KEY); mineLocal=obj(MINE_KEY); mineVer++; markVer++;
    sayLevel=lsGet(SAYLV_KEY,"yo")==="ban"?"ban":"yo"; loopN=+lsGet(LOOP_KEY,"3"); if(!LOOPS.some(([n])=>n===loopN)) loopN=3;
    dlgMode=lsGet(DLGM_KEY,"read"); dlgAuto=lsGet(DLGAUTO_KEY,"1")==="1"; dlgStyle=lsGet(DLGS_KEY,"spoken");
    dlgEnM=lsGet(DLGENM_KEY, lsGet(DLGEN_KEY,"1")==="1"?"show":"hide"); gymEar=lsGet(GYMEAR_KEY,"0")==="1"; gymQuick=lsGet(GYMQUICK_KEY,"0")==="1";
    const n=lsGet(NAME_KEY,"");
    if(n!==myName){ if(!myName) savePending(loadPending().map(e=>e.who?e:{...e,hold:true})); myName=n; updateWho(); pullMine(); }
    // Redraw only pages that hold no exercise, so a practice in progress carries on.
    if($(".ps-reset, .ps-paste")) return;
    const y=window.scrollY;
    if(view==="home") renderHome(); else if(view==="mine" && !$("#sq.saycard")) renderMine(true); else if(view==="progress") renderProgress(); else if(view==="lesson" && curL) refreshPips(curL);
    else if(view==="who" && document.activeElement!==$("#nameIn")) $("#nameIn").value=myName;
    window.scrollTo(0,y);
  } });

updateWho();
updateReader();
route();
flushLog();
// Pull this person's Sheet progress on load; redraw the lesson list if it changed anything.
if(SHEET_URL && myName){ const b=JSON.stringify(state); fetchSheet().then(()=>{ if(view==="home" && JSON.stringify(state)!==b) renderHome(); }); }


/* ---------- Offline copy (sw.js) ---------- */
// Lets the site open with no connection, e.g. on a plane. Progress made offline waits in this
// browser and goes to the Sheet once the connection is back. Opening the site with ?offline in
// the address saves a fresh copy now and shows a note that stays until clicked.
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
  if (/[?&]offline\b/.test(location.search)) {
    let shown = null;
    const note = (msg, ok) => {
      if (shown) shown.remove();
      const n = shown = document.createElement("div");
      n.textContent = msg + " (click to close)";
      n.style.cssText = "position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:99;padding:12px 18px;border-radius:10px;font:600 15px system-ui,sans-serif;color:#fff;cursor:pointer;max-width:90vw;background:" + (ok ? "#1d7a46" : "#a3271c");
      n.tabIndex = 0; n.onkeydown = e => { if (e.key === "Enter" || e.key === "Escape") n.remove(); };
      n.onclick = () => n.remove(); document.body.appendChild(n);
    };
    note("Saving the offline copy...", true);
    navigator.serviceWorker.ready.then(reg => {
      const ch = new MessageChannel();
      ch.port1.onmessage = e => { note(e.data.ok ? "Offline copy saved (" + e.data.n + " files). Ready to study without wifi." : "Offline copy failed: " + e.data.err + ". Reload to try again.", e.data.ok); };
      reg.active.postMessage("save", [ch.port2]);
    });
  }
}
