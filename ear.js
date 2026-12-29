"use strict";
/* ---------------- "Catch it": real people ask, you tap what they asked, faster and faster ---------------- */
// Clips and phrases are in scenes/ear-clips.js, the rules in scenes/ear-logic.js. Loaded before app.js, like scene.js.
// Clips play in YouTube's own player. Results stay on this device.
const EAR_KEY="uri-hangugeo.ear.v1", EAR_WAIT=8000;
// The page's clock. tools/ear-ui-test.mjs swaps in one it can move by hand.
const earClock=window.EAR_CLOCK||{now:()=>performance.now(), later:(f,ms)=>setTimeout(f,ms), stop:id=>clearTimeout(id)};
function earRec(){
  let x={}; try{ x=JSON.parse(localStorage.getItem(EAR_KEY)||"{}"); }catch(e){}
  const o=v=>v && typeof v==="object" && !Array.isArray(v) ? v : {}, a=v=>Array.isArray(v)?v:[];
  x=o(x); return {ladder:o(x.ladder), met:o(x.met), out:a(x.out), lead:a(x.lead), order:x.order||"", last:x.last||null, prev:x.prev||null};
}
// One script for the page's life. A failed load can be tried again.
let earApi=null;
const loadEarApi=()=>earApi||(earApi=new Promise((ok,no)=>{
  if(window.YT && YT.Player){ ok(); return; }
  const s=document.createElement("script"); s.src="https://www.youtube.com/iframe_api";
  window.onYouTubeIframeAPIReady=()=>ok(); s.onerror=()=>{ earApi=null; s.remove(); no(); };
  document.head.appendChild(s);
}));

// The browser's Back button can bring back a page whose player was already taken down.
addEventListener("pageshow",e=>{ if(e.persisted && location.hash==="#ear") route(); });

