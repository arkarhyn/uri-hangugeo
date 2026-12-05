"use strict";
LESSONS.push({
  id:"counting", ko:"몇 개예요", title:"Counting things",
  blurb:"Native numbers with counters, the shortened forms 한, 두, 세, 네, 스무, plus time and age.",
  src:["L10","L11"],
  goals:["Put noun, number and counter in the right order","Use the shortened native forms","Pick the right counter","Tell the time and say ages"],
  slides:[
    {h:"Noun + number + counter", p:"Korean counts with a counter word after the number. The noun comes first.",
     ex:[["사과 [세 개]","three apples"],["학생 [두 명]","two students"],["고양이 [한 마리]","one cat"]]},
    {h:"Native numbers shrink before a counter", p:"Only five numbers change: 1, 2, 3, 4 and 20. In bigger numbers, only the last part changes.",
     t:[["Number","Counting","Before a counter"],["1","하나","한"],["2","둘","두"],["3","셋","세"],["4","넷","네"],["20","스물","스무"]],
     ex:[["[스무] 살","20 years old"],["스물[한] 살","21 years old"],["열[두] 명","12 people"]]},
    {h:"Counters that take native numbers", p:"These are the ones you'll hear daily.",
     t:[["Counter","For","Example"],["개","things in general","가방 두 개"],["명","people","친구 세 명"],["분","people (honorific)","손님 네 분"],["마리","animals","강아지 한 마리"],["권","books","책 다섯 권"],["잔","cups, glasses","커피 두 잔"],["병","bottles","물 한 병"],["장","flat things: paper, tickets, photos","표 세 장"],["대","cars, machines","차 한 대"],["살","age","서른 살"],["번","times","두 번"]]},
    {h:"Counters that take Sino numbers", p:"Money, minutes, floors, numbered things and dates use Sino numbers.",
     t:[["Counter","For","Example"],["원","won","오천 원"],["분","minutes","삼십 분"],["층","floors","이 층"],["번","number #","삼 번 버스"],["년 · 월 · 일","year · month · day","이천이십육 년"],["인분","servings","삼겹살 이 인분"]],
     note:"분 has two meanings. 세 분 (native) is three people, said politely. 삼 분 (Sino) is three minutes."},
    {h:"Asking how many: 몇", p:"몇 + counter asks \"how many\" or \"what number\".",
     ex:[["[몇 개]예요?","How many (things)?"],["[몇 살]이에요?","How old are you?"],["[몇 시]예요?","What time is it?"],["[몇 분]이세요? — 두 명이에요.","How many in your party? — Two."]]},
    {h:"Telling time", p:"Hours use native numbers with 시. Minutes use Sino numbers with 분. 반 means half past. 오전 is a.m., 오후 is p.m. For duration, use 시간.",
     ex:[["세 시 십오 분","3:15"],["열두 시 [반]","12:30"],["오후 두 시","2 p.m."],["두 [시간]","two hours (duration)"]]},
    {h:"At the café or shop", p:"Item + number + counter + 주세요 is all you need to order.",
     ex:[["아메리카노 두 잔 주세요.","Two Americanos, please."],["물 한 병 주세요.","A bottle of water, please."],["표 세 장 주세요.","Three tickets, please."],["이거 얼마예요? — 오천 원이에요.","How much is this? — It's 5,000 won."]]},
    {h:"The same in 반말", p:"The counting stays the same. Only the ending changes: drop 요, and 이에요 / 예요 become 이야 / 야.",
     t:[["해요","반말","Meaning"],["두 마리 있어요","두 마리 있어[x:요]","there are two (animals)"],["스무 살이에요","스무 살[c:이야]","I'm twenty"],["몇 살이에요?","몇 살[c:이야]?","how old are you?"],["지금 몇 시예요?","지금 몇 시[c:야]?","what time is it now?"],["커피 두 잔 마셔요","커피 두 잔 마셔[x:요]","I drink two cups of coffee"]],
     ex:[["고양이가 두 마리 있[어].","There are two cats."],["지금 몇 시[c:야]?","What time is it now?"]],
     note:"See also: the casual speech lesson (반말) covers 반말 in full."}
  ],
  vocab:[["개","counter: things"],["명","counter: people"],["분","counter: people (honorific)"],["마리","counter: animals"],["권","counter: books"],["잔","counter: cups"],["병","counter: bottles"],["장","counter: flat things"],["대","counter: vehicles, machines"],["살","years old"],["번","times"],["시","o'clock"],["시간","hours (duration)"],["반","half"],["주세요","please give me"],["얼마예요?","how much is it?"]],
  ex:[
    {k:"mc",q:"\"three cats\"",c:["고양이 세 마리","고양이 셋 마리","고양이 삼 마리","세 고양이 마리"],why:"Noun, then the shortened native number (세), then the counter (마리)."},
    {k:"mc",q:"\"Two cups of coffee, please.\"",c:["커피 두 잔 주세요.","커피 둘 잔 주세요.","커피 이 잔 주세요.","커피 두 병 주세요."],why:"둘 shortens to 두 before a counter, and cups are 잔."},
    {k:"mc",q:"\"I'm 20 years old.\"",c:["스무 살이에요.","스물 살이에요.","이십 살이에요.","스무 명이에요."],why:"스물 shortens to 스무 before a counter."},
    {k:"mc",q:"21 years old",c:["스물한 살","스무한 살","스물하나 살","이십일 살"],why:"Only the last part shortens: 스물 + 한."},
    {k:"mc",q:"4:30",c:["네 시 삼십 분","사 시 삼십 분","네 시 서른 분","넷 시 삼십 분"],why:"Native hours (네 시), Sino minutes (삼십 분). 네 시 반 also works."},
    {k:"mc",q:"\"two hours\" (how long)",c:["두 시간","두 시","이 시간","둘 시간"],why:"Duration is 시간. 두 시 means two o'clock."},
    {k:"mc",q:"The counter for books",c:["권","장","마리","대"],why:"Books are 권."},
    {k:"mc",q:"The counter for cars",c:["대","개","권","병"],why:"Vehicles and machines are 대."},
    {k:"mc",q:"A restaurant host asks how many are in your party:",c:["몇 분이세요?","몇 개예요?","몇 살이세요?","몇 시예요?"],why:"분 is the polite counter for people."},
    {k:"mc",q:"What does 세 분 mean?",c:["three people (polite)","three minutes","three o'clock","three times"],why:"Native 세 + 분 counts people politely. Three minutes would be 삼 분."},
    {k:"mc",q:"\"Three tickets, please.\"",c:["표 세 장 주세요.","표 세 권 주세요.","표 삼 장 주세요.","표 셋 장 주세요."],why:"Tickets are flat, so 장, with native 세."},
    {k:"mc",q:"\"five students\"",c:["학생 다섯 명","학생 오 명","다섯 학생 명","학생 다섯 마리"],why:"People take 명 with native numbers."},
    {k:"build",q:"Two bottles of water, please.",ok:["물 두 병 주세요"],x:["둘"]},
    {k:"wrong",q:"Which sentence is wrong?",c:["고양이 둘 마리가 있어요.","학생이 다섯 명 있어요.","커피 한 잔 주세요.","책 세 권 있어요."],fix:"고양이 [두 마리]가 있어요.",why:"둘 shortens to 두 before a counter: 두 마리."},
    {k:"fix",q:"물 일 병 주세요.",c:["물 한 병 주세요.","물 하나 병 주세요.","물 병 한 주세요.","한 물 병 주세요."],why:"Bottles take a native number that shortens before the counter: [s:한] 병."}
  ],
  poolN:2,
  pool:[
    {k:"wrong",q:"Which sentence is wrong?",c:["지금 이 시 십 분이에요.","지금 한 시 반이에요.","지금 네 시 삼십 분이에요.","지금 열 시예요."],fix:"지금 [두] 시 십 분이에요.",why:"Hours take native numbers, so 2 o'clock is 두 시, not 이 시."},
    {k:"fix",q:"우리 회사에 사람이 스물 명 있어요.",c:["우리 회사에 사람이 스무 명 있어요.","우리 회사에 사람이 스무 마리 있어요.","우리 회사에 사람이 명 스무 있어요.","우리 회사에 스무 사람 명이 있어요."],why:"스물 shortens to 스무 before a counter: [s:스무] 명."}
  ],
  say:[
    {en:"I have one bag.", ko:"가방이 [한 개] 있어요.", ban:"가방이 [한 개] 있어.", hint:"1 shortens before a counter"},
    {en:"There are three students.", ko:"학생이 [세 명] 있어요.", ban:"학생이 [세 명] 있어.", hint:"people = 명"},
    {en:"I'm twenty.", ko:"[스무 살]이에요.", ban:"[스무 살]이야.", hint:"age = 살, and 20 shortens"},
    {en:"How old are you? (to someone your age)", ko:"[몇 살]이에요?", ban:"[몇 살]이야?", hint:"몇 + counter", note:"To someone older, ask 몇 살이세요? or, more politely, 연세가 어떻게 되세요?"},
    {en:"What time is it now?", ko:"지금 [몇 시]예요?", ban:"지금 [몇 시]야?"},
    {en:"It's 3:15.", ko:"[세 시 십오 분]이에요.", ban:"[세 시 십오 분]이야.", hint:"hours native, minutes Sino"},
    {en:"I drink two cups of coffee every day.", ko:"매일 커피를 [두 잔] 마셔요.", ban:"매일 커피를 [두 잔] 마셔.", hint:"cups = 잔"},
    {en:"At home there are two cats and one dog.", ko:"집에 고양이가 [두 마리], 강아지가 [한 마리] 있어요.", ban:"집에 고양이가 [두 마리], 강아지가 [한 마리] 있어.", hint:"animals = 마리"}
  ],
  dlg:{
    scene:"지은 is having friends over on Saturday, and 민수 helps her get ready. They're friends the same age, so it's 반말 the whole way.",
    cast:[["민수","ban"],["지은","ban"]],
    lines:[
      ["민수","지은아, 토요일에 친구 [몇 명] 와?","Jieun, how many friends are coming on Saturday?"],
      ["지은","친구? 음... [네 명] 와.","Friends? Hmm... four are coming."],
      ["민수","[네 명]? 의자는 [몇 개] 있어?","Four? How many chairs do you have?"],
      ["지은","의자? 하나, 둘... [세 개]만 있어.","Chairs? One, two... only three."],
      ["민수","아, 우리 집에 [두 개] 있어. 근데 주스는 있어?","Oh, I've got two at my place. Is there juice, though?"],
      ["지은","응, 주스는 [세 병] 있어. 근데 물은 없어.","Yeah, there are three bottles of juice. No water, though."],
      ["민수","그럼 물 [네 병]은 내가 사.","Then I'll get four bottles of water."],
      ["지은","오, 좋아. 토요일 [다섯 시]에 와.","Oh, great. Come at five on Saturday."],
      ["민수","[다섯 시]? 응, 좋아.","Five? Yeah, sounds good."]
    ],
    clean:[
      ["민수","지은아, 토요일에 친구가 [몇 명] 와?","Jieun, how many friends are coming on Saturday?"],
      ["지은","친구가 [네 명] 와.","Four friends are coming."],
      ["민수","집에 의자가 [몇 개] 있어?","How many chairs are there at your house?"],
      ["지은","집에 의자가 [세 개]만 있어.","There are only three chairs at my house."],
      ["민수","우리 집에 의자가 [두 개] 있어. 그런데 주스는 있어?","There are two chairs at my house. By the way, is there juice?"],
      ["지은","응, 주스는 [세 병] 있어. 그런데 물은 없어.","Yes, there are three bottles of juice. But there is no water."],
      ["민수","그럼 물 [네 병]은 내가 사.","Then I'll buy four bottles of water."],
      ["지은","좋아. 토요일 [다섯 시]에 우리 집에 와.","Good. Come to my house at five on Saturday."],
      ["민수","응, 좋아.","Yes, sounds good."]
    ],
    q:[
      {q:"How many friends are coming?", c:["4","3","2","5"], why:"친구? 음... 네 명 와: four friends are coming.", cwhy:"친구가 네 명 와: four friends are coming."},
      {q:"What will Minsu buy?", c:["Four bottles of water","Three bottles of juice","Two bottles of water","Two chairs"], why:"물 네 병은 내가 사: I'll get four bottles of water.", cwhy:"물 네 병은 내가 사: I'll buy four bottles of water."},
      {q:"What time should Minsu come?", c:["5:00","4:00","3:00","2:00"], why:"토요일 다섯 시에 와: come at five on Saturday.", cwhy:"토요일 다섯 시에 우리 집에 와: come to my house at five on Saturday."}
    ],
    note:"The shortened forms come fast here: 네 명, 세 개, 두 개, 세 병, 네 병. Counting out loud with no counter stays full: 하나, 둘. The plain present can cover something coming up, as in 친구가 네 명 와."
  },
  plan:[
    ["3","Warm-up","Count things in the room in native numbers: 의자 하나, 둘, 셋…"],
    ["9","Teach","Slides 1 to 4. Drill the shortened forms (한, 두, 세, 네, 스무) until they come without thinking."],
    ["6","Café role-play","Slide 7. One person runs a café; the other orders for a group (아메리카노 두 잔, 케이크 한 개 주세요). The café asks 몇 분이세요? first."],
    ["4","Clock drill","Number Gym, Time mode. Say each answer out loud before tapping."],
    ["4","Check","Practice tab."],
    ["5","Say it","Say it tab, polite first. Say each counter out loud, then try a few in 반말."],
    ["5","Dialogue","Dialogue tab. Listen first and answer the questions, then Role-play it: one of you is 민수, the other 지은. Swap and go again."]
  ],
  talk:[
    ["몇 살이에요?","How old are you?","스물다섯 살이에요.","I'm 25.","형제가 있어요?","Do you have siblings?"],
    ["지금 몇 시예요?","What time is it now?","세 시 십 분이에요.","It's 3:10.","점심 먹었어요?","Did you have lunch?"],
    ["고양이가 몇 마리 있어요?","How many cats do you have?","한 마리 있어요.","I have one.","강아지도 있어요?","Do you have a dog too?"],
    ["가족이 몇 명이에요?","How many people are in your family?","네 명이에요. 부모님, 동생, 저예요.","Four. My parents, my younger sibling, and me.","동생은 몇 살이에요?","How old is your younger sibling?"],
    ["커피를 하루에 몇 잔 마셔요?","How many cups of coffee do you drink a day?","두 잔 마셔요. 아침에 한 잔, 오후에 한 잔이에요.","Two. One in the morning, one in the afternoon.","커피는 얼마예요?","How much is the coffee?"],
    ["지난달에 책을 몇 권 읽었어요?","How many books did you read last month?","세 권 읽었어요.","I read three.","무슨 책이에요?","What kind of books?"],
    ["보통 몇 시에 자요?","What time do you usually go to bed?","열한 시 반에 자요. 그리고 일곱 시에 일어나요.","I go to bed at 11:30. And I get up at seven.","주말에도 그래요?","Is it the same on weekends?"],
    ["카페에서 보통 뭐 시켜요?","What do you usually order at a cafe?","아메리카노 두 잔하고 케이크 한 개 시켜요.","I order two Americanos and one cake.","케이크도 자주 먹어요?","Do you eat cake often too?"]
  ],
  after:"HTSK Lesson 10 lists the common counters, and Lesson 11 covers time."
});
