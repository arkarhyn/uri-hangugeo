"use strict";
/* ---- Scenarios: no new grammar, several lessons in one situation ---- */
LESSONS.push({
  id:"daytrip", unit:4, ko:"당일 여행", title:"Planning a day trip",
  blurb:"Plan a day trip with a friend, say what you can and can't do, pick between two places, and book the tickets.",
  needs:["intend","must","can","if","modifiers","compare","wordorder"],
  src:[],
  goals:[
    "Say what you plan to do, and what you have to bring or book",
    "Say what you can't do, and what you'll do if plans fall through",
    "Describe the kind of place you want and pick between two",
    "Book tickets politely, then switch back to casual talk with your friend"
  ],
  slides:[
    {h:"Planning a day trip together",
     p:"You and a friend are choosing where to go on Saturday, and who brings what. Then you buy the tickets from a clerk, in polite speech.",
     note:"See also: the intending lesson, the have-to lesson, the can lesson, the if lesson, the describing words lesson, the comparing lesson and the word order lesson."},
    {h:"What you plan, and what you have to do",
     p:"Say your plan with -(으)려고 해요. Then say what you must, may or mustn't do.",
     ex:[["토요일에 바다에 가[려고 해요].","I'm planning to go to the sea on Saturday."],
         ["표를 미리 사[야 해요].","We have to buy the tickets in advance."],
         ["여기에 앉[아도 돼요]?","May we sit here?"],
         ["기차 시간에 늦[으면 안 돼요].","We can't be late for the train."]],
     note:"See also: the intending lesson and the have-to lesson."},
    {h:"What you can't do, and what happens if",
     p:"Say what you can't do with 못 or -(으)ㄹ 수 없어요. Put the -(으)면 part first, then say what you'll do.",
     ex:[["수영 [못] 해요.","I can't swim."],
         ["무릎이 안 좋아요. 높은 산은 갈 [수 없어요].","My knee is bad. I can't go to a high mountain."],
         ["아침 표가 없[으면] 오후 기차를 타요.","If there's no morning ticket, we take the afternoon train."],
         ["비가 오[면] 어떻게 해요?","What do we do if it rains?"]],
     note:"See also: the can lesson and the if lesson."},
    {h:"Describing the place, and choosing between two",
     p:"The describing word goes in front of the noun. Use 보다 and 더 to compare two, and 중에서 and 제일 for the best of several.",
     t:[["Phrase","Meaning"],["조용[한] 곳","a quiet place"],["맛있[는] 식당","a tasty restaurant"],["갈 수 [있는] 곳","a place we can go"],["먹[을] 거","something to eat"]],
     ex:[["산이 바다[보다] [더] 조용해요.","The mountain is quieter than the sea."],
         ["두 곳 [중에서] 어디가 [더] 좋아요?","Of the two places, which is better?"],
         ["이 식당이 [제일] 유명해요.","This restaurant is the most famous."]],
     note:"See also: the describing words lesson and the comparing lesson."},
    {h:"Two levels in one day",
     p:"Between friends, 민수 and 지은 use 반말 and drop whatever is obvious. At the ticket office they use 해요 and say more.",
     ex:[["[x:너] 표 샀어? [아직].","Did you buy the tickets? Not yet."],
         ["[조용해], 거기.","It's quiet, that place."],
         ["오후 기차 [x:가] 있어요?","Is there an afternoon train?"],
         ["두 장 주세요.","Two tickets, please."]],
     note:"Watch out: 너, 줘 and the short answers are for your friend only. To the clerk keep 요 and say 주세요."}
  ],
  vocab:[["바다","the sea"],["산","mountain"],["기차","train"],["표","ticket"],["매표소","ticket office"],["미리","in advance"],["예약하다","to book, to reserve"],["출발하다","to leave, to depart"],["도시락","lunchbox"],["우산","umbrella"],["수영하다","to swim"],["무릎","knee"],["조용하다 → 조용한","to be quiet"],["유명하다 → 유명한","to be famous"],["높다 → 높은","to be high"],["낮다 → 낮은","to be low"],["식당","restaurant"],["매진","sold out"]],
  ex:[
    {k:"mc",q:"You're planning to go to the sea on Saturday. You say:",c:["토요일에 바다에 가려고 해요.","토요일에 바다에 가야 해요.","토요일에 바다에 갈 수 없어요.","토요일에 바다에 가도 돼요."],why:"가[려고 해요] says what you plan. 가야 해요 is \"have to\", 갈 수 없어요 is \"can't\", 가도 돼요 is \"may\"."},
    {k:"mc",q:"You have to buy the tickets in advance. You say:",c:["표를 미리 사야 해요.","표를 미리 사도 돼요.","표를 미리 사면 안 돼요.","표를 미리 사려고 해요."],why:"Base + [야 해요] means have to. 사도 돼요 is \"may\", 사면 안 돼요 is \"mustn't\", 사려고 해요 is \"plan to\"."},
    {k:"mc",q:"You ask a staff member if you may sit in the seat.",c:["여기에 앉아도 돼요?","여기에 앉아야 해요?","여기에 앉으려고 해요?","여기에 안 앉아도 돼요?"],why:"앉아[도 돼요]? asks for permission. 앉아야 해요? asks whether you must."},
    {k:"mc",q:"지은 can't swim. What does she tell 민수?",c:["나 수영 못 해.","나 수영 안 해.","나 수영해야 해.","나 수영해도 돼."],why:"[못] means you can't. 안 would only say you don't (by choice)."},
    {k:"mc",q:"\"If it rains, we can't go to the sea.\" Fill in: 비가 ___ 바다에 못 가요.",c:["오면","오으면","와면","오는면"],why:"오다 ends in a vowel, so it takes 면: 오[면]."},
    {k:"mc",q:"\"If there's no ticket, we take the afternoon train.\" Fill in: 표가 ___ 오후 기차를 타요.",c:["없으면","없면","없어면","없는면"],why:"없다 ends in a consonant, so it takes 으면: 없[으면]."},
    {k:"mc",q:"\"A place we can go to\"",c:["갈 수 있는 곳","갈 수 있어 곳","가는 수 있는 곳","갈 수 있은 곳"],why:"갈 수 [있는] 곳: 있다 takes 는 before a noun."},
    {k:"mc",q:"\"The mountain is quieter than the sea.\"",c:["산이 바다보다 더 조용해요.","바다가 산보다 더 조용해요.","산보다 바다를 더 조용해요.","산이 바다를 더 조용해요."],why:"보다 goes on the thing you compare against (바다). The winner (산) takes 이."},
    {k:"mc",q:"You're comparing three places. Fill in: 세 곳 ___ 어디가 제일 좋아요?",c:["중에서","보다","하고","까지"],why:"[중에서] means \"among\". With three or more, ask with 제일."},
    {k:"mc",q:"지은 asks 민수 \"표 샀어?\" and he hasn't. A friend would answer:",c:["아직.","아직입니다.","저는 아직 안 샀습니다.","아니요, 아직 안 샀어요."],why:"Between friends a scrap like [아직] is normal. The others are too formal or too polite."},
    {k:"build",q:"I'm planning to go to the mountains on Saturday.",ok:["토요일에 산에 가려고 해요","산에 토요일에 가려고 해요"],x:["가요"]},
    {k:"build",q:"The mountain is quieter than the sea.",ok:["산이 바다보다 더 조용해요","바다보다 산이 더 조용해요"],x:["제일"]}
  ],
  pool:[
    {k:"mc",q:"\"A quiet place\"",c:["조용한 곳","조용은 곳","조용하는 곳","조용해 곳"],why:"조용하다 is a describing word, so it takes 한 before a noun: 조용[한] 곳."},
    {k:"mc",q:"\"A tasty restaurant\"",c:["맛있는 식당","맛있은 식당","맛있한 식당","맛있어 식당"],why:"맛있다 ends in 있다, so it takes 는: 맛있[는] 식당."},
    {k:"mc",q:"A friend says \"좋아, 거기.\" What is the word order doing?",c:["The thing is added at the end, as an afterthought","It is a question","It is a command","It is the polite form"],why:"The main thing comes first, and the noun is tacked on after: 좋아, 거기."},
    {k:"mc",q:"You ask the clerk: \"Is there a morning train?\"",c:["아침 기차 있어요?","아침 기차 있어?","아침 기차 줘?","아침 기차야?"],why:"To a clerk use the 해요 style. The particle can drop: 아침 기차 있어요?"},
    {k:"mc",q:"\"We mustn't be late for the train.\"",c:["기차 시간에 늦으면 안 돼요.","기차 시간에 늦어야 해요.","기차 시간에 늦어도 돼요.","기차 시간에 안 늦어도 돼요."],why:"Stem + [으면 안 돼요] means mustn't."},
    {k:"mc",q:"\"We don't have to book.\"",c:["예약 안 해도 돼요.","예약 못 해요.","예약하면 안 돼요.","예약해야 해요."],why:"안 + base + [도 돼요] means you don't have to. With noun + 하다, 안 goes before 해."}
  ],
  poolN:3,
  say:[
    {en:"I'm planning to go to the sea.", ko:"바다에 가[려고 해요].", ban:"바다에 가[려고 해].", hint:"가다 + 려고 해요"},
    {en:"I can't swim.", ko:"수영 [못] 해요.", ban:"수영 [못] 해.", alt:["수영할 수 없어요."], banAlt:["수영할 수 없어."], hint:"못 goes before 해 with noun + 하다"},
    {en:"We have to buy the tickets in advance.", ko:"표를 미리 사[야 해요].", ban:"표를 미리 사[야 해].", alt:["미리 표를 사야 해요."], banAlt:["미리 표를 사야 해."], hint:"base + 야 해요"},
    {en:"May I eat here?", ko:"여기서 먹[어도 돼요]?", ban:"여기서 먹[어도 돼]?", hint:"base + 도 돼요", note:"To a clerk or a stranger, use 해요. To a friend, use 반말."},
    {en:"If it rains, we can't go.", ko:"비가 오[면] 갈 [수 없어요].", ban:"비가 오[면] 갈 [수 없어].", alt:["비가 오면 못 가요."], banAlt:["비가 오면 못 가."], hint:"오다 ends in a vowel"},
    {en:"The mountain is quieter than the sea.", ko:"산이 바다[보다] [더] 조용해요.", ban:"산이 바다[보다] [더] 조용해.", alt:["바다보다 산이 더 조용해요."], banAlt:["바다보다 산이 더 조용해."], hint:"보다 goes on the thing you compare against"},
    {en:"Is there a quiet place we can go to?", ko:"우리가 갈 [수 있는] 조용[한] 곳 있어요?", ban:"우리가 갈 [수 있는] 조용[한] 곳 있어?", alt:["갈 수 있는 조용한 곳 있어요?"], banAlt:["갈 수 있는 조용한 곳 있어?"], hint:"two describing phrases before 곳"},
    {en:"If there's no morning ticket, I'm planning to take the afternoon train.", ko:"아침 표가 없[으면] 오후 기차를 타[려고 해요].", ban:"아침 표가 없[으면] 오후 기차를 타[려고 해].", alt:["아침 표가 없으면 오후 기차 타려고 해요."], banAlt:["아침 표가 없으면 오후 기차 타려고 해."], hint:"if first, then the plan", note:"Said to a friend, use the 반말 version. Said to a clerk it would be 해요."}
  ],
  dlg:[
    {
      title:"Sea or mountains",
      scene:"Thursday. 민수 and 지은 are friends the same age, so they talk in 반말. They are choosing where to go on Saturday.",
      cast:[["민수","ban"],["지은","ban"]],
      lines:[
        ["지은","민수야, 토요일에 어디 [가려고 해]?","Minsu, where are you planning to go on Saturday?"],
        ["민수","나? 바다 [가려고 해]. 너도 같이 가?","Me? I'm planning to go to the sea. Coming along?"],
        ["지은","나 수영 [못] 해. 바다[보다] 산이 [더] 좋아.","I can't swim. I like the mountains better than the sea."],
        ["민수","산? 좋아. 갈 [수 있는] 조용[한] 산 있어?","The mountains? Okay. Is there a quiet one we can go to?"],
        ["지은","응, 낮은 산. [제일 조용해], 거기.","Yeah, a low mountain. It's the quietest, that one."],
        ["민수","좋아. 먹[을] 거는 내가 [가져가야 해]?","Okay. Do I have to bring the food?"],
        ["지은","아니, 도시락은 내가 사[려고 해]. 넌 [안 가져가도 돼].","No, I'm planning to buy the lunchboxes. You don't have to bring any."],
        ["민수","그래? 비 오[면]?","Really? And if it rains?"],
        ["지은","비 오[면] [못] 가. 그럼 일요일에 가자.","If it rains, we can't go. Then let's go on Sunday."]
      ],
      clean:[
        ["지은","민수야, 토요일에 어디에 [가려고 해]?","Minsu, where are you planning to go on Saturday?"],
        ["민수","나는 바다에 [가려고 해]. 너도 같이 가?","I'm planning to go to the sea. Are you coming too?"],
        ["지은","나는 수영을 [못] 해. 바다[보다] 산이 [더] 좋아.","I can't swim. I like the mountains better than the sea."],
        ["민수","그래, 산이 좋아. 우리가 갈 [수 있는] 조용[한] 산이 있어?","Okay, the mountains are good. Is there a quiet mountain we can go to?"],
        ["지은","응, 낮은 산이 있어. 그 산이 [제일] 조용해.","Yes, there's a low mountain. That one is the quietest."],
        ["민수","좋아. 내가 먹[을] 거를 [가져가야 해]?","Okay. Do I have to bring the food?"],
        ["지은","아니, 도시락은 내가 사[려고 해]. 너는 [안 가져가도 돼].","No, I'm planning to buy the lunchboxes. You don't have to bring any."],
        ["민수","그래? 비가 오[면] 어떻게 해?","Really? What do we do if it rains?"],
        ["지은","비가 오[면] 우리는 [못] 가. 그럼 일요일에 가자.","If it rains, we can't go. Then let's go on Sunday."]
      ],
      q:[
        {q:"Why does Jieun like the mountains more?", c:["She can't swim","She dislikes trains","She has a bad knee","She wants to buy lunch"], why:"나 수영 못 해: I can't swim.", cwhy:"나는 수영을 못 해: I can't swim."},
        {q:"Who is buying the lunchboxes?", c:["Jieun","Minsu","Both of them","Nobody"], why:"도시락은 내가 사려고 해: Jieun says she is planning to buy them.", cwhy:"도시락은 내가 사려고 해: Jieun says she is planning to buy them."},
        {q:"What do they do if it rains on Saturday?", c:["Go on Sunday","Go to the sea","Stay home all weekend","Take a later train"], why:"비 오면 못 가. 그럼 일요일에 가자: if it rains, they go on Sunday.", cwhy:"비가 오면 우리는 못 가. 그럼 일요일에 가자: if it rains, they go on Sunday."}
      ],
      note:"See also: the word order lesson. As spoken, 조용해, 거기 puts the noun last, and 산? and 나? are fragments. Switch to Clean to see the full sentences."
    },
    {
      title:"At the ticket office",
      scene:"At the ticket office. 민수 and 지은 talk to each other in 반말, and switch to polite speech with the clerk.",
      cast:[["민수","ban"],["지은","ban"],["직원","yo","ticket clerk"]],
      lines:[
        ["직원","어서 오세요.","Welcome."],
        ["민수","토요일 아침 기차 표 두 장 주세요.","Two tickets for the Saturday morning train, please.","yo"],
        ["직원","죄송합니다. 아침 기차는 매진이에요. 오후 한 시 기차는 있어요.","I'm sorry. The morning train is sold out. There is a train at one in the afternoon."],
        ["민수","어떻게 해? 한 시 기차 [타도 돼]?","What do we do? Is the one o'clock train okay?"],
        ["지은","응, 괜찮아. 일찍 [안 가도 돼].","Yeah, it's fine. We don't have to go early."],
        ["민수","한 시 기차 주세요. 두 장이요.","The one o'clock train, please. Two tickets.","yo"],
        ["직원","네. 삼만 원이에요.","Okay. That's thirty thousand won."],
        ["지은","비가 오[면] 취소할 [수 있어요]?","If it rains, can we cancel?","yo"],
        ["직원","네, 금요일까지 [취소할 수 있어요].","Yes, you can cancel until Friday."],
        ["민수","그럼 걱정 [안 해도 돼].","Then we don't have to worry."]
      ],
      clean:[
        ["직원","어서 오세요.","Welcome."],
        ["민수","토요일 아침 기차 표 두 장을 주세요.","Two tickets for the Saturday morning train, please.","yo"],
        ["직원","죄송합니다. 아침 기차는 매진이에요. 오후 한 시 기차는 있어요.","I'm sorry. The morning train is sold out. There is a train at one in the afternoon."],
        ["민수","어떻게 해? 한 시 기차를 [타도 돼]?","What do we do? Is the one o'clock train okay?"],
        ["지은","응, 괜찮아. 우리는 일찍 [안 가도 돼].","Yeah, it's fine. We don't have to go early."],
        ["민수","한 시 기차 표 두 장을 주세요.","Two tickets for the one o'clock train, please.","yo"],
        ["직원","네. 삼만 원이에요.","Okay. That's thirty thousand won."],
        ["지은","비가 오[면] 표를 취소할 [수 있어요]?","If it rains, can we cancel the tickets?","yo"],
        ["직원","네, 금요일까지 [취소할 수 있어요].","Yes, you can cancel until Friday."],
        ["민수","그럼 우리는 걱정 [안 해도 돼].","Then we don't have to worry."]
      ],
      q:[
        {q:"What is the problem with the morning train?", c:["It is sold out","It is too early","It is too expensive","It does not run on Saturday"], why:"아침 기차는 매진이에요: the morning train is sold out.", cwhy:"아침 기차는 매진이에요: the morning train is sold out."},
        {q:"Which train do they book?", c:["The one o'clock train","The morning train","The evening train","Two different trains"], why:"한 시 기차 주세요: the one o'clock train, please.", cwhy:"한 시 기차 표 두 장을 주세요: two tickets for the one o'clock train."},
        {q:"Until when can they cancel?", c:["Friday","Saturday","Thursday","Sunday"], why:"금요일까지 취소할 수 있어요: until Friday.", cwhy:"금요일까지 취소할 수 있어요: until Friday."}
      ],
      note:"See also: the word order lesson. With the clerk, the sentences stay in 해요. With each other, 민수 and 지은 drop to 반말 at once: 어떻게 해? and 응, 괜찮아."
    }
  ],
  roles:[
    {title:"Sea or mountains", setup:"Thursday. You are friends choosing where to spend Saturday. Each of you has a reason to prefer one place.",
     a:{who:"민수", en:"Minsu", lv:"ban", goal:"You want to go to the sea on Saturday. Say what you plan, ask which place your friend likes more, and agree on one.",
        use:["토요일에 바다에 [가려고 해]","바다[보다] 산이 [더] 좋아?","같이 갈 [수 있어]?","조용[한] 곳 [제일] 좋아"],
        secret:"Your knee is bad, so you can't go up a high mountain."},
     b:{who:"지은", en:"Jieun", lv:"ban", goal:"You prefer the mountains. Find a quiet place you can both go to, and settle what to bring.",
        use:["나 수영 [못] 해","산이 [더] 조용해","낮은 산은 갈 [수 있어]?","먹[을] 거는 내가 ..."],
        secret:"You can't swim, and you don't like crowded places."}},
    {title:"Booking the tickets", setup:"At the ticket office on Thursday. The customer wants two tickets for Saturday. Both of you speak polite 해요.",
     a:{who:"손님", en:"customer", lv:"yo", goal:"Book two train tickets for Saturday morning. Ask what you can do if there are none, and what happens if it rains.",
        use:["토요일 아침 기차 있어요?","표 두 장 주세요","없[으면] 오후 기차 [타도 돼요]?","비가 오[면] 취소할 [수 있어요]?"],
        secret:"You have to be back home by seven in the evening, so a late train is no good."},
     b:{who:"직원", en:"ticket clerk", lv:"yo", goal:"Help the customer. Say what is left, what it costs, and what the cancelling rule is.",
        use:["죄송합니다. 매진이에요","오후 한 시하고 세 시에 있어요","금요일까지 취소할 [수 있어요]","... 원이에요"],
        secret:"The morning train is sold out. Only the one o'clock and three o'clock trains are left."}},
    {title:"Who brings what", setup:"Friday evening. You are packing for Saturday's trip and sharing out the shopping.",
     a:{who:"민수", en:"Minsu", lv:"ban", goal:"Decide what you each have to bring and what you can leave at home. Ask about the weather plan, too.",
        use:["도시락은 누가 사[야 해]?","우산 [가져가야 해]?","나는 물 가져가[려고 해]","[안 가져가도 돼]?"],
        secret:"You have very little money until Monday, so you can't buy much."},
     b:{who:"지은", en:"Jieun", lv:"ban", goal:"Share the shopping fairly and work out a plan for bad weather.",
        use:["먹[을] 거는 내가 사[려고 해]","비 오[면] 우산 [가져가야 해]","[더] 싼 가게 있어?","그럼 내가 ... 사"],
        secret:"You can't carry anything heavy, so you can't bring the water."}}
  ],
  plan:[
    ["5","Warm-up","Ask each other 주말에 어디 가려고 해요? and 바다하고 산 중에서 어디가 더 좋아요? Answering in English is fine; the point is to hear the questions."],
    ["8","Teach","Slides 1 to 5. For each slide, say one new sentence of your own about a trip you'd like to take."],
    ["7","Dialogue","Dialogue tab. Listen first and answer the questions, then Role-play both scenes. Swap parts and go again, as spoken."],
    ["5","Say it","Say it tab, polite first. Then try them again in 반말, as if you were speaking to each other."],
    ["10","Role cards","Role cards tab. Do all three, swapping who is A and who is B. Keep going even if you don't get the twist right the first time."],
    ["5","Check","Practice tab."]
  ],
  talk:[
    ["여행 좋아해요?","Do you like travelling?","네, 좋아해요. 바다에 자주 가요.","Yes, I do. I often go to the sea.","바다하고 산 중에서 어디가 더 좋아요?","Which do you like more, the sea or the mountains?"],
    ["수영할 수 있어요?","Can you swim?","네, 조금 할 수 있어요.","Yes, a little.","어디에서 수영해요?","Where do you swim?"],
    ["이번 주말에 뭐 하려고 해요?","What are you planning to do this weekend?","집에서 쉬려고 해요.","I'm planning to rest at home.","날씨가 좋으면 뭐 해요?","What do you do if the weather is nice?"],
    ["조용한 곳을 좋아해요?","Do you like quiet places?","네, 조용한 곳이 제일 좋아요.","Yes, I like quiet places best.","조용한 곳에서 뭐 해요?","What do you do in a quiet place?"],
    ["여행에 뭘 가져가야 해요?","What do you have to bring on a trip?","우산하고 물을 가져가야 해요.","I have to bring an umbrella and water.","도시락도 가져가요?","Do you bring a lunchbox too?"],
    ["기차하고 버스 중에서 뭐가 더 좋아요?","Which do you like more, the train or the bus?","기차가 버스보다 더 좋아요.","I like the train more than the bus.","표를 미리 사야 해요?","Do you have to buy the ticket in advance?"],
    ["비가 오면 여행을 취소해요?","Do you cancel the trip if it rains?","네, 비가 오면 집에 있어요.","Yes, if it rains I stay home.","그럼 다음에 언제 갈 수 있어요?","Then when can you go next time?"],
    ["친구하고 갈 수 있는 맛있는 식당이 어디에 있어요?","Where is a tasty restaurant you can go to with a friend?","우리 집 옆에 맛있는 식당이 있어요. 거기가 제일 유명해요.","There's a tasty restaurant next to my house. It's the most famous.","거기에서 뭘 먹을 수 있어요?","What can you eat there?"]
  ],
  after:"If the plans and must-do parts felt shaky, go back to the intending lesson and the have-to lesson. For can't and if, see the can lesson and the if lesson. For choosing between two places, see the describing words lesson and the comparing lesson. For the casual, clipped talk between friends, see the word order lesson."
});
