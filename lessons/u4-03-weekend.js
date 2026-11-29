"use strict";
/* ---- Scenarios: no new grammar, several lessons in one situation ---- */
LESSONS.push({
  id:"weekend", unit:4, ko:"주말 계획", title:"Making weekend plans",
  blurb:"Plan a weekend with a friend: what you did last time, what to do, what if it rains, when and where, and who else to bring.",
  needs:["past","plans","with","linking","if","banmal","reacting"],
  src:[],
  goals:["Say what you did last weekend and who you did it with","Suggest something and agree on a time and place","Say what you'll do if it rains, and give a soft no with a reason","Invite a third friend and keep reacting in 반말"],
  slides:[
    {h:"Two friends, one weekend", p:"민수 and 지은 are making weekend plans, at a café or on the phone. They talk about last weekend, suggest things, make a backup plan, and fix a time and place.",
     ex:[["지난 주말에 뭐 했어?","What did you do last weekend?"],["이번 주말에 같이 등산 갈까?","Shall we go hiking together this weekend?"],["비가 오면 영화 보자.","If it rains, let's watch a movie."],["두 시에 역에서 만나자.","Let's meet at the station at two."]],
     note:"See also: the past tense lesson, the plans lesson, the with lesson, the linking lesson, the if lesson, the casual speech lesson (반말) and Reacting while they talk."},
    {h:"Last weekend: what you did and who with", p:"Start with the time word, then the past tense. 랑 (or 이랑 after a consonant) adds who you did it with.",
     ex:[["지난 주말에 뭐 [했어]?","What did you do last weekend?"],["토요일에 친구[랑] 등산[했어].","On Saturday I went hiking with a friend."],["동생[이랑] 영화를 [봤어].","I watched a movie with my younger sibling."],["누구[랑] [갔어]?","Who did you go with?"]],
     note:"See also: the past tense lesson and the with lesson."},
    {h:"Suggesting and fixing the plan", p:"-(으)ㄹ까 suggests something, -자 says let's, and -(으)ㄹ 거야 says your plan. A person you call takes 한테.",
     ex:[["이번 주말에 같이 등산 [갈까]?","Shall we go hiking together this weekend?"],["토요일 오후에 영화 [보자].","Let's watch a movie on Saturday afternoon."],["몇 시에 어디에서 [만날까]?","What time and where shall we meet?"],["친구[한테]도 전화[할까]?","Shall we call a friend, too?"]],
     note:"See also: the plans lesson, the with lesson and the casual speech lesson."},
    {h:"The backup plan: if, but, and", p:"-(으)면 sets up the what-if, and the result comes second. -지만 gives a soft no with a reason, and -고 joins two things you'll do.",
     ex:[["비가 [오면] 영화 보자.","If it rains, let's watch a movie."],["토요일 아침에는 약속이 [있지만] 오후에는 괜찮아.","I have plans on Saturday morning, but the afternoon is fine."],["영화를 보[고] 같이 밥 먹자.","Let's watch a movie and eat together."],["친구도 같이 가[면 좋겠어].","I hope a friend comes along, too."]],
     note:"See also: the if lesson and the linking lesson."},
    {h:"Friends get 반말, and so do their reactions", p:"With each other, 민수 and 지은 use 반말 all the way through, and reactions like 헐 and 대박 stay with friends. With a friend's mom or someone you've just met, go back to 해요.",
     t:[["Talking to","Level","Example"],["지은 (friend)","반말","토요일에 영화 [볼까]?"],["지은's mom","해요","토요일에 지은이랑 영화 [볼 거예요]."],["someone new","해요","주말에 뭐 [했어요]?"]],
     ex:[["헐, 진짜? 비가 올 거야?","Whoa, really? It's going to rain? (friend)"],["아, 진짜요? 비가 올 거예요?","Oh, really? It's going to rain? (polite, to an elder or stranger)"]],
     note:"Watch out: Don't take 헐 or 대박 to a friend's mom. 아, 그래요? and 진짜요? are safe with anyone."}
  ],
  vocab:[["지난 주말","last weekend"],["이번 주말","this weekend"],["토요일","Saturday"],["일요일","Sunday"],["아침","morning"],["오후","afternoon"],["약속","plans, appointment"],["등산하다","to go hiking"],["산","mountain"],["영화","movie"],["일기예보","weather forecast"],["대신","instead"],["다른","another, different"],["역","station"],["여보세요","hello (on the phone)"],["재미없다","to be boring"],["쉬다","to rest"],["몇 시","what time"]],
  ex:[
    {k:"mc",q:"A friend asks 지난 주말에 뭐 했어? You went hiking with a friend.",c:["친구랑 등산했어.","친구랑 등산할 거야.","친구랑 등산할까?","친구랑 등산해요?"],why:"했어 is the past. 할 거야 is the future and 할까 is a suggestion."},
    {k:"mc",q:"Suggest to a friend: \"Shall we go hiking on Saturday?\"",c:["토요일에 등산 갈까?","토요일에 등산 갔어?","토요일에 등산 갈 거야?","토요일에 등산 가?"],why:"-(으)ㄹ까? suggests doing it together. 갈 거야? asks about the other person's plan."},
    {k:"mc",q:"Say to a friend: \"If it rains, let's watch a movie.\"",c:["비가 오면 영화 보자.","비가 와서 영화 보자.","비가 오지만 영화 보자.","비가 오고 영화 보자."],why:"[오면] is \"if\". 와서 is \"because\", 오지만 is \"but\" and 오고 is \"and\"."},
    {k:"mc",q:"Say to a friend: \"I have plans on Saturday morning, but the afternoon is fine.\"",c:["토요일 아침에는 약속이 있지만 오후에는 괜찮아.","토요일 아침에는 약속이 있으면 오후에는 괜찮아.","토요일 아침에는 약속이 있어서 오후에는 괜찮아.","토요일 아침에는 약속이 있었어서 오후에는 괜찮아."],why:"-[지만] means \"but\". 면 is \"if\", and 서 means \"so\", with no past 었 before it."},
    {k:"mc",q:"\"I went hiking last weekend, so I'm tired.\" (casual)",c:["지난 주말에 등산해서 피곤해.","지난 주말에 등산했어서 피곤해.","지난 주말에 등산하면 피곤해.","지난 주말에 등산하지만 피곤해."],why:"등산[해서] gives the reason. Never put 았/었 before 서, and 면 would mean \"if\"."},
    {k:"mc",q:"Ask a friend: \"What time shall we meet?\"",c:["몇 시에 만날까?","몇 시에 만났어?","몇 시에 만날 거야?","몇 시에 만나자?"],why:"-(으)ㄹ까? offers the question to both of you. 만났어? is past, and 만날 거야? asks what the other person plans."},
    {k:"mc",q:"A friend says 토요일에 비가 올 거야. You're shocked. What do you say to a friend?",c:["헐, 진짜?","맞아, 그치?","응응, 계속 말해.","에이, 괜찮아."],why:"헐, 진짜? shows surprise. 맞아, 그치? asks for agreement and 응응 means \"go on\"."},
    {k:"mc",q:"Say to a friend: \"Shall we call a friend, too?\"",c:["친구한테도 전화할까?","친구에도 전화할까?","친구를도 전화할까?","친구가도 전화할까?"],why:"A person you call takes [한테]. 에 is for places."},
    {k:"mc",q:"\"I watched a movie with my younger sibling.\"",c:["동생이랑 영화를 봤어.","동생랑 영화를 봤어.","동생한테 영화를 봤어.","동생에 영화를 봤어."],why:"동생 ends in a consonant, so it takes 이랑. 한테 is for giving or telling, not for doing something together."},
    {k:"mc",q:"A friend suggests hiking on Saturday, but you have plans. Which is the kindest no?",c:["미안, 토요일엔 약속 있어. 일요일은 괜찮아?","싫어.","안 갔어.","갈 거예요."],why:"Say sorry, give the reason, and offer another day. 싫어 is blunt."},
    {k:"build",q:"Let's meet at the station at two.",ok:["두 시에 역에서 만나자","역에서 두 시에 만나자"],x:["만날까"]},
    {k:"build",q:"I went hiking with a friend last weekend.",ok:["지난 주말에 친구랑 등산했어","친구랑 지난 주말에 등산했어"],x:["할 거야"]}
  ],
  pool:[
    {k:"mc",q:"What does 비가 안 오면 좋겠어 mean?",c:["I hope it doesn't rain.","It didn't rain.","It's not going to rain.","If it rains, it's good."],why:"[-(으)면 좋겠어] means \"I hope\", and 안 오다 is \"not rain\"."},
    {k:"mc",q:"A friend says 그 영화 나 지난주에 봤어. What does she mean?",c:["She already saw it last week.","She'll see it next week.","She wants to see it.","She saw it with you."],why:"봤어 is past, and 지난주 is last week."},
    {k:"mc",q:"Say to a friend: \"Let's meet at nine.\"",c:["아홉 시에 만나자.","아홉 시에 만났어.","아홉 시에 만날 거야.","아홉 시에 만나서."],why:"Hours use the native numbers: 아홉 시. -자 means \"let's\"."},
    {k:"mc",q:"A friend says 오늘 날씨 좋다, 그치? You agree. What do you say?",c:["맞아.","헐.","에이.","아 그래요?"],why:"그치? asks you to agree, and 맞아 says you do."},
    {k:"mc",q:"Which one asks a friend's mom what she did on the weekend?",c:["주말에 뭐 하셨어요?","주말에 뭐 했어?","주말에 뭐 할까?","주말에 뭐 했지만?"],why:"An elder gets 해요 and 시: 하셨어요. 했어? is 반말."}
  ],
  poolN:3,
  say:[
    {en:"What did you do last weekend?", ko:"지난 주말에 뭐 [했어요]?", ban:"지난 주말에 뭐 [했어]?", hint:"하다 always becomes 했-"},
    {en:"Shall we go hiking together?", ko:"같이 등산 [갈까요]?", ban:"같이 등산 [갈까]?", alt:["우리 같이 등산 갈까요?"], banAlt:["우리 같이 등산 갈까?"], hint:"stem + ㄹ까 suggests doing it together"},
    {en:"I watched a movie with a friend.", ko:"친구[랑] 영화를 봤어요.", ban:"친구[랑] 영화를 봤어.", alt:["친구하고 영화를 봤어요."], banAlt:["친구하고 영화를 봤어."], hint:"with = 랑"},
    {en:"I'll call a friend, too.", ko:"친구[한테]도 전화할 거예요.", ban:"친구[한테]도 전화할 거야.", hint:"a person you call takes 한테"},
    {en:"If it rains, let's watch a movie.", ko:"비가 [오면] 영화 봐요.", ban:"비가 [오면] 영화 보자.", note:"봐요 can mean \"let's\", but with a friend 보자 is the natural one. With an elder, 봐요."},
    {en:"What time and where shall we meet?", ko:"몇 시에 어디에서 [만날까요]?", ban:"몇 시에 어디에서 [만날까]?", hint:"time first, then the place with 에서"},
    {en:"I went hiking with a friend last weekend, so I was really tired.", ko:"지난 주말에 친구랑 등산[해서] 너무 피곤했어요.", ban:"지난 주말에 친구랑 등산[해서] 너무 피곤했어.", hint:"the past tense goes only on the last verb"},
    {en:"If you have time on Sunday, shall we watch a movie and eat together?", ko:"일요일에 시간이 [있으면] 영화를 [보고] 같이 밥 먹을까요?", ban:"일요일에 시간이 [있으면] 영화를 [보고] 같이 밥 먹을까?", alt:["일요일에 시간 있으면 영화 보고 같이 밥 먹을까요?"], banAlt:["일요일에 시간 있으면 영화 보고 같이 밥 먹을까?"], note:"With a friend, the 반말 one. With someone older, or someone you've just met, the 해요 one."}
  ],
  dlg:[
    {
      title:"Last weekend, this weekend",
      scene:"At a café. 민수 and 지은 are friends the same age, so they talk in 반말.",
      cast:[["민수","ban"],["지은","ban"]],
      lines:[
        ["지은","민수야, 지난 주말에 뭐 [했어]?","Minsu, what did you do last weekend?"],
        ["민수","나? 토요일에 친구[랑] 등산[했어]. 일요일엔 집에서 [쉬었어].","Me? On Saturday I went hiking with a friend. On Sunday I rested at home."],
        ["지은","헐, 진짜? 안 피곤했어?","Whoa, really? Weren't you tired?"],
        ["민수","피곤[했지만] 재밌었어. 너는?","I was tired, but it was fun. You?"],
        ["지은","나는 집에서 영화 [봤어]. 근데 재미없었어.","I watched a movie at home. But it was boring."],
        ["민수","에이. 그럼 이번 주말에 같이 영화 [볼까]?","Aw. Then shall we watch a movie together this weekend?"],
        ["지은","오, 좋아! 토요일 오후에 [보자]. 아침엔 약속 있어.","Oh, nice! Let's watch it on Saturday afternoon. I have plans in the morning."],
        ["민수","그래. 그럼 두 시에 [볼까]?","Okay. Then shall we watch at two?"],
        ["지은","응, 좋아. 두 시에 [보자].","Yeah, good. Let's watch at two."]
      ],
      clean:[
        ["지은","민수야, 지난 주말에 뭐 [했어]?","Minsu, what did you do last weekend?"],
        ["민수","나는 토요일에 친구[랑] 등산[했어]. 일요일에는 집에서 [쉬었어].","On Saturday I went hiking with a friend. On Sunday I rested at home."],
        ["지은","정말? 피곤하지 않았어?","Really? Weren't you tired?"],
        ["민수","피곤[했지만] 재미있었어. 너는 주말에 뭐 [했어]?","I was tired, but it was fun. What did you do on the weekend?"],
        ["지은","나는 집에서 영화를 [봤어]. 그런데 재미없었어.","I watched a movie at home. But it was boring."],
        ["민수","그럼 이번 주말에 같이 영화를 [볼까]?","Then shall we watch a movie together this weekend?"],
        ["지은","좋아! 토요일 오후에 영화를 [보자]. 아침에는 약속이 있어.","Good! Let's watch a movie on Saturday afternoon. I have plans in the morning."],
        ["민수","그래. 그럼 두 시에 [볼까]?","Okay. Then shall we watch at two?"],
        ["지은","응, 좋아. 두 시에 [보자].","Yes, good. Let's watch at two."]
      ],
      q:[
        {q:"What did Minsu do on Saturday?", c:["Went hiking with a friend","Watched a movie","Rested at home","Went to the market"], why:"토요일에 친구랑 등산했어: on Saturday I went hiking with a friend.", cwhy:"토요일에 친구랑 등산했어: on Saturday I went hiking with a friend."},
        {q:"Why can't Jieun go on Saturday morning?", c:["She has plans","She is tired","She is sick","It's raining"], why:"아침엔 약속 있어: I have plans in the morning.", cwhy:"아침에는 약속이 있어: I have plans in the morning."},
        {q:"What do they decide?", c:["A movie on Saturday at two","Hiking on Sunday","A movie on Sunday morning","Lunch on Saturday at two"], why:"토요일 오후, 두 시에 보자: let's watch at two on Saturday afternoon.", cwhy:"토요일 오후에 영화를 보자, 두 시에 보자: let's watch a movie on Saturday afternoon, at two."}
      ],
      note:"See also: Reacting while they talk. 헐, 오 and 에이 are for friends. In real speech 재밌었어 is short for 재미있었어, and the clean version spells out what both of them already know."
    },
    {
      title:"Rain plan, and a third friend",
      scene:"민수 and 지은 plan Saturday, then call a friend on speaker. All three are friends the same age, so everyone uses 반말.",
      cast:[["민수","ban"],["지은","ban"],["친구","ban","friend on the phone"]],
      lines:[
        ["민수","지은아, 일기예보 봤어? 토요일에 비가 [올 거야].","Jieun, did you see the forecast? It's going to rain on Saturday."],
        ["지은","헐, 진짜? 그럼 등산 [못] 가?","Whoa, really? Then we can't go hiking?"],
        ["민수","응. 비가 [오면] 못 가. 대신 그 새 영화 [볼까]?","Yeah. If it rains, we can't go. Shall we watch that new movie instead?"],
        ["지은","그래. 근데 그 영화 나 지난주에 [봤어].","Okay. But I saw that movie last week."],
        ["민수","아, 그래? 그럼 다른 영화 [보자]. 친구[한테]도 전화[할까]?","Oh yeah? Then let's watch a different one. Shall we call a friend, too?"],
        ["지은","오, 좋아! 같이 가[면 좋겠어].","Oh, nice! I'd love it if we all went."],
        ["친구","어, 민수야. 뭐 해?","Oh, Minsu. What's up?"],
        ["민수","토요일에 시간 있어? 비가 [오면] 영화 [보자].","Are you free on Saturday? If it rains, let's watch a movie."],
        ["친구","토요일? 아침엔 약속 있[지만] 오후엔 괜찮아.","Saturday? I have plans in the morning, but the afternoon is fine."],
        ["지은","좋아! 그럼 두 시에 역에서 [만나자].","Good! Then let's meet at the station at two."]
      ],
      clean:[
        ["민수","지은아, 일기예보 봤어? 토요일에 비가 [올 거야].","Jieun, did you see the forecast? It's going to rain on Saturday."],
        ["지은","정말? 그럼 우리 등산 [못] 가?","Really? Then we can't go hiking?"],
        ["민수","응, 비가 [오면] 못 가. 대신 우리 그 새 영화를 [볼까]?","Yes, if it rains, we can't go. Shall we watch that new movie instead?"],
        ["지은","그래. 그런데 그 영화는 내가 지난주에 [봤어].","Okay. But I saw that movie last week."],
        ["민수","그래? 그럼 다른 영화를 [보자]. 친구[한테]도 전화[할까]?","Did you? Then let's watch a different movie. Shall we call a friend, too?"],
        ["지은","좋아! 친구도 같이 가[면 좋겠어].","Good! I'd love it if a friend came along, too."],
        ["친구","어, 민수야. 지금 뭐 해?","Oh, Minsu. What are you doing now?"],
        ["민수","토요일에 시간 있어? 비가 [오면] 우리 같이 영화를 [보자].","Are you free on Saturday? If it rains, let's watch a movie together."],
        ["친구","토요일 아침에는 약속이 있[지만] 오후에는 괜찮아.","I have plans on Saturday morning, but the afternoon is fine."],
        ["지은","좋아! 그럼 두 시에 역에서 [만나자].","Good! Then let's meet at the station at two."]
      ],
      q:[
        {q:"What is the problem with Saturday?", c:["The forecast says rain","Jieun is tired","The movie is sold out","The friend is away"], why:"토요일에 비가 올 거야: it's going to rain on Saturday.", cwhy:"토요일에 비가 올 거야: it's going to rain on Saturday."},
        {q:"Why do they pick a different movie?", c:["Jieun saw that one last week","It is boring","It is too long","The friend saw it"], why:"그 영화 나 지난주에 봤어: I saw that movie last week.", cwhy:"그 영화는 내가 지난주에 봤어: I saw that movie last week."},
        {q:"When is the friend free on Saturday?", c:["In the afternoon","In the morning","All day","Not at all"], why:"아침엔 약속 있지만 오후엔 괜찮아: plans in the morning, but the afternoon is fine.", cwhy:"아침에는 약속이 있지만 오후에는 괜찮아: plans in the morning, but the afternoon is fine."}
      ],
      note:"See also: the if lesson and the with lesson. 친구한테 전화하다 is \"call a friend\", and everyone here uses 반말 because they are friends the same age."
    }
  ],
  roles:[
    {title:"Hike or movie?", setup:"At a café on Thursday. 민수 and 지은 are choosing what to do on Saturday.",
     a:{who:"민수", en:"friend", lv:"ban", goal:"You want to go hiking on Saturday. Suggest it, then agree on a time and a place to meet.",
        use:["이번 주말에 [등산 갈까]?","몇 시에 [만날까]?","역에서 [만나자]","같이 가[면 좋겠어]"],
        secret:"You already saw the new movie last week. If she suggests it, say so and offer something else."},
     b:{who:"지은", en:"friend", lv:"ban", goal:"You would rather watch a movie. Say what you did last weekend, then find a plan you both like.",
        use:["지난 주말에 [영화 봤어]","[비가 오면] 영화 [보자]","대신 ...","아 [진짜]?"],
        secret:"You checked the forecast: it will rain on Saturday, so hiking is out."}},
    {title:"Saturday morning", setup:"On the phone. 지은 calls 민수 to fix a time for Saturday.",
     a:{who:"지은", en:"friend", lv:"ban", goal:"Ask if he is free on Saturday, then agree on a time and a place to meet.",
        use:["민수야, 토요일에 [시간 있어]?","몇 시에 어디에서 [만날까]?","그럼 ...에 [보자]","[오], 좋아!"],
        secret:"You have to be home by six on Saturday evening, so it has to be a short afternoon."},
     b:{who:"민수", en:"friend", lv:"ban", goal:"Say yes to Saturday, but sort out a time that works for you.",
        use:["아침에는 약속이 [있지만] ...","오후에는 [괜찮아]","...에 [만날까]?","[그래], 좋아."],
        secret:"You have plans on Saturday morning, but you are free after noon. Offer the afternoon."}},
    {title:"Who else?", setup:"민수 and 지은 have picked Sunday for a movie. Now they decide who else to bring.",
     a:{who:"민수", en:"friend", lv:"ban", goal:"Suggest calling a third friend. Ask who, and decide who calls and when.",
        use:["친구[한테]도 전화[할까]?","누구[랑] 갈까?","내가 전화[할 거야]","같이 가[면 좋겠어]"],
        secret:"You hope it is the friend you went hiking with last weekend."},
     b:{who:"지은", en:"friend", lv:"ban", goal:"Say who you would like to bring and agree who calls.",
        use:["[오], 좋아!","[누구]한테 전화할까?","[그럼] ...","[시간 있으면] ..."],
        secret:"That friend has plans on Sunday. If it comes up, suggest a different friend, or a different day."}}
  ],
  plan:[
    ["5","Warm-up","Ask each other 지난 주말에 뭐 했어요? Answer with one thing and who you did it with (친구랑 …). Answering in English is fine."],
    ["8","Teach","Slides 1 to 5. Say each example out loud, then change one word each time: the day, the activity or the person."],
    ["7","Dialogue","Dialogue tab. Listen first and answer the questions for scene 1, then Role-play it: one of you is 민수, the other 지은. Swap, then do scene 2 with the friend on the phone."],
    ["5","Say it","Say it tab, 반말 first, since you are friends. Swap who reads the English halfway."],
    ["10","Role cards","Role cards tab. Pick one situation and read only your own card, secret included. Talk in 반말 until you agree on a day, a time and a place, using the Use box. Then swap cards and try another."],
    ["5","Check","Practice tab."]
  ],
  talk:[
    ["이번 주말에 시간 있어요?","Are you free this weekend?","네, 토요일 오후에 괜찮아요.","Yes, Saturday afternoon is fine.","일요일은요?","What about Sunday?"],
    ["지난 주말에 뭐 했어요?","What did you do last weekend?","집에서 쉬었어요. 영화도 봤어요.","I rested at home. I watched a movie, too.","무슨 영화 봤어요?","What movie did you watch?"],
    ["지난 주말에 누구랑 놀았어요?","Who did you hang out with last weekend?","친구랑 놀았어요.","I hung out with a friend.","어디에서 놀았어요?","Where did you hang out?"],
    ["비가 오면 뭐 할 거예요?","What will you do if it rains?","집에서 영화 볼 거예요.","I'll watch a movie at home.","무슨 영화 볼 거예요?","What movie will you watch?"],
    ["같이 등산 갈까요?","Shall we go hiking together?","좋아요! 몇 시에 만날까요?","Sounds good! What time shall we meet?","어디에서 만날까요?","Where shall we meet?"],
    ["토요일 오전에 시간 있어요?","Are you free on Saturday morning?","아침에는 약속이 있지만 오후에는 괜찮아요.","I have plans in the morning, but the afternoon is fine.","그럼 몇 시에 만날까요?","Then what time shall we meet?"],
    ["주말에 친구한테 전화했어요?","Did you call a friend on the weekend?","네, 토요일에 전화했어요.","Yes, I called on Saturday.","그 친구도 만났어요?","Did you meet that friend too?"],
    ["시간이 있으면 주말에 뭐 할 거예요?","If you have time, what will you do on the weekend?","산에 가고 영화도 볼 거예요. 친구도 같이 가면 좋겠어요.","I'll go to the mountains and watch a movie, too. I hope a friend comes along.","누구랑 같이 갈 거예요?","Who will you go with?"]
  ],
  after:"If a part felt shaky, go back to the plans lesson for 갈까 and 할 거야, the if lesson for -(으)면, the with lesson for 랑 and 한테, the casual speech lesson (반말) for the endings, and Reacting while they talk for 헐 and 대박."
});