function renderEar(){
  const L=EarLogic, PH=EAR_PHRASES, ids=PH.map(p=>p.id), byId=Object.fromEntries(PH.map(p=>[p.id,p])), T=earClock;
  let rec=earRec(), P=null, ready=false, dead=false, bad=[], errs=0, cur=null, ticker=0, timers=[];
  let run=null, q=null, resume=null, note="", making=null, halted=false, away=false;
  const keep=()=>{ try{ localStorage.setItem(EAR_KEY, JSON.stringify(rec)); }catch(e){} };
  const later=(ms,f)=>{ const t=T.later(()=>{ if(!dead) f(); }, ms); timers.push(t); return t; };
  const quiet=()=>{ timers.forEach(T.stop); timers=[]; };
  const ladder=p=>rec.ladder[p]&&L.STEPS[rec.ladder[p].step]?rec.ladder[p]:L.fresh(), limit=p=>L.STEPS[ladder(p).step];
  const outs=()=>rec.out.concat(bad), playable=p=>EAR_CLIPS.filter(c=>c.p===p && !outs().includes(c.id));

  app.innerHTML=`<div class="schead"><h1>Catch it</h1><a href="#scene-hotel">Hotel stay scene →</a><div id="scn"></div></div>
    <div class="etwrap" id="etwrap"><div class="etvid" id="etvid"><div id="etplayer"></div></div><p class="etby" id="etby"></p></div>
    <section class="etpanel" id="etpanel" aria-live="polite"></section>`;
  const panel=$("#etpanel"), wrap=$("#etwrap"), count=$("#scn");
  const on=(s,f)=>{ const b=$(s,panel); if(b) b.onclick=f; };
  const say_=t=>{ const m=$("#etmsg"); if(m) m.innerHTML=t; };
  const paint=parts=>parts.map(([t,c])=>c?`<mark>${esc(t)}</mark>`:esc(t)).join("");
  const sounds=x=>`<div class="etpair"><div><span class="muted">Spelled</span><b class="ko">${paint(x.spell)}</b></div><div><span class="muted">Sounds like</span><b class="ko">${x.sound?paint(x.sound):"said as spelled"}</b></div></div>`;
  const secs=s=>s==null?"–":`${s.toFixed(1)} s`;

  /* ---- the player ---- */
  // Starts the player ahead of time, so the first tap can play at once.
  function build(){
    return making||(making=loadEarApi().then(()=>new Promise(ok=>{
      if(dead) return;
      P=new YT.Player("etplayer",{width:"100%",height:"100%",
        playerVars:{controls:0,disablekb:1,fs:0,playsinline:1,rel:0,iv_load_policy:3,hl:"ko",origin:location.origin},
        events:{onReady:()=>{ ready=true; ok(); }, onError:()=>broke(), onAutoplayBlocked:()=>blocked(), onApiChange:()=>noCaptions()}});   // onApiChange: YouTube has just loaded its captions
    })).catch(e=>{ making=null; throw e; }));
  }
  // The viewer's own setting may turn captions on, and they would give the answer away.
  const noCaptions=()=>{ try{ P.unloadModule("captions"); }catch(e){} try{ P.setOption("captions","track",{}); }catch(e){} };
  const pause=()=>{ try{ if(ready) P.pauseVideo(); }catch(e){} };
  const halt=()=>{ if(ticker) T.stop(ticker); ticker=0; cur=null; pause(); };
  // Plays one clip from s to e (told to stop a moment early, since stopping takes a moment, so the next shot never shows). h: line() when the caption line starts, end() when it stops, swap() to use another clip.
  function play(clip,h){
    halt(); const me=cur={clip,h,began:false,lined:false,slow:false,tap:false,t:null,at:T.now(),first:null};
    if($(".etskip",panel)) say_("");
    $("#etby").innerHTML=`Clip from <a href="https://www.youtube.com/watch?v=${clip.v}" target="_blank" rel="noopener">${esc(clip.by)}</a> on YouTube`;
    const go=()=>{ if(cur!==me||dead) return; P.loadVideoById({videoId:clip.v,startSeconds:clip.s}); };
    if(!navigator.onLine){ stopped("You're offline."); return; }
    if(ready) go(); else build().then(go,()=>{ if(cur===me) stopped("YouTube didn't load."); });
    const tick=()=>{
      if(cur!==me||dead) return; const now=T.now();
      if(ready && !me.ended){
        const st=P.getPlayerState(), t=P.getCurrentTime();
        const moving=st===1 && t!==me.t && t>clip.s-.7 && (me.began || t<clip.e-.3); me.t=t;
        if(moving){
          me.at=now; if(me.first==null) me.first=t;
          // A blocked player can say "playing" for a moment, so it counts as started only once time has moved on.
          if(!me.began && t-me.first>.06){ me.began=true; errs=0; noCaptions(); }
          if(me.began && (me.slow||me.tap)){ me.slow=me.tap=false; say_(""); }
        }
        if(me.began && !me.lined && t>=clip.line){ me.lined=true; if(h.line) h.line(); }
        if(me.began && t>=clip.e-.04){ me.ended=true; pause(); if(h.end) h.end(); }
        else if(!me.tap && now-me.at>(me.began?1500:3000) && (st===-1||st===5||st===2)) blocked();   // also when someone pauses the video by tapping it
      }
      if(!me.ended && !me.slow && now-me.at>=EAR_WAIT) slow();
      if(!me.ended) ticker=T.later(tick,50);
    };
    ticker=T.later(tick,50);
  }
  function offer(text,...btns){ say_(`${text} `); btns.forEach(([t,f])=>{ const b=document.createElement("button"); b.className="btn etskip"; b.textContent=t; b.onclick=f; $("#etmsg").append(b," "); }); }
  const tapBtn=me=>["▶ Tap to play",()=>{ if(cur!==me||!ready) return; me.began=false; me.first=me.t=null; me.at=T.now(); P.loadVideoById({videoId:me.clip.v,startSeconds:me.clip.s}); }];
  const skipBtn=me=>["Skip this clip",()=>{ if(cur===me) me.h.swap(""); }];
  function blocked(){ const me=cur; if(!me||me.tap||me.ended) return; me.tap=true; offer("Your browser wants a tap first.",tapBtn(me),...(me.slow?[skipBtn(me)]:[])); }
  function slow(){ const me=cur; if(!me) return; if(!navigator.onLine){ stopped("You're offline."); return; } me.slow=true;
    offer("Still loading: a slow connection, an ad, or your browser wants a tap.",tapBtn(me),skipBtn(me)); }
  function broke(){
    const me=cur; if(!me||me.ended) return; errs++; bad.push(me.clip.id);
    if(!navigator.onLine) stopped("You're offline.");
    else if(errs>=3) stopped("Three clips in a row wouldn't play.");
    else me.h.swap("That clip wouldn't play, so here is another.");
  }
  function stopped(why){
    halted=true; away=false; halt(); quiet(); keyHandler=null; wrap.hidden=true; count.textContent="";
    panel.innerHTML=`<div class="card etcard"><p class="scgoal">${esc(why)}</p><p class="muted scnote">The clips need YouTube. The hotel scene works without it.</p>
      <div class="brow"><button class="btn primary" id="etretry">Try again</button><a class="btn" href="#scene-hotel">Hotel scene</a></div></div>`;
    on("#etretry",()=>{ bad=[]; errs=0; halted=false; wrap.hidden=false; if(resume) resume(); else intro(); });
  }

  /* ---- start ---- */
  function intro(){
    halt(); quiet(); halted=false; run=q=resume=null; note=""; wrap.hidden=true; keyHandler=null; count.textContent="";
    const met=ids.every(p=>rec.met[p]);
    panel.innerHTML=`<div class="card etcard"><p class="scgoal">Real people ask three everyday questions. Tap what they're asking.</p>
      <p class="muted scnote">${met?"":"First you hear each one with its spelling and its sound. "}You get 10 seconds, then 6, 4 and 2 as you get faster. Slow is not wrong. If captions show up, turn them off in your YouTube settings.</p>
      <div class="brow"><button class="btn primary" id="etgo">Start</button>${met?`<button class="btn" id="etmeet">Hear the sounds first</button>`:""}</div>
      ${rec.out.length?`<p class="scnote muted">${rec.out.length} clip${rec.out.length>1?"s":""} dropped on this device. <button class="btn" id="etback">Bring back</button></p>`:""}</div>
      ${rec.last?`<div class="card etcard"><div class="eyebrow">Last run</div>${table(rec.last,rec.prev)}</div>`:""}`;
    on("#etgo",()=>begin(ids.filter(p=>!rec.met[p]))); on("#etmeet",()=>begin(ids));
    on("#etback",()=>{ rec.out=[]; keep(); intro(); });
    if(navigator.onLine) build().catch(()=>{});
  }
  function begin(meets){
    wrap.hidden=false; errs=0;
    run={order:null,i:0,log:[],used:{},avoid:{},owed:{},last:null,undo:null};
    meet(meets.slice());
  }

  /* ---- hear it with its spelling first ---- */
  function meet(list){
    if(!list.length){ if(!run.order){ run.order=L.order(ids,rec.lead,rec.order); rec.order=run.order.join(); rec.lead=[]; keep(); } ask(); return; }
    resume=()=>meet(list); q=null; const p=byId[list[0]], clip=L.pick(EAR_CLIPS,p.id,{out:outs(),avoid:run.last,used:run.used});
    if(!clip){ stopped(`No clip of ${p.ko} would play.`); return; }
    count.innerHTML=`<span class="muted">Hear it first</span>`;
    panel.innerHTML=`<div class="card etcard"><p class="etmean"><span class="ko">${esc(p.ko)}</span> ${esc(p.en)}</p>${sounds(p)}<p class="scnote">${esc(p.why)}</p>
      <p class="etmsg" id="etmsg">${esc(note)}</p><div class="brow"><button class="btn primary" id="etnext" disabled>${list.length>1?"Next sound":"Start the clock"}</button><button class="btn" id="etagain">▶ Again</button></div></div>`;
    note="";
    const h={end(){ const b=$("#etnext"); if(b) b.disabled=false; rec.met[p.id]=1; run.last=clip.id; keep(); }, swap(t){ note=t; run.last=clip.id; meet(list); }};
    on("#etnext",()=>{ if(rec.met[p.id]) meet(list.slice(1)); }); on("#etagain",()=>play(clip,h));
    keyHandler=null; play(clip,h);
  }

  /* ---- one question ---- */
  function ask(){
    if(run.i>=run.order.length){ finale(); return; }
    quiet(); resume=ask; const p=run.order[run.i], clip=L.pick(EAR_CLIPS,p,{out:outs(),avoid:run.avoid[p]||run.last,used:run.used});
    if(!clip){ stopped(`No clip of ${byId[p].ko} would play.`); return; }
    const me=q={p,clip,open:false,end:null,done:false,late:false,limit:limit(p),at:T.now(),before:JSON.stringify([rec.ladder,run.order,run.avoid,rec.lead,run.owed])};
    count.innerHTML=`<span class="muted">${run.i+1} / ${run.order.length}</span>`;
    drawAsk();
    play(clip,{line(){ if(q!==me) return; me.open=true; $$(".ettile",panel).forEach(b=>b.disabled=false); },
      end(){ if(q!==me||me.done) return; me.end=T.now(); clockTick(me); },
      swap(t){ if(q!==me) return; if(me.done){ resume(); return; } note=t; run.last=clip.id; ask(); }});
  }
  // Playing the same clip again is a favour, not the question: if it won't play, just say so.
  const lateOffer=me=>offer("Time's up. Slow is fine, take it now.",["▶ Hear it again",()=>again(me.clip)]);
  const again=clip=>play(clip,{end(){ if(q&&!q.done&&q.late) lateOffer(q); },swap(){ halt(); say_("That clip isn't loading now. Carry on without it."); }});
  const tiles=()=>`<div class="ettiles">${PH.map((x,i)=>`<button class="ettile" data-p="${x.id}" disabled><span class="kbd">${i+1}</span>${esc(x.en)}</button>`).join("")}</div>`;
  function drawAsk(){
    const hd=$("header"), under=wrap.getBoundingClientRect().top-(getComputedStyle(hd).position==="sticky"?hd.offsetHeight:0);
    if(under<0) scrollBy(0,under-8);
    const lone=playable(q.p).length<2;
    panel.innerHTML=`<div class="etclock" id="etclock"><div class="etbar"><i id="etfill"></i></div><b id="etnum">${q.limit} s</b></div>${tiles()}
      <p class="etmsg" id="etmsg">${esc(note)}</p>
      <div class="brow etfoot"><button class="btn" id="etbad"${lone?" disabled":""}>${lone?"Only clip left, can't drop":"Bad clip"}</button>${run.undo?`<button class="btn" id="etundo">Undo drop</button>`:""}</div>`;
    note="";
    $$(".ettile",panel).forEach(b=>b.onclick=()=>tap(b.dataset.p));
    on("#etbad",drop); on("#etundo",undo);
    keyHandler=e=>{ const b=$$(".ettile",panel)[+e.key-1]; if(b){ e.preventDefault(); if(!b.disabled) b.click(); } };
  }
  function clockTick(me){
    if(q!==me||me.done) return; const left=me.limit-(T.now()-me.end)/1000;
    $("#etfill").style.transform=`scaleX(${Math.max(left/me.limit,0)})`; $("#etnum").textContent=left>0?`${Math.ceil(left)} s`:"0 s";
    if(left<0){ if(!me.late){ me.late=true; $("#etclock").classList.add("out"); lateOffer(me); } return; }
    later(50,()=>clockTick(me));
  }
  function tap(p){
    const me=q; if(!me||!me.open||me.done) return; me.done=true; quiet();
    // Answered: whatever happens now (a hidden tab, a lost connection), the next stop is the next question.
    const next=resume=()=>{ if(q===me){ run.i++; ask(); } };
    const s=me.end==null?0:Math.max(0,(T.now()-me.end)/1000), right=p===me.p, r=L.judge(right,s,me.limit);
    rec.ladder[me.p]=L.climb(ladder(me.p),r); run.log.push({p:me.p,r,secs:s,clip:me.clip.id});
    run.used[me.clip.id]=(run.used[me.clip.id]||0)+1; run.last=me.clip.id; run.avoid[me.p]=null; run.undo=null; delete run.owed[me.p];
    const at=k=>$(`[data-p="${k}"]`,panel); $$(".ettile",panel).forEach(b=>b.disabled=true); $$("#etundo",panel).forEach(b=>b.remove());
    at(me.p).classList.add("ok");
    if(right){
      keep(); say_(`<b>${r==="slow"?"Right, slowly":"Right"}</b> ${secs(s)}`);
      const rest=me.end==null && cur ? Math.max(0,me.clip.e-(cur.t||me.clip.e))*1000+250 : 0;   // let the clip finish
      later(Math.max(900,Math.min(rest,3000)),next);
      return;
    }
    at(p).classList.add("no"); run.avoid[me.p]=me.clip.id;
    const o=L.comeBack(run.order,run.i,run.owed); if(o){ run.order=o; run.owed[me.p]=run.i+3; } else if(!rec.lead.includes(me.p)) rec.lead.push(me.p);
    keep(); halt(); card(me,byId[p],next);
  }
  // A miss teaches the sound. It stays until tapped.
  function card(me,said,next){
    const p=byId[me.p], lone=playable(me.p).length<2, foot=$(".etfoot",panel);
    say_(""); foot.outerHTML=`<div class="card etcard etmiss" id="etcard"><p class="etmean"><span class="ko">${esc(p.ko)}</span> ${esc(p.en)}</p>${sounds(p)}
      <p class="scnote">${esc(p.why)} <span class="muted">You tapped “${esc(said.en)}”</span></p>
      <div class="brow"><button class="btn primary" id="etnext">Got it, next</button><button class="btn" id="etagain">▶ Same clip</button><button class="btn" id="etbad"${lone?" disabled":""}>${lone?"Only clip left, can't drop":"Bad clip"}</button></div></div>`;
    on("#etnext",()=>{ halt(); next(); }); on("#etagain",()=>again(me.clip)); on("#etbad",drop);
    keyHandler=e=>{ if(e.key==="Enter" && document.activeElement===document.body) $("#etnext").click(); else if(e.key.toLowerCase()==="r") $("#etagain").click(); };
    $("#etcard").scrollIntoView({block:"nearest"});
  }
  // Drops the clip for good on this device. The question is asked again with another clip and does not count, even after a miss.
  function drop(){
    const me=q; if(!me||T.now()-me.at<400||playable(me.p).length<2) return; halt(); quiet();   // the 400 ms stops a double tap from dropping two
    if(me.done){ [rec.ladder,run.order,run.avoid,rec.lead,run.owed]=JSON.parse(me.before); run.log.pop(); run.used[me.clip.id]--; }
    rec.out.push(me.clip.id); run.undo=me.clip.id; run.last=me.clip.id; keep(); note="Clip dropped. This one doesn't count."; ask();
  }
  function undo(){ rec.out=rec.out.filter(x=>x!==run.undo); run.undo=null; keep(); const b=$("#etundo"); if(b) b.remove(); say_("Clip is back."); const d=$("#etbad"); d.disabled=false; d.textContent="Bad clip"; }

  /* ---- both together, in the device's voice ---- */
  function finale(){
    halt(); quiet(); q=null; resume=finale; wrap.hidden=true; const F=EAR_FINALE;
    if(!("speechSynthesis" in window) || !koVoices.length){ finish("No Korean voice on this device, so the last question was skipped."); return; }
    const speak=()=>{ stopPlay(); const u=utter(F.ko,0); speechSynthesis.speak(u); };
    count.innerHTML=`<span class="muted">Last one</span>`;
    panel.innerHTML=`<div class="card etcard"><p class="scgoal">This one joins two of them. Tap either one.</p><div class="brow"><button class="btn" id="etagain">▶ Again</button><span class="muted">computer voice</span></div></div>
      ${tiles()}<div id="etend"></div>`;
    on("#etagain",speak); const bs=$$(".ettile",panel); bs.forEach(b=>{ b.disabled=false; b.onclick=()=>{
      const good=F.either.includes(b.dataset.p); bs.forEach(x=>{ x.disabled=true; if(F.either.includes(x.dataset.p)) x.classList.add("ok"); }); if(!good) b.classList.add("no");
      $("#etend").innerHTML=`<div class="card etcard"><p class="etmean"><span class="ko">${esc(F.ko)}</span> ${esc(F.en)}</p>${sounds(F)}<p class="scnote">${F.either.map(k=>`<span class="ko">${esc(byId[k].ko)}</span> ${esc(byId[k].en)}`).join(" + ")}</p>
        <div class="brow"><button class="btn primary" id="etnext">See your times</button></div></div>`;
      on("#etnext",()=>finish("")); $("#etend").scrollIntoView({block:"nearest"});
      keyHandler=e=>{ if(e.key==="Enter" && document.activeElement===document.body) finish(""); };
    }; });
    keyHandler=e=>{ const b=bs[+e.key-1]; if(b && !b.disabled) b.click(); else if(e.key.toLowerCase()==="r") speak(); };
    speak();
  }

  /* ---- your times ---- */
  const table=(now,was)=>`<table class="ettable"><thead><tr><th></th><th>Time</th><th>Before</th><th>In time</th><th>Slow</th><th>Missed</th><th>Limit</th></tr></thead><tbody>
    ${PH.map(p=>{ const a=now[p.id]||{}, b=was&&was[p.id]; return `<tr><th><span class="ko">${esc(p.ko)}</span></th><td><b>${secs(a.med)}</b></td><td>${b?secs(b.med):"–"}</td><td>${a.in||0}</td><td>${a.slow||0}</td><td>${a.miss||0}</td><td>${limit(p.id)} s</td></tr>`; }).join("")}</tbody></table>
    <p class="muted scnote">Time is the middle one of your right answers, counted from the end of the clip.${was?"":" No earlier run yet."}</p>`;
  function finish(why){
    stopPlay(); q=null; resume=null; wrap.hidden=true; count.textContent="";
    rec.prev=rec.last; rec.last=L.sum(run.log,ids); keep();
    const worst=ids.slice().sort((a,b)=>rec.last[b].miss-rec.last[a].miss)[0], miss=rec.last[worst].miss>0, low=ids.slice().sort((a,b)=>limit(b)-limit(a))[0];
    panel.innerHTML=`<div class="card etcard"><div class="eyebrow">Run done</div>${why?`<p class="scnote">${esc(why)}</p>`:""}${table(rec.last,rec.prev)}
      <p class="scgoal">${miss?`Next: hear <span class="ko">${esc(byId[worst].ko)}</span> with its sound, then go again.`:`Next: go again. <span class="ko">${esc(byId[low].ko)}</span> starts at ${limit(low)} seconds.`}</p>
      <div class="brow"><button class="btn primary" id="etgo">${miss?"Hear it, then go again":"Go again"}</button><a class="btn" href="#home">Done for now</a></div></div>`;
    on("#etgo",()=>begin(miss?[worst]:[])); keyHandler=null;
  }

  // Leaving the page ends it. A hidden tab (another app, a locked phone) only pauses: the open question is asked again on return.
  // Hidden right after an answer, it goes on to the next question on return. An open miss card just stays.
  const back=()=>{ if(!dead && document.visibilityState==="visible" && away){ away=false; if(resume) resume(); } };
  document.addEventListener("visibilitychange",back);
  leaveHook=()=>{
    if(document.visibilityState==="hidden"){ if(halted) return; if($("#etcard")) halt(); else if(q||(cur&&!cur.ended)){ away=true; quiet(); halt(); } return; }
    dead=true; quiet(); halt(); document.removeEventListener("visibilitychange",back); try{ if(P) P.destroy(); }catch(e){}
  };
  intro();
  // For the click-through test.
  window.__ear=()=>({q:q&&{...q}, run:run&&{...run, order:run.order&&run.order.slice()}, clip:cur&&cur.clip.id, rec});
}
