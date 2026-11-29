"use strict";
/* ---- Scenarios: no new grammar, several lessons in one situation ---- */
LESSONS.push({
  id:"catchup", unit:4, ko:"여행 어땠어?", title:"Catching up after a trip",
  blurb:"Tell the story of a trip in order, say why things went the way they did, compare it with home, and keep the other person talking.",
  needs:["past","beforeafter","because","neunde","compare","irregulars2","connectors","trailing"],
  src:[],
  goals:["Tell what happened in order with the past tense, 전에 and 후에","Say why things went the way they did with 그래서, 그래도 and -(으)니까","Set the scene with -는데 and compare it with home using 보다","React, ask back, and switch between a friend and a senior"],
  slides:[
    {h:"Catching up after a trip", p:"Your friend just got back and you want the story: what happened, in what order, and why. You tell it in short pieces and keep asking questions back.",
     ex:[["어제 [돌아왔어]. 근데 비가 매일 [왔어].","I got back yesterday. But it rained every day."],["여행 [재미있었어]?","Was the trip fun?"]],
     note:"See also: the past lesson, the before and after lesson, the because lesson, the -는데 lesson, and the Talk lessons on connectors and endings."},
    {h:"Tell it in order", p:"The past tense carries the story. 전에 and 후에 say which thing came first, and 그리고 adds the next step.",
     ex:[["공항에 도착[한 후에] 호텔에 갔어요.","After I arrived at the airport, I went to the hotel."],["호텔에서 나오[기 전에] 사진을 찍었어요.","I took a photo before I left the hotel."],["삼 일 [후에] 짐을 찾았어요.","I found my bag three days later."],["어제 돌아왔어요. [그리고] 오늘은 쉬었어요.","I got back yesterday. And today I rested."]],
     note:"See also: the past lesson (돌아왔어요, 찍었어요) and the before and after lesson (-기 전에, -(으)ㄴ 후에, and 후에 after a time)."},
    {h:"Why it went that way", p:"Start a new sentence with 그래서 for the result, or 그래도 for \"still\". Put the background first with -는데.",
     ex:[["비가 많이 왔어요. [그래서] 바다에 못 갔어요.","It rained a lot. So I couldn't go to the beach."],["비가 왔어요. [그래도] 재미있었어요.","It rained. Still, it was fun."],["호텔에 도착했[는데] 방이 정말 작았어요.","I got to the hotel, and the room was really tiny."],["거기 추우[니까] 코트 가져가세요.","It's cold there, so take a coat."]],
     note:["Watch out: -(으)니까 is for advice (\"so take a coat\"). To tell what happened, use a new sentence with 그래서.","See also: the because lesson, the -는데 lesson, and the connectors lesson."]},
    {h:"Compare, react, ask back", p:"Compare the place with home using 보다 and 훨씬. -더라 says you found it out yourself, and a short question keeps your friend talking.",
     ex:[["거기는 서울[보다] [훨씬] 추웠어요.","It was much colder there than in Seoul."],["길을 [몰랐어요]. 그래서 [물었어요].","I didn't know the way. So I asked."],["거기 음식이 진짜 맛있[더라고요].","The food there was really good (I found out)."],["[그래서]? 그럼 짐은 어떻게 했어?","So? Then what did you do about your bag?"]],
     note:"See also: the compare lesson, the second irregulars lesson (추웠어요, 몰랐어요, 물었어요) and the trailing endings lesson (-더라, -거든)."},
    {h:"Friend or senior?", p:"With a friend it is 반말; with a senior or older coworker, add 요. The connectors stay the same and only the sentence ending changes.",
     t:[["Meaning","To a friend","To a senior"],["Was it fun?","재미있었어?","재미있었어요?"],["It rained every day.","비가 매일 왔어.","비가 매일 왔어요."],["It was cold, I found.","춥더라.","춥더라고요."],["I lost my bag, see.","짐을 잃어버렸거든.","짐을 잃어버렸거든요."]],
     note:"Watch out: -잖아요 can sound pushy with a senior. Use -거든요 or -더라고요 instead."}
  ],
  vocab:[["여행","trip, travel"],["다녀오다","to go and come back"],["돌아오다","to come back"],["공항","airport"],["비행기","airplane"],["호텔","hotel"],["짐","luggage, bags"],["잃어버리다","to lose"],["찾다","to find"],["날씨","weather"],["비","rain"],["바다","sea, beach"],["사진","photo"],["찍다","to take (a photo)"],["음식","food"],["선물","gift"],["마지막","the last"],["먼저","first"]],
  ex:[
    {k:"mc",q:"Tell a friend you got back yesterday.",c:["어제 돌아왔어.","어제 돌아와.","어제 돌아오었어.","어제 안 돌아왔어."],why:"돌아오다 in the past is [돌아왔어]: ㅗ + 았 merges into 왔. 어제 needs the past."},
    {k:"mc",q:"Say \"After I arrived at the hotel, I ate.\"",c:["호텔에 도착한 후에 밥을 먹었어요.","호텔에 도착하기 후에 밥을 먹었어요.","호텔에 도착했기 전에 밥을 먹었어요.","호텔에 도착한 전에 밥을 먹었어요."],why:"도착하다 ends in a vowel, so -[ㄴ 후에]: 도착[한 후에]."},
    {k:"mc",q:"Say \"I took photos before I left the hotel.\"",c:["호텔에서 나오기 전에 사진을 찍었어요.","호텔에서 나온 전에 사진을 찍었어요.","호텔에서 나오기 후에 사진을 찍었어요.","호텔에서 나왔기 전에 사진을 찍었어요."],why:"[-기 전에] goes on the bare stem and never takes 았/었."},
    {k:"mc",q:"비가 많이 왔어요. ___ 바다에 못 갔어요.",c:["그래서","그래도","근데","그럼"],why:"The rain is the reason for not going, so [그래서] (so)."},
    {k:"mc",q:"\"It rained every day. Still, it was fun.\"",c:["비가 매일 왔어요. 그래도 재미있었어요.","비가 매일 왔어요. 그래서 재미있었어요.","비가 매일 왔어요. 그럼 재미있었어요.","비가 매일 왔어요. 그러니까 재미있었어요."],why:"[그래도] means \"still, even so\". 그래서 would make the rain the reason it was fun."},
    {k:"mc",q:"A friend is about to go there. Say \"It's cold there, so take a coat.\"",c:["거기 추우니까 코트 가져가.","거기 추워서 코트 가져가.","거기 춥니까 코트 가져가.","거기 추으니까 코트 가져가."],why:"춥다 is a ㅂ stem: 추[c:우]니까. A reason that leads into advice takes -(으)니까, not -아서."},
    {k:"mc",q:"Say \"It was much colder there than in Seoul.\" (The trip is over.)",c:["거기는 서울보다 훨씬 추웠어요.","거기는 서울이 훨씬 추웠어요.","거기는 서울보다 훨씬 추워요.","거기는 서울보다 훨씬 춥었어요."],why:"[보다] goes on Seoul, the thing compared against. 춥다 + past is 추[c:웠]어요."},
    {k:"mc",q:"Say \"I listened to music on the plane.\"",c:["비행기에서 음악을 들었어요.","비행기에서 음악을 듣었어요.","비행기에서 음악을 들어요.","비행기에서 음악을 듣어요."],why:"듣다 is a ㄷ stem: ㄷ becomes ㄹ before a vowel, so [들]었어요. 들어요 is the present."},
    {k:"mc",q:"Say \"I didn't know the way.\"",c:["길을 몰랐어요.","길을 모랐어요.","길을 몰렀어요.","길을 몰라요."],why:"모르다 is a 르 stem: 모르 + 았 becomes [몰랐]어요 (an extra ㄹ, and 아 because of the ㅗ). 몰라요 is the present."},
    {k:"mc",q:"You tried the food yourself. Tell a friend: \"The food there was really good.\"",c:["거기 음식 진짜 맛있더라.","거기 음식 진짜 맛있잖아.","거기 음식 진짜 맛있니까.","거기 음식 진짜 맛있기 전에."],why:"[-더라] is for something you found out yourself."},
    {k:"build",q:"I lost my bag. So I bought clothes first.",ok:["짐을 잃어버렸어요. 그래서 먼저 옷을 샀어요."],x:["그래도"]},
    {k:"build",q:"(To a friend) It was much colder there than in Seoul.",ok:["거기는 서울보다 훨씬 추웠어","서울보다 거기는 훨씬 추웠어"],x:["더웠어"]}
  ],
  pool:[
    {k:"mc",q:"덥다 in the polite past",c:["더웠어요","덥었어요","더왔어요","더워었어요"],why:"ㅂ stems: ㅂ becomes 우, and 우 + 었 merges into [웠]: 더[c:웠]어요."},
    {k:"mc",q:"호텔에 도착했___ 방이 정말 작았어요. (setting the scene)",c:["는데","니까","거든","더라"],why:"[-는데] gives the background, then the news."},
    {k:"mc",q:"Your senior asks 여행 재미있었어요? How do you answer?",c:["네, 재미있었어요.","응, 재미있었어.","네, 재미있었어?","응, 재미있어요."],why:"A senior gets 요 (해요). 응, 재미있었어 is for a friend."},
    {k:"mc",q:"삼 일 ___ 짐을 찾았어요. (three days later)",c:["후에","전에","보다","중에서"],why:"After an amount of time, [후에] means \"later\". 전에 would mean \"ago\"."},
    {k:"mc",q:"A friend asks why you stayed in. They don't know about your bag. You say:",c:["짐을 잃어버렸거든.","짐을 잃어버렸잖아.","짐을 잃어버렸더라.","짐을 잃어버리기 전에."],why:"[-거든] gives a reason the listener doesn't know yet. -잖아 is for things they already know."}
  ],
  poolN:3,
  say:[
    {en:"I got back yesterday.", ko:"어제 [돌아왔어요].", ban:"어제 [돌아왔어].", hint:"돌아오다 + past"},
    {en:"Was the trip fun?", ko:"여행 [재미있었어요]?", ban:"여행 [재미있었어]?", note:"With a friend: 재미있었어? With a senior or a coworker: 재미있었어요?"},
    {en:"It rained every day.", ko:"매일 비가 [왔어요].", ban:"매일 비가 [왔어].", hint:"오다 also means \"to rain\" with 비가"},
    {en:"After I arrived at the airport, I went to the hotel.", ko:"공항에 도착[한 후에] 호텔에 갔어요.", ban:"공항에 도착[한 후에] 호텔에 갔어.", hint:"vowel stem + ㄴ 후에"},
    {en:"The food there was really good (I found out).", ko:"거기 음식이 진짜 맛있[더라고요].", ban:"거기 음식이 진짜 맛있[더라].", note:"-더라고요 is polite, for a senior or coworker. -더라 is for a friend."},
    {en:"It was much colder there than in Seoul.", ko:"거기는 서울[보다] [훨씬] 추웠어요.", ban:"거기는 서울[보다] [훨씬] 추웠어.", hint:"보다 goes on Seoul; 춥다 is a ㅂ stem"},
    {en:"I lost my bag. So I bought clothes first.", ko:"짐을 잃어버렸어요. [그래서] 먼저 옷을 샀어요.", ban:"짐을 잃어버렸어. [그래서] 먼저 옷을 샀어.", alt:["짐을 잃어버렸어요. 그래서 옷을 먼저 샀어요."], banAlt:["짐을 잃어버렸어. 그래서 옷을 먼저 샀어."]},
    {en:"I got to the hotel, and it rained a lot. So I couldn't go to the beach.", ko:"호텔에 도착했[는데] 비가 많이 왔어요. [그래서] 바다에 못 갔어요.", ban:"호텔에 도착했[는데] 비가 많이 왔어. [그래서] 바다에 못 갔어.", hint:"set the scene with -는데, then the result"}
  ],
  dlg:[
    {
      title:"Back from the trip",
      scene:"민수 meets 지은, who got back from a trip yesterday. They are friends the same age, so they talk in 반말.",
      cast:[["민수","ban"],["지은","ban"]],
      lines:[
        ["민수","지은아! 여행 잘 [다녀왔어]?","Jieun! Did you get back from the trip okay?"],
        ["지은","응, 어제 [돌아왔어]. 근데 비가 거의 매일 [왔어].","Yeah, I got back yesterday. But it rained almost every day."],
        ["민수","진짜? 그럼 바다는 [못] 갔어?","Really? Then you couldn't go to the beach?"],
        ["지은","마지막 날에는 비가 안 [왔어]. [그래서] 그날 갔어.","It didn't rain on the last day. So we went that day."],
        ["민수","다행이다! 거기 안 [추웠어]?","What a relief! Wasn't it cold there?"],
        ["지은","[추웠어]. 서울[보다] [훨씬] 추웠어. 근데 음식은 진짜 맛있[더라].","It was cold. Much colder than Seoul. But the food was really good."],
        ["민수","그래? 뭐 [먹었어]?","Oh yeah? What did you eat?"],
        ["지은","생선. 사진도 [찍었어].","Fish. I took photos, too."],
        ["민수","와, 진짜 부럽다!","Wow, I'm jealous!"]
      ],
      clean:[
        ["민수","지은아, 여행 잘 [다녀왔어]?","Jieun, did you get back from the trip okay?"],
        ["지은","응, 어제 [돌아왔어]. 그런데 비가 거의 매일 [왔어].","Yes, I got back yesterday. But it rained almost every day."],
        ["민수","정말? 그러면 바다에는 [못] 갔어?","Really? Then you couldn't go to the beach?"],
        ["지은","마지막 날에는 비가 안 [왔어]. [그래서] 그날 바다에 갔어.","It didn't rain on the last day. So we went to the beach that day."],
        ["민수","다행이다. 거기는 안 [추웠어]?","What a relief. Wasn't it cold there?"],
        ["지은","[추웠어]. 서울[보다] [훨씬] 추웠어. 그런데 음식은 정말 맛있[더라].","It was cold. It was much colder than Seoul. But the food was really good."],
        ["민수","그래? 뭐 [먹었어]?","Oh yeah? What did you eat?"],
        ["지은","생선을 [먹었어]. 사진도 [찍었어].","I ate fish. I took photos, too."],
        ["민수","와, 정말 부럽다!","Wow, I'm jealous!"]
      ],
      q:[
        {q:"What was the weather like on the trip?",c:["It rained almost every day","It was sunny every day","It snowed on the last day","It was very hot"],why:"비가 거의 매일 왔어: it rained almost every day.",cwhy:"비가 거의 매일 왔어: it rained almost every day."},
        {q:"When did Jieun go to the beach?",c:["On the last day","On the first day","Every day","She never went"],why:"마지막 날에는 비가 안 왔어. 그래서 그날 갔어.",cwhy:"마지막 날에는 비가 안 왔어. 그래서 그날 바다에 갔어."},
        {q:"What does Jieun say about the food?",c:["It was really good","It was too spicy","It was cold","She didn't eat there"],why:"음식은 진짜 맛있더라: the food was really good, she found.",cwhy:"음식은 정말 맛있더라: the food was really good, she found."}
      ],
      note:"See also: the Talk lessons. In real speech 지은 drops 바다에 (그날 갔어) because Minsu knows what she means. Switch to Clean to see the full sentences."
    },
    {
      title:"Telling a senior",
      scene:"At work, a senior coworker asks 지은 about her trip. 지은 speaks politely to the senior and in 반말 to 민수, who knows the story.",
      cast:[["민수","ban"],["지은","ban"],["선배","yo","senior coworker"]],
      lines:[
        ["선배","지은 씨, 여행 [다녀왔어요]?","Jieun, did you get back from your trip?"],
        ["지은","네, 어제 [돌아왔어요].","Yes, I got back yesterday.","yo"],
        ["선배","[재미있었어요]?","Was it fun?"],
        ["지은","네. 근데 비가 거의 매일 [왔어요]. [그래서] 호텔에 많이 있었어요.","Yes. But it rained almost every day. So I was in the hotel a lot.","yo"],
        ["민수","아, 지은아, 너 짐도 [잃어버렸잖아].","Oh, Jieun, you lost your bag, too, remember?"],
        ["선배","어머, 정말요? 그럼 옷은 어떻게 했어요?","Oh, really? Then what did you do about clothes?"],
        ["지은","먼저 옷을 [샀어요]. 삼 일 [후에] 짐을 찾았어요.","I bought clothes first. I found my bag three days later.","yo"],
        ["선배","아, 다행이에요.","Oh, what a relief."],
        ["지은","네. [그래도] 음식은 정말 [맛있었어요].","Yes. Still, the food was really good.","yo"]
      ],
      clean:[
        ["선배","지은 씨, 여행 [다녀왔어요]?","Jieun, did you get back from your trip?"],
        ["지은","네, 어제 [돌아왔어요].","Yes, I got back yesterday.","yo"],
        ["선배","여행이 [재미있었어요]?","Was the trip fun?"],
        ["지은","네. 그런데 비가 거의 매일 [왔어요]. [그래서] 호텔에 많이 있었어요.","Yes. But it rained almost every day. So I was in the hotel a lot.","yo"],
        ["민수","지은아, 너는 짐도 [잃어버렸잖아].","Jieun, you lost your bag, too, remember?"],
        ["선배","어머, 정말요? 그러면 옷은 어떻게 했어요?","Oh, really? Then what did you do about clothes?"],
        ["지은","먼저 옷을 [샀어요]. 삼 일 [후에] 짐을 찾았어요.","I bought clothes first. I found my bag three days later.","yo"],
        ["선배","아, 다행이에요.","Oh, what a relief."],
        ["지은","네. [그래도] 음식은 정말 [맛있었어요].","Yes. Still, the food was really good.","yo"]
      ],
      q:[
        {q:"What did Jieun lose?",c:["Her bag","Her phone","Her coat","Her ticket"],why:"짐도 잃어버렸잖아: she lost her bag, too.",cwhy:"짐도 잃어버렸잖아: she lost her bag, too."},
        {q:"What did she do first about clothes?",c:["She bought some","She borrowed some","She waited","She wore the same ones"],why:"먼저 옷을 샀어요: she bought clothes first.",cwhy:"먼저 옷을 샀어요: she bought clothes first."},
        {q:"When did she find her bag?",c:["Three days later","The next day","On the last day","She never did"],why:"삼 일 후에 짐을 찾았어요: three days later she found it.",cwhy:"삼 일 후에 짐을 찾았어요: three days later she found it."}
      ],
      note:"The same story, two levels: 지은 says 왔어요 and 샀어요 to the senior, and would say 왔어 and 샀어 to 민수. 선배 is a generic senior (at work you would use their title); 씨 after a name is how a senior speaks politely to a colleague."
    }
  ],
  roles:[
    {title:"Rain every day", setup:"민수 and 지은 meet the day after 지은 got back from a trip. They are friends, so both use 반말.",
     a:{who:"지은", en:"just back from a trip", lv:"ban", goal:"Tell the story: when you got back, what the weather was like, what you did, and how it was. Compare it with Seoul.",
        use:["어제 [돌아왔어]","비가 [왔는데] ...","... [후에] ...","[그래서] ...","서울[보다] [훨씬] ..."],
        secret:"It rained every day, so none of your plans worked. Tell what you did instead, and say whether it was still fun."},
     b:{who:"민수", en:"friend who wants to hear all about it", lv:"ban", goal:"Ask how the trip was, react, and keep asking follow-up questions. Find out what the food was like.",
        use:["여행 [재미있었어]?","진짜?","[그래서]?","뭐 [먹었어]?","거기 [추웠어]?"],
        secret:"You want to go to the same place next month. By the end, decide whether you still want to go or change your plan."}},
    {title:"Lost bag", setup:"Over coffee, 지은 tells 민수 what happened at the airport on her trip. Both use 반말.",
     a:{who:"지은", en:"traveler with a lost bag", lv:"ban", goal:"Tell what happened in order: the flight, the airport, the hotel. Say why you did things the way you did.",
        use:["공항에 [도착했는데] ...","짐을 [잃어버렸어]","[그래서] 먼저 ...","삼 일 [후에] ...","[그래도] ..."],
        secret:"Your bag didn't come at the airport. You bought clothes first and got the bag back three days later."},
     b:{who:"민수", en:"friend who is listening", lv:"ban", goal:"React, ask what she did about it, and tell her about a trip of your own to compare.",
        use:["와, 진짜?","그럼 [어떻게 했어]?","[그래서]?","나는 ... [보다] ...","나도 ... [잃어버렸는데] ..."],
        secret:"You lost your bag on a trip once too, but it never came back. Compare what you did."}},
    {title:"Telling a coworker", setup:"Monday at work. You arrive a little late, and a senior asks about your trip. You speak politely (해요) to your senior.",
     a:{who:"후배", en:"coworker back from a trip", lv:"yo", goal:"Tell your senior about the trip in order, and explain politely why you are a little late today.",
        use:["지난주에 [다녀왔어요]","도착한 [후에] ...","비가 [왔는데] ...","[그래서] ...","... [거든요]"],
        secret:"Your flight home was late, so you came back one day later than planned. Say why, politely."},
     b:{who:"선배", en:"senior coworker", lv:"yo", goal:"Ask about the trip politely, ask why the coworker looks tired, and ask for one tip.",
        use:["여행 [재미있었어요]?","거기 날씨는 어땠어요?","왜 [늦었어요]?","[그래서] ...?","... 뭐가 [제일] 맛있었어요?"],
        secret:"You are going to the same place next month. Ask what to bring, and use what you hear to decide."}}
  ],
  plan:[
    ["5","Warm-up","Ask each other 여행 좋아해요? and 어디에 갔어요? Answering in English is fine; the point is to hear the questions."],
    ["8","Teach","Slides 1 to 5. Tell one real or made-up trip in three sentences using 후에, 그래서 and 보다."],
    ["7","Dialogue","Dialogue tab. Listen first and answer the questions, then Role-play both scenes: one of you is 민수, the other 지은. Swap and go again."],
    ["5","Say it","Say it tab, polite first, then 반말. Notice which of the 8 sentences you would say to a senior."],
    ["10","Role cards","Role cards tab. Do the two friend cards in 반말 and the coworker card in 해요. Read only your own card, open your twist, and keep the story going with 그래서? and 진짜?"],
    ["5","Check","Practice tab."]
  ],
  talk:[
    ["여행 좋아해요?","Do you like traveling?","네, 좋아해요. 바다에 가요.","Yes, I do. I go to the sea.","어디에 갔어요?","Where did you go?"],
    ["지난 여행 재미있었어요?","Was your last trip fun?","네, 정말 재미있었어요.","Yes, it was really fun.","어디가 제일 좋았어요?","Which place was the best?"],
    ["여행에서 사진을 많이 찍어요?","Do you take lots of photos on trips?","네, 많이 찍어요.","Yes, I take a lot.","어디에서 찍었어요?","Where did you take them?"],
    ["비행기를 좋아해요?","Do you like airplanes?","아니요, 안 좋아해요.","No, I don't.","왜요?","Why?"],
    ["여행에서 돌아온 후에 뭐 해요?","What do you do after you come back from a trip?","먼저 쉬어요. 그리고 사진을 봐요.","I rest first. And then I look at my photos.","선물도 사요?","Do you buy gifts, too?"],
    ["그때 날씨가 좋았어요?","Was the weather good then?","아니요, 비가 왔어요. 그래서 못 나갔어요.","No, it rained. So I couldn't go out.","그래도 재미있었어요?","Was it still fun?"],
    ["집하고 여행, 뭐가 더 좋아요?","Which do you like more, home or a trip?","저는 집보다 여행이 더 좋아요.","I like a trip more than home.","왜요?","Why?"],
    ["여행에서 뭐가 제일 맛있었어요?","What was the tastiest thing on your trip?","생선이 제일 맛있었어요. 근데 좀 매웠어요.","The fish was the tastiest. But it was a bit spicy.","그 음식은 서울에도 있어요?","Is that dish in Seoul, too?"]
  ],
  after:"If the order of events felt shaky, go back to the before and after lesson and the past lesson. For 그래서 and 그래도, see the connectors lesson. For -더라 and -거든, see the trailing endings lesson. For 추웠어요, 들었어요 and 몰랐어요, see the second irregulars lesson."
});
