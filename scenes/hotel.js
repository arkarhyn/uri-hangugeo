"use strict";
/* ---- Scene drill: a hotel stay ----
   The panel is one fixed layout, so each thing is always in the same place. build() makes a new run:
   room numbers, times, the number of keys and the problem change every time.
   Korean lines come from the hotel topic (lessons/u5-06-hotel.js) wherever it has one.
   Step kinds (scene.js runs them):
     tap  a staff line plays (or keep:true, the last one still counts) and you tap t. now(V) changes the panel first, then(V) after.
     say  you say it out loud, check, and rate yourself.
   Staff lines are kept apart from yours, so a second person can take the staff's part later. */
SCENES.hotel = {
  id:"hotel", lesson:"hotel", ko:"호텔에서", title:"Hotel stay",
  blurb:"Hear the staff, tap the right thing. Something goes wrong on the way.",
  // What the panel looks like when everything is fine.
  fresh:()=>({at:"desk", floor:1, open:0, temp:23, ac:true, towels:2, bag:true, keys:0, clocks:["7:00","9:30","10:00","10:30"]}),
  build(){
    const floors=shuffle([3,4,5,6,7,8,9]), room=f=>({f, n:rand(1,8)}), A=room(floors[0]), B=room(floors[1]);
    const no=r=>r.f*100+r.n, koNo=r=>`${sino(no(r))} 호`, koFl=f=>`${sino(f)} 층`;
    const CL=["","한","두","세"], keys=rand(1,3), hot=Math.random()<.5;
    const from=pick([6,7]), to=pick(["9:30","10:00","10:30"]), back=rand(4,7);
    const clocks=[`${from}:00`,"9:30","10:00","10:30"];
    const steps=[
      {k:"say", id:"reserve", line:["어서 오세요.","Welcome."], goal:"Tell the front desk you have a reservation.", ko:"안녕하세요. 예약했어요.", en:"Hello. I have a reservation."},
      {k:"tap", id:"passport", line:["네, 확인할게요. 여권 보여 주시겠어요?","Yes, I'll check. May I see your passport?"], goal:"Do what the staff member asks.", t:"passport", clue:"보여 주시겠어요? asks you to show something. The word just before it says what."},
      {k:"tap", id:"keys", line:[`감사합니다. 카드키 ${CL[keys]} 개 드릴게요.`,`Thank you. Here ${keys===1?"is one card key":`are ${keys===2?"two":"three"} card keys`}.`], goal:"Take what you're given.", t:"keys"+keys, clue:"Listen for the number right before 개.", then:V=>{ V.keys=keys; }},
      {k:"tap", id:"floor", line:[`${koFl(A.f)}, ${koNo(A)}예요. 엘리베이터는 저쪽이에요.`,`Floor ${A.f}, room ${no(A)}. The elevator is over there.`], goal:"Go to your room.", t:"el"+A.f, clue:"Take the elevator first. The floor is the number before 층.", then:V=>{ V.floor=A.f; V.at="hall"; }},
      {k:"tap", id:"room", keep:true, goal:"Now find your door.", t:"door"+A.n, clue:"The room is the number before 호. Its last digit picks the door.", then:V=>{ V.open=A.n; V.at="room"; }},
      {k:"tap", id:"notice", goal:"You're in the room. Look around before you unpack.", t:"phone", wait:10000,
        now:V=>{ if(hot){ V.ac=false; V.temp=31; } else V.towels=0; },
        clue:"Compare the room with how it was at the start. Who could help, and how do you reach them?",
        soft:hot?{ac:"You found it. It won't come back on, so get some help."}:{towels:"You found it. None left, so get some help."}},
      hot
      ? {k:"say", id:"broken", line:["프런트입니다.","Front desk."], goal:`You're in room ${no(A)}. Say your room number and what's wrong.`, ko:`여기 ${koNo(A)}예요. 에어컨이 고장 났어요.`, en:`This is room ${no(A)}. The air conditioner is broken.`}
      : {k:"say", id:"towels", line:["프런트입니다.","Front desk."], goal:`You're in room ${no(A)}. Say your room number and what you need.`, ko:`여기 ${koNo(A)}예요. 수건이 없어요. 수건 좀 주세요.`, en:`This is room ${no(A)}. There are no towels. Some towels, please.`},
      {k:"tap", id:"newfloor", line:[`죄송합니다. 다른 방으로 바꿔 드릴게요. ${koFl(B.f)}, ${koNo(B)}예요.`,`I'm sorry. I'll move you to another room. Floor ${B.f}, room ${no(B)}.`], goal:"Do what the front desk says.", t:"el"+B.f, clue:"You're moving. The new floor is the number before 층.", then:V=>{ V.floor=B.f; V.open=0; V.at="hall"; V.ac=true; V.temp=23; V.towels=2; }},
      {k:"tap", id:"newroom", keep:true, goal:"Find the new door.", t:"door"+B.n, clue:"The room is the number before 호. Its last digit picks the door.", then:V=>{ V.open=B.n; V.at="room"; }},
      {k:"say", id:"askbf", goal:"You want to sleep in. Ask the front desk how late breakfast runs.", ko:"조식은 몇 시까지예요?", en:"Until what time is breakfast?"},
      {k:"tap", id:"bftime", line:[`${nativeA(from)} 시부터 ${this.koTime(to)}까지예요.`,`From ${from}:00 to ${to}.`], goal:"Tap the latest you can still eat.", t:"clock"+clocks.indexOf(to), clue:"부터 is from, 까지 is until. 반 adds half an hour."},
      {k:"tap", id:"bffloor", line:["조식은 일 층이에요.","Breakfast is on the first floor."], goal:"It's morning. Go and eat.", t:"el1", clue:"The floor is the number before 층.", then:V=>{ V.floor=1; V.open=0; V.at="desk"; }},
      {k:"say", id:"askbag", goal:"You've checked out, but your flight is tonight. Ask if you can leave your bags.", ko:"짐 맡길 수 있어요?", en:"Can I leave my bags?"},
      {k:"tap", id:"bag", line:["네, 맡아 드릴게요.","Yes, we'll keep them for you."], goal:"Do the next thing.", t:"bag", clue:"맡아 드릴게요 means they will look after something for you. Hand it over.", then:V=>{ V.bag=false; }},
      {k:"say", id:"back", line:["몇 시쯤 찾으러 오세요?","About what time will you come to pick them up?"], goal:`Say you'll be back by ${back}:00.`, ko:`${nativeA(back)} 시까지 올게요.`, en:`I'll be back by ${back}.`}
    ];
    // Towels are brought up, so there's no new room: you just open your own door.
    if(!hot){
      const i=steps.findIndex(s=>s.id==="newfloor");
      steps.splice(i,2,{k:"tap", id:"letin", line:["네, 바로 갈게요.","Yes, I'll come right away."], goal:"Be ready for what happens next.", now:V=>{ V.open=0; }, t:"door"+A.n, clue:"바로 갈게요: they're on their way to you. Open your door.", then:V=>{ V.open=A.n; V.towels=2; }});
    }
    return {steps, clocks};
  },
  koTime:t=>{ const [h,m]=t.split(":"); return `${nativeA(+h)} 시${m==="30"?" 반":""}`; },
  // What a thing is called: shown and spoken in Look around, and after a wrong tap.
  name(o,V){
    const N={passport:["여권","passport"], wallet:["지갑","wallet"], mobile:["휴대폰","your phone"], bag:["짐","luggage"], staff:["직원","staff member"],
      ac:["에어컨","air conditioner"], towels:["수건","towels"], phone:["전화","room phone"], bed:["침대","bed"], tv:["티브이","TV"]};
    if(N[o]) return N[o];
    const n=+o.replace(/\D/g,"");
    if(o.startsWith("keys")) return [`카드키 ${["","한","두","세"][n]} 개`,`${n} card key${n===1?"":"s"}`];
    if(o.startsWith("el")) return [`${sino(n)} 층`,`floor ${n}`];
    if(o.startsWith("door")) return V.floor>1 ? [`${sino(V.floor*100+n)} 호`,`room ${V.floor*100+n}`] : ["문","door"];
    if(o.startsWith("clock")) return [this.koTime(V.clocks[n]), V.clocks[n]];
    return ["",""];
  },
  panel(V){
    const S=(vb,d)=>`<svg viewBox="0 0 ${vb}" aria-hidden="true">${d}</svg>`;
    const o=(id,html,cls)=>`<button type="button" class="sco ${cls||""}" data-o="${id}" aria-label="${esc(this.name(id,V).join(", "))}">${html}</button>`;
    const key='<rect x="0" y="0" width="22" height="32" rx="3"/><path d="M4 7h14"/>';
    const keys=n=>S("60 44", Array.from({length:n},(_,i)=>`<g transform="translate(${(60-22-(n-1)*12)/2+i*12},6)" class="solid">${key}</g>`).join(""));
    const towel='<path class="solid" d="M0 0h16v26H0z"/><path d="M0 20h16"/>';
    const zone=(id,cls,html)=>`<div class="scz z-${id}${V.at===id?" here":""} ${cls||""}">${html}</div>`;
    return zone("desk","",`
        <div class="scclocks">${V.clocks.map((c,i)=>o("clock"+i,`<b>${c}</b>`,"clk")).join("")}</div>
        ${o("staff",S("80 60",'<circle cx="40" cy="18" r="11"/><path d="M16 58c0-16 10-24 24-24s24 8 24 24"/><path d="M36 38l4 6 4-6"/>'),"staff")}
        <div class="scdesk">${[1,2,3].map(n=>V.keys===n?`<span class="sco gone"></span>`:o("keys"+n,keys(n))).join("")}</div>`)
      + zone("lift","",`<div class="scfloor" aria-hidden="true">${V.floor}</div><div class="scbtns">${[7,8,9,4,5,6,1,2,3].map(n=>o("el"+n,`<b>${n}</b>`,"round"+(V.floor===n?" lit":""))).join("")}</div>`)
      + zone("hall","",`<div class="scdoors">${[1,2,3,4,5,6,7,8].map(n=>o("door"+n,`<b>${V.floor>1?V.floor*100+n:""}</b><i></i>`,"door"+(V.open===n?" open":""))).join("")}</div>`)
      + zone("room","",`
        ${o("ac",S("120 50",`<rect x="6" y="6" width="108" height="26" rx="4"/><path d="M14 25h92"/><circle class="${V.ac?"on":"off"}" cx="102" cy="14" r="3.5"/>${V.ac?'<path class="air" d="M30 38c4 4-4 6 0 10M60 38c4 4-4 6 0 10M90 38c4 4-4 6 0 10"/>':""}`)+`<b class="temp${V.ac?"":" hot"}">${V.temp}°</b>`,"ac")}
        ${o("towels",S("70 50",`<path d="M4 8h62M8 4v8M62 4v8"/>${V.towels?`<g transform="translate(14,8)">${towel}</g><g transform="translate(40,8)">${towel}</g>`:""}`))}
        ${o("tv",S("70 50",'<rect x="6" y="6" width="58" height="34" rx="2"/><path d="M26 46h18"/>'))}
        ${o("bed",S("90 50",'<path d="M6 8v36M84 28v16M6 38h78V28H6"/><rect x="10" y="18" width="20" height="10" rx="3"/>'))}
        ${o("phone",S("70 50",'<path d="M12 44l5-20h36l5 20z"/><path d="M8 20c0-12 54-12 54 0v5H50v-6H20v6H8z"/><circle cx="35" cy="34" r="5"/>'))}`)
      + zone("mine","",`
        ${o("passport",S("50 50",'<rect x="10" y="4" width="30" height="42" rx="3"/><circle cx="25" cy="20" r="7"/><path d="M18 20h14M25 13v14M17 36h16"/>'))}
        ${o("wallet",S("60 50",'<rect x="6" y="12" width="48" height="30" rx="4"/><path d="M6 19h48"/><rect x="40" y="25" width="14" height="9" rx="2"/>'))}
        ${o("mobile",S("50 50",'<rect x="14" y="3" width="22" height="44" rx="4"/><path d="M22 42h6"/>'))}
        ${V.bag?o("bag",S("50 50",'<rect x="9" y="15" width="32" height="28" rx="4"/><path d="M18 15V5h14v10M17 15v28M33 15v28"/><circle cx="16" cy="46" r="2"/><circle cx="34" cy="46" r="2"/>')):`<span class="sco gone"></span>`}`);
  }
};
