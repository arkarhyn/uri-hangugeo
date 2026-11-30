"use strict";
/* ---- Scenarios: no new grammar, several lessons in one situation ---- */
LESSONS.push({
  id:"directions", unit:4, ko:"길 찾기", title:"Finding your way",
  blurb:"Ask a stranger where something is, follow the answer, say where you're going and why, and tell a friend where to meet you.",
  needs:["eseo","itda","direction","requests","purpose","fillers"],
  src:[],
  goals:["Stop a stranger and ask where something is, gently, with 저기요 and 혹시","Follow simple directions (쭉, 오른쪽으로, 건너세요) and ask to hear them again","Say where you're going and why with -(으)러","Tell a friend in 반말 where you are and where to wait"],
  slides:[
    {h:"You're out and you need to find something", p:"You're in a neighbourhood you don't know well. You ask a stranger, follow the answer, say where you're headed, and then tell a friend where to find you.",
     note:"See also: Where things are, Going places, Doing something at a place, Do this, don't do that, Going somewhere to do something, and Thinking out loud."},
    {h:"Get their attention, then ask where", p:"Start with 저기요 or a stretched 저..., and add 혹시 to make the question gentle. The question itself is the pattern from Where things are.",
     ex:[["[저기요], 지하철역이 어디에 [있어요]?","Excuse me, where is the subway station?"],["저... [혹시] 근처에 약국 [있어요]?","Um... is there a pharmacy nearby, by any chance?"],["저... 이 근처에 편의점 [있어요]?","Um... is there a convenience store near here?"],["[여기서] 멀어요?","Is it far from here?"]],
     note:"See also: the Where things are lesson and Thinking out loud."},
    {h:"Follow the answer", p:"The answer is mostly requests with -(으)세요, plus (으)로 for the direction. 분 걸려요 tells you how long it takes.",
     ex:[["쭉 가세요. 그리고 [오른쪽으로] 가세요.","Go straight. Then go to the right."],["횡단보도를 [건너세요].","Cross at the crosswalk."],["약국은 은행 [옆에] 있어요.","The pharmacy is next to the bank."],["여기서 오 분 [걸려요].","It takes five minutes from here."]],
     note:["Missed it? Say 잠깐만요. 다시 말해 [주세요]. (Hang on. Please say it again.)","See also: Going places and Do this, don't do that.","See also: the Subway and on foot topic, for the same words on a whole trip across Seoul."]},
    {h:"Where you're going, and why", p:"Place + 에 + 가요, and -(으)러 for the reason. The place can come before or after the reason.",
     ex:[["약 사[러] 약국에 가요.","I'm going to the pharmacy to buy medicine."],["친구 만나[러] 지하철역에 가요.","I'm going to the subway station to meet a friend."],["물 사[러] 편의점에 갔어요.","I went to the convenience store to buy water."],["점심 먹[으러] 식당에 가요.","I'm going to a restaurant to eat lunch."]],
     note:"See also: Going somewhere to do something and Going places."},
    {h:"A stranger or a friend?", p:"A stranger or an older person gets 해요, and so does everything you say to them. A friend gets 반말, and the same tools shrink: 어디야?, 기다려, 와.",
     t:[["Stranger (해요)","Friend (반말)","Meaning"],["어디에 있어요?","어디에 있어[x:요]?","where is it?"],["은행 앞에 있어요","은행 앞에 있어[x:요]","I'm in front of the bank"],["여기서 기다리세요","여기서 기다[c:려]","wait here"],["빨리 오세요","빨리 [c:와]","come quickly"],["약 사러 가요","약 사러 가[x:요]","I'm going to buy medicine"]],
     ex:[["지금 어디[야]? — 은행 앞[에] 있어.","Where are you now? — I'm in front of the bank."],["편의점 앞[에서] 기다려.","Wait in front of the convenience store."]],
     note:["Watch out: 은행 앞[에] 있어 is being somewhere. 은행 앞[에서] 기다려 is doing something there. Being takes 에, doing takes 에서.","See also: the casual speech lesson (반말) and Doing something at a place."]}
  ],
  vocab:[["지하철역","subway station"],["약국","pharmacy"],["은행","bank"],["편의점","convenience store"],["근처","near, nearby"],["쭉","straight on"],["횡단보도","crosswalk"],["건너다","to cross"],["반대쪽","the opposite side"],["이쪽 / 저쪽","this way / that way"],["오른쪽 / 왼쪽","right / left"],["앞 / 옆 / 뒤","in front of / next to / behind"],["분","minute(s)"],["걸리다","to take (time)"],["기다리다","to wait"],["약","medicine"],["문 닫다","to close (a shop)"]],
  ex:[
    {k:"mc",q:"You stop a stranger on the street to ask where the pharmacy is. Which is right?",c:["저기요, 약국이 어디에 있어요?","야, 약국이 어디에 있어?","저기요, 약국이 어디에서 있어요?","저기요, 약국이 어디에 가요?"],why:"A stranger gets [저기요] and 해요. 있다 takes 에, not 에서."},
    {k:"mc",q:"You want to ask very gently, \"Is there a pharmacy near here, by any chance?\"",c:["저... 혹시 근처에 약국 있어요?","저... 혹시 근처에서 약국 있어요?","저... 혹시 근처에 약국 가요?","저... 혹시 근처에 약국 주세요?"],why:"[저]... and [혹시] soften the question, and 있다 takes 에."},
    {k:"mc",q:"The passer-by says 쭉 가세요. 그리고 오른쪽으로 가세요. What do you do?",c:["Go straight, then turn right","Turn right, then go straight","Wait here","Cross the street and go left"],why:"쭉 가세요 is \"go straight\"; then 오른쪽[으로] 가세요 is \"go to the right\"."},
    {k:"mc",q:"The passer-by says 편의점은 은행 옆에 있어요. Where is the convenience store?",c:["Next to the bank","In front of the bank","Behind the bank","Inside the bank"],why:"[옆에] is \"next to\": the reference object (은행) comes first."},
    {k:"mc",q:"반대쪽___ 가세요. (go to the opposite side)",c:["으로","로"],why:"반대쪽 ends in ㄱ, so it takes 으로."},
    {k:"mc",q:"You're on the phone with a friend. Which is natural for \"Wait in front of the convenience store\"?",c:["편의점 앞에서 기다려.","편의점 앞에 기다려.","편의점 앞에서 기다려요.","편의점 앞에서 기다리지 마."],why:"Waiting is something you do there, so 에서. To a friend, drop the 요."},
    {k:"mc",q:"\"I'm going to the pharmacy to buy medicine.\"",c:["약 사러 약국에 가요.","약 사고 약국에 가요.","약 사러 약국에서 가요.","약 사러 약국에 있어요."],why:"[사러] + 가요 gives the reason. 사고 가요 would mean buy first, then go."},
    {k:"mc",q:"Your friend calls: 지금 어디야? You're in front of the bank. You say...",c:["은행 앞에 있어.","은행 앞에 있어요.","은행 앞에서 있어.","은행 앞에 가."],why:"A friend gets 반말, and being somewhere takes 에: [은행 앞에 있어]."},
    {k:"mc",q:"\"It takes five minutes from here.\"",c:["여기서 오 분 걸려요.","여기서 오 시간 걸려요.","여기에 오 분 걸려요.","여기서 다섯 분 걸려요."],why:"[여기서] means \"from here\". 분 takes sino numbers (오 분); 시간 is hours."},
    {k:"mc",q:"You didn't catch the directions. What do you say to the passer-by?",c:["잠깐만요. 다시 말해 주세요.","잠깐만요. 다시 말하지 마세요.","잠깐만요. 다시 말해 줘.","잠깐만요. 다시 말했어요."],why:"A favor for you is -아/어 [주세요]. 줘 is for a friend; 말하지 마세요 means don't."},
    {k:"build",q:"Is there a pharmacy near here, by any chance?",ok:["혹시 이 근처에 약국 있어요?","이 근처에 혹시 약국 있어요?"],x:["에서"]},
    {k:"build",q:"I'm going to the pharmacy to buy medicine.",ok:["약 사러 약국에 가요","약국에 약 사러 가요"],x:["사고"]}
  ],
  pool:[
    {k:"mc",q:"횡단보도___ 가세요. (go toward the crosswalk)",c:["로","으로"],why:"횡단보도 ends in a vowel, so 로."},
    {k:"mc",q:"A friend asks you to wait. Which is right?",c:["여기서 잠깐만 기다려.","여기서 잠깐만 기다려요.","여기에 잠깐만 기다려.","여기서 잠깐만 기다리지 마."],why:"To a friend, 기다려 (no 요), and waiting is an action, so 여기서."},
    {k:"mc",q:"\"Go straight.\"",c:["쭉 가세요.","쭉 가지 마세요.","쭉 갔어요.","쭉 가요세요."],why:"[가세요] is the polite request."},
    {k:"mc",q:"The passer-by says 그쪽으로 가지 마세요. What does that mean?",c:["Don't go that way.","Go that way.","It's that way.","I'm going that way."],why:"-지 마세요 means don't."},
    {k:"mc",q:"A friend says 나 친구 만나러 역에 가. What is the friend doing?",c:["Going to the station to meet someone","Meeting someone at home","Waiting at the station","Buying a ticket"],why:"[만나러] + 가 says why: to meet a friend."},
    {k:"mc",q:"왼쪽___ 가세요. (go to the left)",c:["으로","로"],why:"왼쪽 ends in ㄱ, so 으로."}
  ],
  poolN:3,
  say:[
    {en:"Excuse me, where is the bank?", ko:"[저기요], 은행이 어디에 [있어요]?", ban:"야, 은행이 어디에 [있어]?", alt:["저기요, 은행 어디에 있어요?"], banAlt:["은행 어디 있어?"], hint:"get attention, then ask with 있다", note:"저기요 is for a stranger. With a friend you'd start with their name or 야."},
    {en:"Where are you now?", ko:"지금 어디[에] 있어요?", ban:"지금 어디[야]?", alt:["지금 어디예요?"], banAlt:["지금 어디 있어?"], hint:"where + 있다", note:"Polite is for someone you don't know well. 어디야? is for a friend."},
    {en:"I'm in front of the bank.", ko:"은행 [앞에] 있어요.", ban:"은행 [앞에] 있어.", hint:"reference object first, then the position word"},
    {en:"Go to the right.", ko:"오른쪽[으로] 가세요.", ban:"오른쪽[으로] 가.", hint:"오른쪽 ends in a consonant", note:"가세요 is what you'd say to a stranger. 가 is for a friend."},
    {en:"Wait here a moment.", ko:"여기[서] 잠깐만 [기다려 주세요].", ban:"여기[서] 잠깐만 [기다려].", alt:["여기서 잠깐만 기다리세요."], hint:"waiting is an action at a place", note:"기다려 주세요 asks a stranger for a favor. 기다려 is for a friend."},
    {en:"I'm going to the pharmacy to buy medicine.", ko:"약 사[러] 약국에 가요.", ban:"약 사[러] 약국에 가.", alt:["약국에 약 사러 가요."], banAlt:["약국에 약 사러 가."], hint:"the reason + 러, then 가요"},
    {en:"Um... is there a convenience store near here, by any chance?", ko:"[저]... [혹시] 이 근처에 편의점 있어요?", ban:"[어]... [혹시] 이 근처에 편의점 있어?", alt:["저... 이 근처에 혹시 편의점 있어요?"], banAlt:["어... 이 근처에 혹시 편의점 있어?"], hint:"a hesitation sound, 혹시, then the question", note:"저... is for a stranger. With a friend, start with 어... or their name."},
    {en:"It's next to the bank. It takes five minutes from here.", ko:"은행 [옆에] 있어요. 여기[서] 오 분 걸려요.", ban:"은행 [옆에] 있어. 여기[서] 오 분 걸려.", hint:"where it is, then from here + + minutes", note:"Polite is how you'd answer a stranger. The 반말 version is for a friend."}
  ],
  dlg:[
    {
      title:"Asking the way",
      scene:"On a street in an unfamiliar neighbourhood. 민수 needs to buy medicine, and 지은 asks a passer-by. The friends use 반말 with each other and polite speech with the stranger.",
      cast:[["민수","ban"],["지은","ban"],["행인","yo","passer-by"]],
      lines:[
        ["민수","어... 지은아, 이 근처에 약국 [있어]?","Uh... Jieun, is there a pharmacy near here?"],
        ["지은","글쎄... 잘 모르겠어. 잠깐만.","Well... I'm not sure. Hang on."],
        ["지은","[저기요], [혹시] 이 근처에 약국 [있어요]?","Excuse me, is there a pharmacy near here, by any chance?","yo"],
        ["행인","약국이요? 네. 저쪽[으로] 쭉 [가세요].","A pharmacy? Yes. Go straight that way."],
        ["지은","저쪽이요?","That way?","yo"],
        ["행인","네. 횡단보도 [건너세요]. 은행 [옆에] 있어요.","Yes. Cross at the crosswalk. It's next to the bank."],
        ["지은","아, 은행 옆이요. 여기서 멀어요?","Oh, next to the bank. Is it far from here?","yo"],
        ["행인","아니요. 오 분 걸려요.","No. It takes five minutes."],
        ["지은","감사합니다!","Thank you!","yo"],
        ["민수","고마워, 지은아. 가자, 약 사[러] 가자!","Thanks, Jieun. Let's go, let's go buy medicine!"]
      ],
      clean:[
        ["민수","지은아, 이 근처에 약국이 [있어]?","Jieun, is there a pharmacy near here?"],
        ["지은","나는 잘 모르겠어.","I'm not sure."],
        ["지은","저기요, 이 근처에 약국이 [있어요]?","Excuse me, is there a pharmacy near here?","yo"],
        ["행인","네, 있어요. 저쪽[으로] 쭉 [가세요].","Yes, there is. Go straight that way."],
        ["지은","저쪽으로 가요?","That way?","yo"],
        ["행인","네. 횡단보도를 [건너세요]. 약국은 은행 [옆에] 있어요.","Yes. Cross at the crosswalk. The pharmacy is next to the bank."],
        ["지은","여기에서 멀어요?","Is it far from here?","yo"],
        ["행인","아니요, 오 분 걸려요.","No, it takes five minutes."],
        ["지은","감사합니다.","Thank you.","yo"],
        ["민수","지은아, 우리 약 사[러] 가자.","Jieun, let's go buy medicine."]
      ],
      q:[
        {q:"What is Minsu looking for?", c:["A pharmacy","A subway station","A bank","A convenience store"], why:"이 근처에 약국 있어?: is there a pharmacy near here?", cwhy:"이 근처에 약국이 있어?: is there a pharmacy near here?"},
        {q:"Where is it?", c:["Next to the bank","In front of the bank","Behind the crosswalk","Next to the subway station"], why:"은행 옆에 있어요: it's next to the bank.", cwhy:"약국은 은행 옆에 있어요: the pharmacy is next to the bank."},
        {q:"How long does it take?", c:["Five minutes","Fifteen minutes","One minute","Half an hour"], why:"오 분 걸려요: five minutes."}
      ],
      note:"The passer-by never says 약국 again after the first time: 은행 옆에 있어요, no subject. 지은 echoes 저쪽이요? to check the direction. Switch between As spoken and Clean to compare."
    },
    {
      title:"We're both here!",
      scene:"On the phone. 민수 and 지은 are meeting at the subway station, but they can't see each other. They're friends the same age, so it's 반말 the whole way.",
      cast:[["민수","ban"],["지은","ban"]],
      lines:[
        ["지은","민수야, 지금 어디야?","Minsu, where are you now?"],
        ["민수","나? 음... 지하철역 [앞에] 있어. 너는?","Me? Hmm... I'm in front of the subway station. You?"],
        ["지은","나도 지하철역 앞[에] 있어. 근데 너 안 보여.","I'm in front of the subway station too. But I can't see you."],
        ["민수","어? 잠깐만... 여기 은행 [옆에] 편의점이 있어.","Huh? Hang on... there's a convenience store next to the bank here."],
        ["지은","편의점? 여긴 편의점 없어... [아, 맞다]! 우리 반대쪽이야!","A convenience store? There isn't one here... Oh, right! We're on opposite sides!"],
        ["민수","그럼 이쪽[으로] 와! 나는 편의점 앞[에] 있어.","Then come this way! I'm in front of the convenience store."],
        ["지은","응. 오른쪽[으로] 가?","Okay. Do I go to the right?"],
        ["민수","아니, 왼쪽[으로] 가. 쭉 가.","No, go to the left. Straight on."],
        ["지은","응. 거기서 [기다려]. 이 분 걸려.","Okay. Wait there. It takes two minutes."],
        ["민수","좋아! 밥 먹[으러] 가자.","Great! Let's go eat."]
      ],
      clean:[
        ["지은","민수야, 지금 어디야?","Minsu, where are you now?"],
        ["민수","나는 지하철역 [앞에] 있어. 너는 어디에 있어?","I'm in front of the subway station. Where are you?"],
        ["지은","나도 지하철역 앞[에] 있어. 그런데 네가 안 보여.","I'm in front of the subway station too. But I can't see you."],
        ["민수","여기 은행 [옆에] 편의점이 있어.","There's a convenience store next to the bank here."],
        ["지은","여기에는 편의점이 없어. 우리는 반대쪽에 있어!","There's no convenience store here. We're on opposite sides!"],
        ["민수","그럼 이쪽[으로] 와. 나는 편의점 앞[에] 있어.","Then come this way. I'm in front of the convenience store."],
        ["지은","오른쪽[으로] 가?","Do I go to the right?"],
        ["민수","아니, 왼쪽[으로] 가. 쭉 가.","No, go to the left. Go straight on."],
        ["지은","응. 거기[에서] [기다려]. 이 분 걸려.","Okay. Wait there. It takes two minutes."],
        ["민수","좋아. 우리 밥 먹[으러] 가자.","Great. Let's go eat."]
      ],
      q:[
        {q:"Why can't they see each other?", c:["They're on opposite sides of the station","One of them is late","One is at a different station","They're in a building"], why:"여긴 편의점 없어... 반대쪽이야!: there's no convenience store here, it's the opposite side!", cwhy:"우리는 반대쪽에 있어!: we're on opposite sides!"},
        {q:"Where is Minsu?", c:["In front of the convenience store","In front of the bank","Next to the pharmacy","Inside the station"], why:"나는 편의점 앞에 있어: I'm in front of the convenience store."},
        {q:"Which way does Minsu tell Jieun to go?", c:["Left, then straight on","Right, then straight on","Back to the station","Across the crosswalk"], why:"아니, 왼쪽으로 가. 쭉 가.", cwhy:"아니, 왼쪽으로 가. 쭉 가."}
      ],
      note:"앞에 있어 (being somewhere) against 앞에서 기다려 (doing something there). 지은 asks 오른쪽으로 가? and gets a correction, a normal part of directions. 여긴 is short for 여기는."
    }
  ],
  roles:[
    {title:"The wrong way",
     setup:"A visitor is looking for a pharmacy and stops someone on the street. They are strangers, so both use polite speech.",
     a:{who:"관광객", en:"visitor", lv:"yo", goal:"You need a pharmacy. Get attention with [저기요], ask where it is, check you understood, and ask how far it is.",
        use:["[저기요]... 약국이 어디에 있어요?","[혹시] ... 있어요?","여기서 멀어요?","잠깐만요. 다시 말해 [주세요]."],
        secret:"You feel unwell and need medicine soon, so you want to know how long it takes."},
     b:{who:"행인", en:"passer-by", lv:"yo", goal:"Help the visitor. Say which way to go and how long it takes.",
        use:["쭉 [가세요]","[오른쪽으로] 가세요","횡단보도를 [건너세요]","... 분 걸려요"],
        secret:"The pharmacy on this street closed today (문 닫았어요). Send the visitor to the other pharmacy, on the opposite side (반대쪽), ten minutes from here."}},
    {title:"Which bank?",
     setup:"Two friends are meeting for dinner. They are on the phone, and neither can find the other.",
     a:{who:"민수", en:"friend", lv:"ban", goal:"You're waiting in front of a bank next to a convenience store. Tell your friend where you are and where to wait.",
        use:["지금 어디[야]?","은행 [앞에] 있어","편의점 [옆에] 있어","거기[서] 기다려"],
        secret:"You are not at the bank you first said. When your friend can't find you, tell them about the café that's behind you."},
     b:{who:"지은", en:"friend", lv:"ban", goal:"You can't see your friend. Ask where they are, say where you are, and work out where to meet.",
        use:["나 지금 ... [앞에] 있어","어디 있어?","[이쪽으로] 와","잠깐만... 아, 맞다!"],
        secret:"You are also in front of a bank, but a different one, with no convenience store near it. Neither of you will find the other until you notice."}},
    {title:"Water and a snack",
     setup:"A visitor is thirsty and asks an older woman where a shop is. She is a stranger and older, so both use polite speech.",
     a:{who:"손님", en:"visitor", lv:"yo", goal:"You want to buy water and a snack. Ask where the nearest convenience store is, and say what you're going there for with [사러].",
        use:["[저]... [혹시] 근처에 편의점 있어요?","물 사[러] 가요","여기서 멀어요?","감사합니다"]},
     b:{who:"할머니", en:"older woman", lv:"yo", goal:"You live nearby and know the area. Answer the visitor, and ask what for (뭐 사러 가요?).",
        use:["저쪽[으로] 가세요","...[옆에] 있어요","... 분 걸려요","뭐 사[러] 가요?"],
        secret:"The convenience store on this street closed. The closest one is at the subway station, five minutes, and you'd tell them to go there instead."}}
  ],
  plan:[
    ["5","Warm-up","Take turns: one of you names a place near where you live (은행, 편의점, 약국), the other says 저기요, ...이/가 어디에 있어요? out loud, stretching the 저... a little."],
    ["8","Teach","Slides 1 to 5. Say every example out loud. On slide 5, say each line first to a stranger, then to a friend."],
    ["7","Dialogue","Dialogue tab. Listen first and answer the questions, then Role-play: pick one scene, one of you takes 지은 (and the passer-by), the other takes 민수. Swap and go again."],
    ["5","Say it","Say it tab, polite first. For each sentence, decide who you'd say it to before you reveal."],
    ["10","Role cards","Role cards tab. Decide who's A and who's B and read only your own card. Talk until you both reach your goal, then swap cards. Open the twist only when you're stuck."],
    ["5","Check","Practice tab."]
  ],
  talk:[
    ["집 근처에 뭐가 있어요?","What is near your home?","은행하고 편의점이 있어요.","There's a bank and a convenience store.","약국도 있어요?","Is there a pharmacy too?"],
    ["지금 어디에 있어요?","Where are you right now?","집에 있어요. 책상 앞에 있어요.","I'm at home. I'm in front of my desk.","거기서 뭐 해요?","What are you doing there?"],
    ["보통 어디서 친구를 만나요?","Where do you usually meet friends?","보통 카페에서 만나요.","I usually meet at a café.","카페가 어디에 있어요?","Where is the café?"],
    ["집에서 지하철역까지 뭐로 가요?","How do you get from home to the subway station?","버스로 가요. 십 분 걸려요.","I take the bus. It takes ten minutes.","역에서 어디에 가요?","Where do you go from the station?"],
    ["오늘 어디에 가요?","Where are you going today?","편의점에 가요. 물 사러 가요.","I'm going to the convenience store. I'm going to buy water.","편의점이 어디에 있어요?","Where is the convenience store?"],
    ["지금 어디야? (친구가 전화로 물어요)","Where are you now? (a friend asks on the phone)","나 편의점 앞에 있어. 너는?","I'm in front of the convenience store. You?","거기서 기다려. 오 분 걸려.","Wait there. It takes five minutes."],
    ["길에서 모르는 사람한테 뭐라고 말해요?","What do you say to a stranger on the street?","저기요, 혹시 이 근처에 약국 있어요?","Excuse me, is there a pharmacy near here, by any chance?","여기서 멀어요?","Is it far from here?"],
    ["내일 친구를 만나러 어디에 가요?","Where are you going to meet a friend tomorrow?","내일 지하철역에 친구 만나러 가요. 역 앞에서 기다려요.","I'm going to the subway station to meet a friend tomorrow. We'll wait in front of the station.","몇 시에 만나요?","What time are you meeting?"]
  ],
  after:"If asking felt shaky, go back to Where things are (있어요 and the position words) and Thinking out loud (저기요, 혹시). For 가세요, 건너세요 and 주세요, see the requests lesson; for -(으)러, Going somewhere to do something; for (으)로 and 걸려요, Going places. For the friend lines, see Doing something at a place and the casual speech lesson (반말)."
});
