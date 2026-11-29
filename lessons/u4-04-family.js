"use strict";
/* ---- Scenarios: no new grammar, several lessons in one situation ---- */
LESSONS.push({
  id:"family", unit:4, ko:"친구 집 저녁", title:"Dinner at a friend's family home",
  blurb:"Greet a friend's parents, accept and try food, say you're full, make small talk and say thanks, while switching between 해요 with them and 반말 with your friend.",
  needs:["endings","honorifics","banmal","try","because","softeners","reacting"],
  src:[],
  goals:["Greet and thank a friend's parents politely: 처음 뵙겠습니다, 잘 먹겠습니다, 잘 먹었습니다","Accept food, try new dishes and say something nice about them","Say you're full or can't eat something, and give your reason politely","Switch between 해요 with the parents and 반말 with your friend, even in back-to-back lines"],
  slides:[
    {h:"Dinner at 지은's home", p:"You're a guest at 지은's family dinner. You greet her parents, eat what they offer, say you're full, chat a little and say thanks on your way out.",
     ex:[["안녕하세요. 처음 [뵙겠습니다].","Hello, nice to meet you. (to her parents)"],["지은아, 이거 진짜 맛있어!","Jieun, this is really good! (to your friend)"]],
     note:"See also: the endings lesson, the honorifics lesson, the casual speech lesson (반말), the trying lesson, the because lesson, Softeners and Reacting."},
    {h:"Greeting and mealtime phrases", p:"Her parents get honorific and humble forms. Say 감사합니다 for thanks, and call them 어머니 and 아버지 as a friend would.",
     t:[["Who","Korean","Meaning"],["Host","어서 [오세요]. 여기 [앉으세요].","Come in. Sit here."],["Host","맛있게 [드세요].","Enjoy your meal."],["You, before","[잘 먹겠습니다].","Thank you, I'll eat well."],["You, after","[잘 먹었습니다]. 감사합니다.","Thank you for the meal."],["You, leaving","안녕히 [계세요].","Goodbye. (to the ones staying)"]],
     note:"Watch out: honorifics never go on yourself. The host says 드세요 to you, but you say 저는 먹어요, not 저는 드세요."},
    {h:"Trying food and giving reasons", p:"Hosts offer with 드셔 보세요. Give a reason with -아서/어서 for why you can't, and -(으)니까 when a request follows it.",
     ex:[["이거 한번 [드셔 보세요].","Please try this one."],["이런 음식은 처음 먹어 [봤어요].","It's my first time trying this kind of food."],["아직 많[으니까] 더 드세요.","There's still plenty, so have more."],["생선 알레르기가 있[어서] 못 먹어요.","I can't eat fish because I'm allergic."]],
     note:["Watch out: a request can't follow -아서/어서. 많아서 드세요 is wrong; say 많으니까 드세요.","See also: the trying lesson and the because lesson."]},
    {h:"Softening and reacting", p:"좀 makes a request friendlier, and small reactions show you're listening. Keep 헐 and 대박 for 지은 only.",
     ex:[["물 [좀] 주세요.","Water, please."],["[그냥] 조금만 주세요.","Just a little, please."],["아 [진짜요]? 좋아요!","Oh really? That's nice!"],["[네네], 맞아요.","Yes, yes, that's right."]],
     note:["Watch out: 헐, 대박 and 그치 with her parents are too casual. Use 아 그래요? or 진짜요? instead.","See also: Softeners and Reacting."]},
    {h:"Who gets which level", p:"Her parents get 해요, and your friend gets 반말. Parents speak 반말 down to their own child, and children usually answer their parents in 반말 too.",
     t:[["Who to whom","Level","Example"],["민수 to her parents","해요","정말 맛있어요. 감사합니다."],["민수 to 지은","반말","이거 진짜 맛있어!"],["Her mom to 민수","해요","더 드세요."],["Her mom to 지은","반말","너도 많이 먹어."],["지은 to her mom","반말","알아, 엄마."]],
     ex:[["어머니, 이거 정말 맛있[어요].","Mom, this is really good. (민수 to her mom)"],["지은[아], 이거 진짜 맛있[어]!","Jieun, this is really good! (민수 to 지은, a moment later)"]],
     note:"See also: the casual speech lesson. Check who you're facing before the ending, because the ending is the only thing that changes."}
  ],
  vocab:[["어머니","mother (polite)"],["아버지","father (polite)"],["부모님","parents"],["과일","fruit"],["반찬","side dishes"],["국","soup"],["물","water"],["생선","fish"],["알레르기","allergy"],["더","more"],["조금","a little"],["많이","a lot"],["이제","now, by now"],["초대","invitation"],["맛있게 드세요","enjoy your meal"],["잘 먹겠습니다","I'll eat well (before eating)"],["잘 먹었습니다","I ate well (after eating)"],["안녕히 계세요","goodbye (to those staying)"]],
  ex:[
    {k:"mc",q:"You want to invite 지은's mom to try the fruit you brought.",c:["이거 한번 드셔 보세요.","이거 한번 먹어 봐.","이거 한번 드셔 봤어요.","이거 한번 드셔 볼 거예요."],why:"드시다 is the honorific verb, and -아/어 보세요 invites. 먹어 봐 is 반말, and the others say you tried it or will try it."},
    {k:"mc",q:"The food is on the table. What do you say to the host before you eat?",c:["잘 먹겠습니다.","잘 먹었습니다.","안녕히 계세요.","처음 뵙겠습니다."],why:"잘 먹겠습니다 (I'll eat well) comes before. 잘 먹었습니다 comes after."},
    {k:"mc",q:"You've finished. What do you say to the host?",c:["잘 먹었습니다.","잘 먹겠습니다.","맛있게 드세요.","어서 오세요."],why:"잘 먹었습니다: I ate well. 맛있게 드세요 is what the host says."},
    {k:"mc",q:"Her mom says 더 드세요. You're full. Which reply is polite and gives a reason?",c:["많이 먹어서 이제 괜찮아요.","많이 먹어서 이제 괜찮아.","많이 먹어서 이제 괜찮으세요.","많이 먹었어. 이제 됐어."],why:"-아서 gives the reason and 괜찮아요 is polite. The second is 반말, the third puts 으세요 on yourself, and the last is 반말."},
    {k:"mc",q:"Her mom: \"There's still plenty, so have more.\"",c:["아직 많으니까 더 드세요.","아직 많아서 더 드세요.","아직 많았어요 더 드세요.","아직 많으니까 더 먹었어요."],why:"A request after a reason takes -(으)니까: 많[으니까] 더 드세요. A -아서 reason can't be followed by a request."},
    {k:"mc",q:"Ask 지은's mom for water, nicely.",c:["물 좀 주세요.","물 좀 줘.","물이 좀 주세요.","물 좀 드세요."],why:"좀 + 주세요 makes a polite request. 줘 is for a friend, and 드세요 tells her to drink."},
    {k:"mc",q:"You turn to 지은 (your friend) and say that the food is really good.",c:["대박, 진짜 맛있어!","대박, 진짜 맛있어요!","대박, 진짜 맛있습니다!","아, 진짜 맛있으세요!"],why:"With your friend it's 반말: no 요. 맛있으세요 would put 시 on the food."},
    {k:"mc",q:"Which reaction is too casual to say to 지은's mom?",c:["헐, 대박!","아 그래요?","진짜요?","네네, 맞아요."],why:"헐 and 대박 are slang for friends. 아 그래요?, 진짜요? and 맞아요 are safe with anyone."},
    {k:"mc",q:"\"Jieun's mom is at home.\" (respectfully, to someone else)",c:["어머니께서 집에 계세요.","어머니가 집에 있어요.","어머니께서 집에 있어.","어머니께 집에 계세요."],why:"있다 becomes 계시다 for a respected person, and 께서 marks her as the subject."},
    {k:"mc",q:"You've never had this dish. What do you tell her mom?",c:["이거 처음 먹어 봤어요.","이거 처음 먹어 보세요.","이거 처음 먹어 볼까요.","이거 처음 먹었어요 봐요."],why:"먹어 봤어요 says you tried it. 먹어 보세요 is an invitation, and 볼까요 asks \"shall we?\""},
    {k:"build",q:"Thank you, I'll eat well.",ok:["감사합니다 잘 먹겠습니다","잘 먹겠습니다 감사합니다"],x:["먹었습니다"]},
    {k:"build",q:"I can't eat fish because I'm allergic.",ok:["생선 알레르기가 있어서 못 먹어요"],x:["있으니까","안"]}
  ],
  pool:[
    {k:"mc",q:"Her mom says 아, 그래요? What does she mean?",c:["Oh, is that so?","Oh, that's wrong.","Oh, let's go.","Oh, who is it?"],why:"아 그래요? is a polite reaction: \"oh, is that so?\""},
    {k:"mc",q:"Her mom says to her daughter: 지은아, 너도 많이 ___.",c:["먹어","드세요","먹습니다","드셔요"],why:"A parent talks to her own child in 반말: 먹어."},
    {k:"mc",q:"The host says 맛있게 드세요. What does it mean?",c:["Enjoy your meal.","I'll eat well.","Thank you for the meal.","Please sit here."],why:"드세요 is the honorific for eating, and 맛있게 means \"tastily\"."},
    {k:"mc",q:"You arrive late. What do you say to her dad?",c:["늦어서 죄송해요.","늦으니까 죄송해요.","늦어서 미안해.","늦으세요 죄송해요."],why:"Apologies and thanks take -아서/어서. 미안해 is 반말."},
    {k:"mc",q:"Her dad opens the door. What do you say first?",c:["안녕하세요. 처음 뵙겠습니다.","안녕. 처음 봐.","어서 오세요.","잘 먹었습니다."],why:"처음 뵙겠습니다 is the humble first-meeting phrase. 어서 오세요 is what he says."}
  ],
  poolN:3,
  say:[
    {en:"Water, please.", ko:"물 [좀] 주세요.", ban:"물 [좀] 줘.", hint:"좀 makes it friendlier", note:"To 지은's mom: 주세요. To 지은: 줘."},
    {en:"Enjoy your meal.", ko:"맛있게 [드세요].", ban:"맛있게 [먹어].", hint:"the honorific verb for eating", note:"The host says 드세요 to you. Between friends it's 맛있게 먹어."},
    {en:"Oh really? That's nice!", ko:"아 [진짜요]? 좋아요!", ban:"아 [진짜]? 좋다!", hint:"a reaction that invites more", note:"진짜요 to her parents, 진짜 to 지은."},
    {en:"Try this one.", ko:"이거 한번 [드셔 보세요].", ban:"이거 한번 [먹어 봐].", hint:"-아/어 보세요, with the honorific verb for the parent", note:"드셔 보세요 is for her parents. To 지은, say 먹어 봐."},
    {en:"It's my first time trying this. It's really good.", ko:"이건 처음 먹어 [봤어요]. 정말 맛있어요.", ban:"이건 처음 먹어 [봤어]. 진짜 맛있어.", alt:["이거 처음 먹어 봤어요. 정말 맛있어요."], banAlt:["이거 처음 먹어 봤어. 진짜 맛있어."], hint:"-아/어 보다 in the past"},
    {en:"I'm sorry, I can't eat fish.", ko:"죄송해요, 생선을 [못] 먹어요.", ban:"미안, 생선을 [못] 먹어.", hint:"못 + verb", note:"죄송해요 to her parents, 미안 to 지은."},
    {en:"I'm allergic to fish, so I can't eat it. I'm sorry.", ko:"생선 알레르기가 있[어서] 못 먹어요. 죄송해요.", ban:"생선 알레르기가 있[어서] 못 먹어. 미안.", hint:"reason with -아서/어서, then the result", note:"With 지은 you would just say 미안."},
    {en:"I've eaten a lot, so I'm fine now. It was really good. Thank you for the meal.", ko:"많이 먹[어서] 이제 괜찮아요. 정말 맛있었어요. [잘 먹었습니다].", ban:"많이 먹[어서] 이제 괜찮아. 진짜 맛있었어. 잘 [먹었어].", hint:"a reason, a compliment and thanks", note:"잘 먹었습니다 is for her parents. To 지은, 잘 먹었어 is fine."}
  ],
  dlg:[
    {
      title:"Sitting down to eat",
      scene:"At 지은's family table. 민수 is polite with her mom, and speaks 반말 with 지은. Her mom speaks 반말 to 지은, and 지은 answers her mom in 반말 too.",
      cast:[["민수","yo"],["지은","ban"],["지은 어머니","yo","Jieun's mom"]],
      lines:[
        ["지은 어머니","자, [앉으세요]. 많이 [드세요].","Come on, sit down. Eat a lot."],
        ["민수","네, 감사합니다. [잘 먹겠습니다]!","Yes, thank you. I'll eat well!"],
        ["지은 어머니","이거 한번 [드셔 보세요]. 집에서 만들었어요.","Try this one. I made it at home."],
        ["민수","아, 진짜 맛있어요! 이런 거 처음 먹어 [봤어요].","Oh, it's really good! It's my first time trying something like this."],
        ["지은 어머니","아, 그래요? 아직 많[으니까] 더 [드세요].","Oh, is that so? There's still plenty, so have more."],
        ["지은","민수야, 어때? 맛있어?","Minsu, how is it? Is it good?"],
        ["민수","[대박], 진짜 맛있어!","Wow, it's really good!","ban"],
        ["지은","[그치]? 우리 엄마 요리 진짜 잘해.","Right? My mom cooks really well."],
        ["지은 어머니","지은아, 너도 많이 [먹어].","Jieun, you eat a lot too.","ban"],
        ["지은","아, 엄마, 알아. 먹어, 먹어.","Yes, I know, Mom. I'm eating, I'm eating."]
      ],
      clean:[
        ["지은 어머니","민수 씨, 여기 [앉으세요]. 많이 [드세요].","Minsu, please sit here. Please eat a lot."],
        ["민수","네, 감사합니다. [잘 먹겠습니다].","Yes, thank you. I'll eat well."],
        ["지은 어머니","이 음식을 한번 [드셔 보세요]. 집에서 만들었어요.","Please try this dish. I made it at home."],
        ["민수","정말 맛있어요. 이런 음식은 처음 먹어 [봤어요].","It's really good. It's my first time trying this kind of food."],
        ["지은 어머니","그래요? 아직 많[으니까] 더 [드세요].","Is that so? There's still plenty, so have more."],
        ["지은","민수야, 어때? 맛있어?","Minsu, how is it? Is it good?"],
        ["민수","[대박], 정말 맛있어!","Wow, it's really good!","ban"],
        ["지은","[그치]? 우리 엄마는 요리를 정말 잘해.","Right? My mom cooks really well."],
        ["지은 어머니","지은아, 너도 많이 [먹어].","Jieun, you eat a lot too.","ban"],
        ["지은","엄마, 알아. 많이 [먹어].","I know, Mom. I'm eating a lot."]
      ],
      q:[
        {q:"Where was the dish made?", c:["At home","At a restaurant","At the market","Minsu brought it"], why:"집에서 만들었어요: I made it at home.", cwhy:"집에서 만들었어요: I made it at home."},
        {q:"Has Minsu had this kind of food before?", c:["No, it's his first time","Yes, many times","Yes, once","He can't eat it"], why:"이런 거 처음 먹어 봤어요: first time trying this.", cwhy:"이런 음식은 처음 먹어 봤어요: first time trying this kind of food."},
        {q:"How does Jieun answer her mom?", c:["In 반말, as she does with Minsu","Politely, with 요","Formally, with 습니다","She doesn't answer"], why:"엄마, 알아: no 요, so she answers her mom in 반말, as she does with Minsu.", cwhy:"엄마, 알아: no 요, so she answers her mom in 반말, as she does with Minsu."}
      ],
      note:"See also: Reacting. Minsu says 대박 only after turning to 지은, one line after the polite 맛있어요. Her mom switches too: 해요 to 민수, 반말 to her daughter, and 지은 answers her in 반말."
    },
    {
      title:"Full, and leaving",
      scene:"Later at the table. 민수 can't eat fish. He declines politely, makes small talk with her mom and says goodbye, then turns to 지은.",
      cast:[["민수","yo"],["지은","ban"],["지은 어머니","yo","Jieun's mom"]],
      lines:[
        ["지은 어머니","민수 씨, 이 생선도 한번 [드셔 보세요].","Minsu, try this fish too."],
        ["민수","아, 죄송해요. 저 생선 알레르기가 [있어서] [못] 먹어요.","Oh, I'm sorry. I'm allergic to fish, so I can't eat it."],
        ["지은 어머니","아, 그래요? 그럼 밥을 [좀] 더 [드세요].","Oh, is that so? Then have some more rice."],
        ["민수","아, 아니에요. 많이 먹[어서] 이제 괜찮아요. 진짜 맛있었어요.","Oh, no. I've eaten a lot, so I'm fine now. It was really good."],
        ["지은 어머니","민수 씨는 학생이에요? 뭐 공부해요?","Are you a student, Minsu? What do you study?"],
        ["민수","네, 한국어 공부해요. 어머니는 요리 자주 [하세요]?","Yes, I study Korean. Do you cook often?"],
        ["지은 어머니","네, 자주 해요. 다음에 또 [오세요].","Yes, often. Come again next time."],
        ["민수","감사합니다. [잘 먹었습니다]. 안녕히 [계세요].","Thank you. I ate well. Goodbye."],
        ["민수","지은아, 내일 [보자]!","Jieun, see you tomorrow!","ban"],
        ["지은","응, 내일 [봐]!","Yeah, see you tomorrow!"]
      ],
      clean:[
        ["지은 어머니","민수 씨, 이 생선도 한번 [드셔 보세요].","Minsu, please try this fish too."],
        ["민수","죄송해요. 저는 생선 알레르기가 [있어서] 생선을 [못] 먹어요.","I'm sorry. I'm allergic to fish, so I can't eat fish."],
        ["지은 어머니","그래요? 그럼 밥을 [좀] 더 [드세요].","Is that so? Then please have some more rice."],
        ["민수","아니에요, 많이 먹[어서] 이제 괜찮아요. 정말 맛있었어요.","No, I've eaten a lot, so I'm fine now. It was really good."],
        ["지은 어머니","민수 씨는 학생이에요? 무슨 공부를 해요?","Are you a student, Minsu? What do you study?"],
        ["민수","네, 저는 한국어를 공부해요. 어머니는 요리를 자주 [하세요]?","Yes, I study Korean. Do you cook often?"],
        ["지은 어머니","네, 요리를 자주 해요. 다음에 또 [오세요].","Yes, I cook often. Please come again next time."],
        ["민수","감사합니다. [잘 먹었습니다]. 안녕히 [계세요].","Thank you. I ate well. Goodbye."],
        ["민수","지은아, 내일 또 [보자].","Jieun, let's see each other again tomorrow.","ban"],
        ["지은","응, 내일 [봐].","Yes, see you tomorrow."]
      ],
      q:[
        {q:"Why can't Minsu eat the fish?", c:["He's allergic","He's too full","He doesn't like the smell","It's too spicy"], why:"생선 알레르기가 있어서: because he's allergic to fish.", cwhy:"생선 알레르기가 있어서: because he's allergic to fish."},
        {q:"What does Jieun's mom offer instead?", c:["More rice","Soup","Fruit","Nothing"], why:"밥을 좀 더 드세요: have some more rice.", cwhy:"밥을 좀 더 드세요: have some more rice."},
        {q:"What does Minsu ask Jieun's mom?", c:["If she cooks often","What her job is","If she likes fish","What time it is"], why:"어머니는 요리 자주 하세요?: do you cook often?", cwhy:"어머니는 요리를 자주 하세요?: do you cook often?"}
      ],
      note:"Watch the last two lines of 민수: the goodbye to her mom is 안녕히 계세요, and the very next line to 지은 drops to 보자."
    }
  ],
  roles:[
    {title:"Seconds, please",
     setup:"Dinner at 지은's home. Her mom keeps putting more food in front of the guest.",
     a:{who:"지은 어머니", en:"Jieun's mom", lv:"yo", goal:"Get your guest to eat more. Offer each dish with [드셔 보세요], and say there's plenty with [많으니까].",
        use:["[드셔 보세요]","아직 많[으니까] 더 [드세요]","이거 한번 ...","정말요? 다행이에요."],
        secret:"You made one dish just for today (fish) and really want him to try it. If he says no, offer something else."},
     b:{who:"민수", en:"the guest", lv:"yo", goal:"Enjoy the food, compliment it, and say politely that you're getting full, giving a reason.",
        use:["[잘 먹겠습니다]","정말 맛있어요","많이 먹[어서] 이제 괜찮아요","[좀] ..."],
        secret:"You can't eat fish (allergy). When she offers it, say so with a reason and ask for something else."}},
    {title:"Getting to know you",
     setup:"After dinner at 지은's home. Her mom starts a small talk with the guest over fruit.",
     a:{who:"지은 어머니", en:"Jieun's mom", lv:"yo", goal:"Ask about his studies, what he likes to eat, and whether he's tried Korean food. React to his answers.",
        use:["뭐 공부해요?","한국 음식 먹어 [본 적] 있어요?","아 [그래요]?","이거 한번 [드셔 보세요]"],
        secret:"Name a Korean dish and ask if he's tried it. Keep naming new ones until he says no, then suggest he try it."},
     b:{who:"민수", en:"the guest", lv:"yo", goal:"Answer her questions, ask her some back with honorifics, and react to what she says.",
        use:["어머니는 ... [하세요]?","아 [그래요]? / [진짜요]?","[네네], 맞아요","...[어서] ..."],
        secret:"You've tried only one Korean dish. Be honest (먹어 본 적 없어요) and ask what you should try first."}},
    {title:"At the door",
     setup:"Minsu arrives at 지은's home with a bag of fruit. Her dad opens the door, not her mom.",
     a:{who:"지은 아버지", en:"Jieun's dad", lv:"yo", goal:"Welcome the guest, ask if he is Jieun's friend, invite him in and show him where to sit. Then call Jieun in 반말: 지은아, 민수 왔어!",
        use:["어서 [오세요]","지은이 친구예요?","여기 [앉으세요]","지은아, ..."],
        secret:"You're a bit shy and quiet. Keep your sentences very short until he hands you the fruit, then warm up."},
     b:{who:"민수", en:"the guest", lv:"yo", goal:"Introduce yourself with [처음 뵙겠습니다], hand over the fruit, and thank them for the invitation. When 지은 appears, greet her in 반말.",
        use:["안녕하세요. 처음 [뵙겠습니다]","이거 과일이에요. 맛있게 [드세요]","초대 감사합니다","지은아, ..."],
        secret:"You expected her mom to open the door, so you start with 어머니. Fix it politely and carry on with 아버지."}}
  ],
  plan:[
    ["5","Warm-up","Practise the mealtime phrases out loud: 잘 먹겠습니다, 잘 먹었습니다, 맛있게 드세요. Say each to a pretend parent and then to a friend."],
    ["8","Teach","Slides 1 to 5. On slide 5, read each example line twice: once to a parent, once to a friend."],
    ["7","Dialogue","Dialogue tab. Listen first and answer the questions, then Role-play it: one of you is 민수, the other 지은, and the site plays her mom. Swap and go again."],
    ["5","Say it","Say it tab. Do each sentence in 해요 for her parents, then in 반말 for 지은, and note which words change."],
    ["10","Role cards","Role cards tab. Do all three, swap cards each time. Notice where you switch level, and where you slip."],
    ["5","Check","Practice tab."]
  ],
  talk:[
    ["많이 먹었어요?","Did you eat a lot?","네, 많이 먹었어요. 정말 맛있었어요.","Yes, I ate a lot. It was really good.","뭐가 맛있었어요?","What was good?"],
    ["이거 먹어 봤어요?","Have you tried this?","네, 먹어 봤어요. 맛있어요.","Yes, I have. It's tasty.","어디에서 먹어 봤어요?","Where did you try it?"],
    ["생선 먹어요?","Do you eat fish?","네, 먹어요. 그런데 고기는 안 먹어요.","Yes, I do. But I don't eat meat.","왜 안 먹어요?","Why don't you eat it?"],
    ["어머니는 뭐를 잘 만드세요?","What does your mother make well?","김치찌개를 잘 만드세요. 정말 맛있어요.","She makes kimchi stew well. It's really good.","한번 먹어 봤어요?","Have you tried it?"],
    ["부모님께서는 요리를 자주 하세요?","Do your parents cook often?","네, 어머니께서 자주 하세요. 아버지께서는 가끔 하세요.","Yes, my mother cooks often. My father does it sometimes.","뭐를 자주 만드세요?","What do they often make?"],
    ["이 음식이 좀 짠 것 같아요?","Do you think this food is a bit salty?","아니요, 괜찮은 것 같아요. 맛있어요.","No, I think it's fine. It's tasty.","물 좀 줄까요?","Shall I get you some water?"],
    ["친구 부모님을 만나 본 적 있어요?","Have you ever met a friend's parents?","네, 한 번 있어요. 처음에는 좀 힘들었어요.","Yes, once. At first it was a bit hard.","어떻게 인사했어요?","How did you greet them?"],
    ["친구 집에서 밥 먹어 본 적 있어요?","Have you ever eaten at a friend's home?","네, 지난주에 먹어 봤어요. 부모님께 인사했어요. 그리고 같이 밥을 먹었어요.","Yes, I did last week. I greeted her parents. Then we ate together.","음식이 어땠어요?","How was the food?"]
  ],
  after:"If the parents' phrases felt shaky, go back to the honorifics lesson. For offers and tasting, see the trying lesson; for reasons, the because lesson; for 반말 with your friend, the casual speech lesson; for 좀 and the little reactions, Softeners and Reacting."
});
