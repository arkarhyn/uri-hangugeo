"use strict";
/* ---------------- scene drills ---------------- */
// Hear a line, tap the right thing on a panel that reacts. Each scene is a file in scenes/ that fills SCENES[id].
// Loaded before app.js; it only uses app.js's helpers once a scene is opened.
// Scores stay on this device: runs per mode, plus a miss count for each step.
const SCENES={}, SCENE_KEY="uri-hangugeo.scene.v1";
let scEar=false;  // false: subtitles on. true: by ear, Korean shown only after the answer or when you're stuck
const sceneRec=()=>{ try{ const x=JSON.parse(localStorage.getItem(SCENE_KEY)||"{}"); return x && typeof x==="object" ? x : {}; }catch(e){ return {}; } };
const fmtSecs=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;

function renderScene(id){
  const S=SCENES[id];
  let V=S.fresh(), run=null, i=-1, step=null, line=null, prev=null, misses=0, helps=0, locked=false, shown=false, msg="", mark="", t0=0;
  let log=[], timers=[], dead=false;
  const after=(ms,f)=>timers.push(setTimeout(()=>{ if(!dead) f(); }, ms));
  const quiet=()=>{ timers.forEach(clearTimeout); timers=[]; };
  leaveHook=()=>{ dead=true; quiet(); };
  // Staff lines use the device's second Korean voice (or a different pitch); slow is for replays.
  const speak=(t,slow,spk)=>{ if(!("speechSynthesis" in window)) return; stopPlay(); const u=utter(t,spk); if(slow) u.rate=.6; speechSynthesis.speak(u); };
  const mute=()=>!koVoices.length;
  const subs=()=>!scEar || mute() || misses>1;

  app.innerHTML=`<div class="schead"><h1>${esc(S.title)} <span class="ko">${esc(S.ko)}</span></h1><a href="#lesson-${S.lesson}">← ${esc(LMAP[S.lesson].title)}</a><a href="#ear">Catch it: real voices →</a><div id="scn"></div></div>
    <section class="card scbar" id="scbar" aria-live="polite"></section>
    <div class="scpanel" id="scpanel"></div>`;
  const bar=$("#scbar"), panel=$("#scpanel"), count=$("#scn");
  const drawPanel=()=>{
    const f=document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.o : "";
    panel.innerHTML=S.panel(V);
    panel.classList.toggle("wait", !!step && step.k==="say");
    if(mark){ const m=$(`[data-o="${mark}"]`,panel); if(m) m.classList.add("mark"); }
    if(f){ const b=$(`[data-o="${f}"]`,panel); if(b) b.focus({preventScroll:true}); }
  };
  const flash=(o,cls)=>{ const b=$(`[data-o="${o}"]`,panel); if(!b) return; b.classList.remove("ok","no"); void b.offsetWidth; b.classList.add(cls); };

  function intro(){
    const r=sceneRec()[id]||{}, best=r[scEar?"ear":"sub"];
    count.textContent="";
    bar.innerHTML=`<p class="scgoal">${esc(S.blurb)}</p>
      <div class="brow"><button class="btn primary" id="scgo">Start</button>
        <div class="modes" role="group" aria-label="How you hear it"><button data-ear="0" aria-pressed="${!scEar}">With subtitles</button><button data-ear="1" aria-pressed="${scEar}">By ear</button></div></div>
      <p class="muted scnote">${best?`Best ${scEar?"by ear":"with subtitles"}: ${best.clean} of ${best.taps} first try, ${fmtSecs(best.secs)}. `:""}${mute()?"No Korean voice on this device, so subtitles stay on. ":""}This is how everything looks when it's fine. Tap anything to hear its name.</p>
      <p class="scfb" id="scfb"></p>`;
    $("#scgo").onclick=start;
    $$("[data-ear]",bar).forEach(b=>b.onclick=()=>{ scEar=b.dataset.ear==="1"; intro(); });
    keyHandler=null; drawPanel();
  }
  function start(){
    run=S.build(); V=S.fresh(); V.clocks=run.clocks; i=-1; log=[]; prev=null; line=null; t0=Date.now(); next();
  }
  function next(){
    quiet(); i++; misses=0; helps=0; locked=false; shown=false; msg=""; mark="";
    if(i>=run.steps.length){ done(); return; }
    step=run.steps[i];
    if(step.now) step.now(V);
    if(!step.keep) line=step.line||null;
    drawPanel(); drawBar();
    if(line && !step.keep) speak(line[0],false,1);
    if(step.wait) after(step.wait, ()=>{ if(!locked && !helps && !misses){ msg=step.clue; drawBar(); } });
  }
  function drawBar(){
    const say_=step.k==="say", n=run.steps.length;
    count.innerHTML=`<span class="muted">${i+1} / ${n}</span>`;
    bar.innerHTML=`<div class="qbar"><i style="width:${(i/n*100).toFixed(1)}%"></i></div>
      ${line?`<div class="scline"><button class="btn" id="scplay">▶ Again</button><button class="btn" id="scslow">Slower</button>${subs()||(say_&&shown)?`<span class="ko">${esc(line[0])}</span>`:`<span class="muted">Listen</span>`}</div>`:""}
      <p class="scgoal">${say_?`<span class="lvtag">Say it</span> `:""}${esc(step.goal)}</p>
      ${say_?(shown?`<div class="sayans"><span class="ko">${esc(step.ko)}</span>${sayBtn(step.ko)}</div>
          <div class="rate" role="group" aria-label="How did you do?">${RATES.map(([t,cl],r)=>`<button class="btn ${cl}" data-r="${r}"><span class="kbd">${r+1}</span>${t}</button>`).join("")}</div>`
        :`<div class="brow"><button class="btn primary" id="screv">Show answer</button><span class="muted sayk">Out loud first · Space</span></div>`)
      :`<div class="brow"><button class="btn" id="scclue">${helps||misses?"Show me where":"Clue"}</button></div>`}
      <p class="scfb${msg&&misses?" bad":""}" id="scfb">${esc(msg)}</p>
      ${prev&&!msg&&!shown?`<p class="scprev"><span class="ko">${esc(prev[0])}</span> ${esc(prev[1])}</p>`:""}`;
    const on=(q,f)=>{ const b=$(q,bar); if(b) b.onclick=f; };
    on("#scplay",()=>speak(line[0],false,1)); on("#scslow",()=>speak(line[0],true,1));
    on("#screv",()=>{ shown=true; drawBar(); speak(step.ko,false,0); });
    on("#scclue",()=>{ if(locked) return; if(helps||misses) mark=step.t; helps++; msg=step.clue; drawPanel(); drawBar(); });
    $$("[data-r]",bar).forEach(b=>b.onclick=()=>{ if(locked) return; locked=true; const r=+b.dataset.r; stopPlay(); log.push({id:step.id, k:"say", r, ko:step.ko, en:step.en}); prev=null; next(); });
    keyHandler=e=>{ const k=e.key;
      if(say_ && !shown && (k===" "||(k==="Enter" && document.activeElement===document.body))){ e.preventDefault(); $("#screv",bar).click(); }
      else if(say_ && shown && k>="1" && k<="3"){ e.preventDefault(); $$("[data-r]",bar)[+k-1].click(); }
      else if(k.toLowerCase()==="r" && line) speak(line[0],false,1); };
  }
  function done(){
    step=null; const secs=Math.round((Date.now()-t0)/1000);
    const taps=log.filter(x=>x.k==="tap"), says=log.filter(x=>x.k==="say"), clean=taps.filter(x=>x.ok).length;
    const all=sceneRec(), r=all[id]||(all[id]={miss:{}}), m=scEar?"ear":"sub", b=r[m], score=clean/taps.length;
    const bestS=b?b.clean/b.taps:-1, isBest=score>bestS || (score===bestS && secs<b.secs);
    if(isBest) r[m]={clean, taps:taps.length, secs};
    const bad=log.filter(x=>x.k==="tap"?!x.ok:x.r>0), again=bad.filter((x,j)=>bad.findIndex(y=>y.ko===x.ko)===j);
    r.miss=r.miss||{}; bad.forEach(x=>{ r.miss[x.id]=(r.miss[x.id]||0)+1; });
    try{ localStorage.setItem(SCENE_KEY, JSON.stringify(all)); }catch(e){}
    count.textContent="";
    bar.innerHTML=`<div class="eyebrow">Stay complete${isBest&&b?" · new best":""}</div>
      <div class="tally"><span><b>${clean} of ${taps.length}</b> tapped first try</span><span><b>${says.filter(x=>x.r===0).length} of ${says.length}</b> said well</span><span><b>${fmtSecs(secs)}</b></span></div>
      ${bad.length?`<p class="muted scnote">Worth hearing again:</p>${again.map(x=>`<div class="ex">${sayBtn(x.ko)}<div><div class="k1 ko">${esc(x.ko)}</div><div class="e1">${esc(x.en)}${r.miss[x.id]>1?` <span class="muted">· missed ${r.miss[x.id]} times</span>`:""}</div></div></div>`).join("")}`:`<p class="muted scnote">Clean run.${scEar?"":" Try it by ear."}</p>`}
      <div class="brow"><button class="btn primary" id="scagain">Go again, new rooms and times</button><button class="btn" id="scmode">${scEar?"With subtitles":"By ear"}</button></div>`;
    $("#scagain").onclick=start; $("#scmode").onclick=()=>{ scEar=!scEar; start(); };
    keyHandler=null; mark=""; drawPanel();
  }
  panel.onclick=e=>{
    const b=e.target.closest("[data-o]"); if(!b) return;
    const o=b.dataset.o, nm=S.name(o,V);
    if(!step){ flash(o,"ok"); const fb=$("#scfb"); if(fb) fb.innerHTML=`<span class="ko">${esc(nm[0])}</span> ${esc(nm[1])}`; speak(nm[0],false,0); return; }
    if(locked || step.k==="say") return;
    if(o===step.t){
      locked=true; quiet(); mark="";
      const ok=!misses && !helps, src=line||S.name(step.t,V);
      log.push({id:step.id, k:"tap", ok, ko:src[0], en:src[1]});
      // Keep the line on screen while it still has a second part to act on.
      const more=run.steps[i+1]; prev = line && !(more && more.keep) ? line : null;
      if(step.then) step.then(V);
      drawPanel(); flash(o,"ok"); after(750,next); return;
    }
    if(step.soft && step.soft[o]){ flash(o,"ok"); msg=step.soft[o]; const f=$("#scfb"); f.textContent=msg; return; }
    misses++; if(misses>1) mark=step.t;
    msg=`That's ${nm[0]} (${nm[1]}). ${step.clue}`;
    drawPanel(); drawBar(); flash(o,"no");
    if(line) speak(line[0],true,1);
  };
  intro();
  // For the click-through test: the current step, or null between runs.
  window.__scene=()=>step;
}
