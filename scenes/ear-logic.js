"use strict";
/* ---- "Catch it": the rules, with no page in them ----
   The clock, the order of a run, which clip plays and the end numbers. tools/ear-test.mjs loads this file in Node. */
const EarLogic=(()=>{
  const STEPS=[10,6,4,2], EACH=4;                 // seconds to answer; questions per phrase in a run
  const mix=(a,rnd)=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const fresh=()=>({step:0, streak:0});
  // result: "in" (right, in time), "slow" (right, after the clock) or "miss" (wrong at any moment).
  function climb(l,result){
    let {step,streak}=l||fresh();
    if(result==="in"){ streak++; if(streak>=2){ step=Math.min(step+1,STEPS.length-1); streak=0; } }
    else{ streak=0; if(result==="miss") step=Math.max(step-1,0); }
    return {step,streak};
  }
  const judge=(right,secs,limit)=>!right?"miss":secs<=limit?"in":"slow";
  // Never the same phrase more than twice in a row.
  const calm=o=>o.every((p,i)=>i<2 || p!==o[i-1] || p!==o[i-2]);
  // At most 3 of the last 6 are one phrase. Otherwise two misses in a row can leave no order that brings both back in time.
  const even=o=>{ const t=o.slice(-6); return t.every(p=>t.filter(x=>x===p).length<=3); };
  // lead: phrases missed too late last time, asked first. last: the previous run's order, so this one differs.
  function order(ids, lead, last, rnd=Math.random){
    lead=(lead||[]).filter(p=>ids.includes(p));
    const pool=ids.flatMap(p=>Array(EACH).fill(p));
    lead.forEach(p=>pool.splice(pool.indexOf(p),1));
    for(;;){ const o=lead.concat(mix(pool,rnd)); if(calm(o) && even(o) && o.join()!==(last||"")) return o; }
  }
  // After a miss at i, brings the phrase back within the next 3 questions by moving the rest around.
  // Counts stay the same. Returns null when there is no room, and then the phrase leads the next run.
  // owed: {phrase: last index it may come back at} from earlier misses, which must still hold.
  function comeBack(o, i, owed={}, rnd=Math.random){
    const p=o[i], due=Object.entries({...owed,[p]:i+3}), fits=x=>calm(x) && even(x) && due.every(([k,by])=>x.slice(i+1,by+1).includes(k));
    if(fits(o)) return o.slice();
    if(!o.slice(i+1).includes(p)) return null;
    const from=o.map((x,k)=>k>i+3 && x===p ? k : -1).filter(k=>k>0);
    const swaps=mix(from.flatMap(k=>[i+2,i+3,i+1].map(j=>[j,k])),rnd);
    for(const [j,k] of swaps){ const x=o.slice(); [x[j],x[k]]=[x[k],x[j]]; if(fits(x)) return x; }
    for(let n=0;n<3000;n++){ const x=o.slice(0,i+1).concat(mix(o.slice(i+1),rnd)); if(fits(x)) return x; }
    return null;
  }
  // The least played clip of a phrase this run, never the one in avoid while another is left.
  function pick(clips, p, {out=[], avoid=null, used={}, rnd=Math.random}={}){
    let c=clips.filter(x=>x.p===p && !out.includes(x.id)); if(!c.length) return null;
    if(c.length>1) c=c.filter(x=>x.id!==avoid);
    const least=Math.min(...c.map(x=>used[x.id]||0)); c=c.filter(x=>(used[x.id]||0)===least);
    return c[Math.floor(rnd()*c.length)];
  }
  const median=a=>{ if(!a.length) return null; a=a.slice().sort((x,y)=>x-y); const m=a.length>>1; return a.length%2?a[m]:(a[m-1]+a[m])/2; };
  // log: [{p, r:"in"|"slow"|"miss", secs}]
  const sum=(log,ids)=>Object.fromEntries(ids.map(p=>{ const q=log.filter(x=>x.p===p), n=r=>q.filter(x=>x.r===r).length;
    return [p,{med:median(q.filter(x=>x.r!=="miss").map(x=>x.secs)), in:n("in"), slow:n("slow"), miss:n("miss")}]; }));
  return {STEPS, EACH, fresh, climb, judge, calm, order, comeBack, pick, median, sum};
})();
if(typeof module!=="undefined") module.exports=EarLogic;
