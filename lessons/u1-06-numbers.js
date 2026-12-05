"use strict";
LESSONS.push({
  id:"numbers", ko:"일 이 삼 하나 둘 셋", title:"Two number systems",
  blurb:"Sino-Korean and native Korean numbers, how to build big numbers, and which system each situation uses.",
  src:["L10","L11"],
  goals:["Count 1 to 99 in native Korean","Read large numbers in Sino-Korean, grouped by 만","Know which system goes with which situation","Say dates, months and phone numbers"],
  slides:[
    {h:"Korean has two sets of numbers", p:"Native Korean numbers (하나, 둘, 셋…) and Sino-Korean numbers, borrowed from Chinese (일, 이, 삼…). You need both every day. The situation decides which one you use.",
     ex:[["[세] 시","three o'clock (native)"],["[삼] 층","third floor (Sino)"]]},
    {h:"Sino-Korean: 0 to 10, then build", p:"Build bigger numbers like a calculator reads them: 25 is 이십오 (two-ten-five). For 100, 1,000 and 10,000, don't say 일 in front.",
     t:[["0","1","2","3","4","5","6","7","8","9","10"],["영 / 공","일","이","삼","사","오","육","칠","팔","구","십"]],
     ex:[["십일 · 이십 · 이십오 · 구십구","11 · 20 · 25 · 99"],["백 · 천 · 만","100 · 1,000 · 10,000"],["천오백","1,500 (not 일천오백)"]]},
    {h:"Big numbers go in fours", p:"English groups digits in threes (thousand, million). Korean groups them in fours, around 만 (10,000).",
     t:[["Number","Korean"],["10,000","만"],["50,000","오만"],["100,000","십만"],["1,000,000","백만"],["15,000원","만 오천 원"],["32,500원","삼만 이천오백 원"]]},
    {h:"Native Korean: 1 to 10, then tens", p:"Native numbers have their own word for each ten. They stop at 99. Above that, Koreans use Sino numbers.",
     t:[["1","2","3","4","5","6","7","8","9","10"],["하나","둘","셋","넷","다섯","여섯","일곱","여덟","아홉","열"]],
     ex:[["스물 · 서른 · 마흔 · 쉰","20 · 30 · 40 · 50"],["예순 · 일흔 · 여든 · 아흔","60 · 70 · 80 · 90"],["열하나 · 스물셋 · 마흔다섯","11 · 23 · 45"]]},
    {h:"Which system when?", p:"Make this chart and keep it beside you for a week.",
     t:[["Sino-Korean","Native Korean"],["Dates: 년, 월, 일","Counting things with counters"],["Money: 원","Hours on the clock: 시"],["Minutes and seconds: 분, 초","Age: 살"],["Phone numbers","How many times: 번"],["Floors: 층","Duration in hours: 시간"],["Numbers like bus 50 or room 302: 번, 호","Counting out loud: 하나, 둘, 셋"]]},
    {h:"Months and dates", p:"Months are Sino number + 월. Two are irregular: June is 유월 and October is 시월. Dates read year, month, day.",
     ex:[["일월, 이월, 삼월 … [유월] … [시월], 십일월, 십이월","January … June … October … December"],["이천이십육 년 십일월 이십일 일","21 November 2026"]]},
    {h:"Phone numbers", p:"Read phone numbers digit by digit with Sino numbers. Zero is 공, and the dash is read as 에.",
     ex:[["공일공에 일이삼사에 오육칠팔","010-1234-5678"],["전화번호가 뭐예요?","What's your phone number?"]]},
    {h:"In 반말", p:"Numbers don't change in 반말. Only the ending does: 이에요 becomes 이야, and 예요 becomes 야.",
     ex:[["지금 세 시[c:야].","It's three o'clock now."],["삼 층[c:이야].","It's the third floor."]],
     note:"See also: the casual speech lesson (반말) covers 반말 in full."}
  ],
  vocab:[["하나","one (native)"],["둘","two (native)"],["셋","three (native)"],["넷","four (native)"],["다섯","five (native)"],["열","ten (native)"],["스물","twenty (native)"],["일","one (Sino)"],["이","two (Sino)"],["삼","three (Sino)"],["십","ten (Sino)"],["백","hundred"],["천","thousand"],["만","ten thousand"],["공","zero (phone numbers)"],["층","floor"],["전화번호","phone number"],["몇","how many, what number"]],
  ex:[
    {k:"mc",q:"27 in Sino-Korean",c:["이십칠","스물일곱","이칠","이십일곱"],why:"이 (2) + 십 (10) + 칠 (7)."},
    {k:"mc",q:"34 in native Korean",c:["서른넷","삼십사","서른사","마흔넷"],why:"서른 (30) + 넷 (4)."},
    {k:"mc",q:"100, as you'd normally say it",c:["백","일백","십십","천"],why:"Leave off 일 before 백, 천 and 만."},
    {k:"mc",q:"15,000원",c:["만 오천 원","십오천 원","천오백 원","십오만 원"],why:"Korean groups by 만: 1 만 + 5 천."},
    {k:"mc",q:"Which system do you use for age (살)?",c:["Native Korean","Sino-Korean"],why:"Age with 살 takes native numbers: 스물다섯 살."},
    {k:"mc",q:"Which system do you use for minutes (분)?",c:["Sino-Korean","Native Korean"],why:"Minutes are Sino: 삼십 분."},
    {k:"mc",q:"June",c:["유월","육월","여섯월","유얼"],why:"June is irregular: 유월."},
    {k:"mc",q:"October",c:["시월","십월","열월","시얼"],why:"October is irregular: 시월."},
    {k:"mc",q:"50 in native Korean",c:["쉰","오십","다섯십","쉬운"],why:"Each native ten has its own word. 50 is 쉰."},
    {k:"mc",q:"3rd floor",c:["삼 층","세 층","셋 층","삼 번"],why:"Floors use Sino numbers."},
    {k:"mc",q:"The phone digits 2580",c:["이오팔공","둘다섯여덟공","이천오백팔십","이십오팔십"],why:"Phone numbers are read digit by digit in Sino, and 0 is 공."},
    {k:"mc",q:"80,000",c:["팔만","팔십천","팔천","팔십만"],why:"8 × 만 = 팔만."},
    {k:"wrong",q:"Which sentence is wrong?",c:["오늘은 육월 이십 일이에요.","오늘은 오월 오 일이에요.","오늘은 시월 십 일이에요.","오늘은 십이월 이십오 일이에요."],fix:"오늘은 [유월] 이십 일이에요.",why:"June is irregular: 유월, not 육월."},
    {k:"fix",q:"저는 이십오 살이에요.",c:["저는 스물다섯 살이에요.","저는 스물오 살이에요.","저는 이십다섯 살이에요.","저는 다섯스물 살이에요."],why:"Age with 살 takes native numbers: [s:스물다섯] 살."}
  ],
  poolN:2,
  pool:[
    {k:"wrong",q:"Which sentence is wrong?",c:["지금 십 시 이십 분이에요.","지금 세 시 삼십 분이에요.","지금 여섯 시 십오 분이에요.","지금 일곱 시예요."],fix:"지금 [열] 시 이십 분이에요.",why:"Hours take native numbers: 열 시, not 십 시."},
    {k:"fix",q:"여기는 세 층이에요.",c:["여기는 삼 층이에요.","여기는 셋 층이에요.","여기는 세 층에요.","여기는 삼 층예요."],why:"Floors take Sino numbers: [s:삼] 층."}
  ],
  say:[
    {en:"It's three o'clock.", ko:"지금 [세] 시예요.", ban:"지금 [세] 시야.", hint:"o'clock takes native numbers"},
    {en:"It's the third floor.", ko:"[삼] 층이에요.", ban:"[삼] 층이야.", hint:"floors take Sino numbers"},
    {en:"It's bus number 50.", ko:"[오십] 번 버스예요.", ban:"[오십] 번 버스야.", hint:"numbered things take Sino numbers"},
    {en:"It's 15,000 won.", ko:"[만 오천] 원이에요.", ban:"[만 오천] 원이야.", hint:"big numbers are grouped around 만"},
    {en:"Today is November 21.", ko:"오늘은 [십일월 이십일 일]이에요.", ban:"오늘은 [십일월 이십일 일]이야.", hint:"Sino number + 월, then Sino number + 일"},
    {en:"I go to the library at ten o'clock.", ko:"[열] 시에 도서관에 가요.", ban:"[열] 시에 도서관에 가.", hint:"o'clock takes native numbers"},
    {en:"My phone number is 010-1234-5678.", ko:"제 전화번호는 [공일공에 일이삼사에 오육칠팔]이에요.", ban:"[c:내] 전화번호는 [공일공에 일이삼사에 오육칠팔]이야.", hint:"digit by digit; 0 is 공 and the dash is 에"},
    {en:"I eat dinner at six o'clock at the café on the second floor.", ko:"[이] 층 카페에서 [여섯] 시에 저녁을 먹어요.", ban:"[이] 층 카페에서 [여섯] 시에 저녁을 먹어.", hint:"floor = Sino, o'clock = native"}
  ],
  dlg:{
    scene:"At the front desk of a community center. 지은 is signing up for a Korean class. She and the staff member are strangers, so they both speak politely.",
    cast:[["직원","yo","front desk staff"],["지은","yo"]],
    lines:[
      ["지은","저기요, 한국어 교실 몇 층이에요?","Excuse me, what floor is the Korean classroom on?"],
      ["직원","한국어 교실이요? [삼] 층 [삼백이] 호예요.","The Korean classroom? Third floor, room 302."],
      ["지은","아, 네, 수업은 몇 시예요?","Oh, okay, what time is the class?"],
      ["직원","저녁 [일곱] 시예요.","It's at seven in the evening."],
      ["지은","일곱 시요? 음... 그리고 얼마예요?","Seven? Hmm... and how much is it?"],
      ["직원","[오만] 원이에요. 전화번호가 어떻게 되세요?","It's 50,000 won. What's your phone number?"],
      ["지은","[공일공에 일이삼사에 오육칠팔]이에요.","It's 010-1234-5678."],
      ["직원","네. 첫 수업은 [유월 십 일]이에요.","Okay. The first class is June 10th."],
      ["지은","[유월 십 일]이요? 네, 감사합니다.","June 10th? Okay, thank you."]
    ],
    clean:[
      ["지은","저기요, 한국어 교실이 몇 층에 있어요?","Excuse me, what floor is the Korean classroom on?"],
      ["직원","한국어 교실은 [삼] 층에 있어요. [삼백이] 호예요.","The Korean classroom is on the third floor. It's room 302."],
      ["지은","수업은 몇 시예요?","What time is the class?"],
      ["직원","수업은 저녁 [일곱] 시예요.","The class is at seven in the evening."],
      ["지은","수업은 얼마예요?","How much is the class?"],
      ["직원","수업은 [오만] 원이에요. 전화번호가 어떻게 되세요?","The class is 50,000 won. What is your phone number?"],
      ["지은","제 전화번호는 [공일공에 일이삼사에 오육칠팔]이에요.","My phone number is 010-1234-5678."],
      ["직원","첫 수업은 [유월 십 일]이에요.","The first class is June 10th."],
      ["지은","네, 감사합니다.","Okay, thank you."]
    ],
    q:[
      {q:"Which floor is the Korean classroom on?", c:["3rd","2nd","4th","7th"], why:"삼 층 삼백이 호예요: third floor, room 302.", cwhy:"한국어 교실은 삼 층에 있어요: it's on the third floor."},
      {q:"How much is the class?", c:["50,000 won","5,000 won","15,000 won","500,000 won"], why:"오만 원이에요: it's 50,000 won.", cwhy:"수업은 오만 원이에요: the class is 50,000 won."},
      {q:"When is the first class?", c:["June 10","October 10","June 7","July 10"], why:"첫 수업은 유월 십 일이에요: the first class is June 10th."}
    ],
    note:"Both systems show up here: 삼 층, 삼백이 호, 오만 원 and 유월 십 일 are Sino, but 일곱 시 is native."
  },
  plan:[
    ["3","Warm-up","Count 1 to 10 together in both systems, then backward."],
    ["9","Teach","Slides 1 to 5. Make the \"which system?\" chart on paper and keep it out for the rest of the session."],
    ["6","Number Gym","Open Number Gym, Sino mode then Native mode. Race to a streak of 5."],
    ["4","Dates and phones","Slides 6 and 7. Say your birthdays and phone numbers to each other."],
    ["4","Check","Practice tab."],
    ["5","Say it","Say it tab, polite first. Say each number out loud before you reveal the answer, then try a few in 반말."],
    ["5","Dialogue","Dialogue tab. Listen first and answer the questions, then Role-play it: one of you is 지은, the other the front desk. Swap and go again."]
  ],
  talk:[
    ["생일이 언제예요?","When is your birthday?","삼월 십오 일이에요.","It's March 15.","생일에 뭐 해요?","What do you do on your birthday?"],
    ["전화번호가 뭐예요?","What is your phone number?","공일공에 일이삼사에 오육칠팔이에요.","It's 010-1234-5678.","회사 번호예요?","Is that your work number?"],
    ["몇 층에 살아요?","Which floor do you live on?","십이 층에 살아요.","I live on the 12th floor.","엘리베이터가 있어요?","Is there an elevator?"],
    ["오늘이 며칠이에요?","What's the date today?","십일월 이십구 일이에요.","It's November 29.","오늘 바빠요?","Are you busy today?"],
    ["이 가방은 얼마예요?","How much is this bag?","오만 원이에요.","It's 50,000 won.","카드로 계산해요?","Will you pay by card?"],
    ["아침에 몇 시에 일어나요?","What time do you get up in the morning?","일곱 시에 일어나요.","I get up at seven.","일찍 일어나요?","Do you get up early?"],
    ["몇 번 버스를 타요?","Which number bus do you take?","오 번 버스를 타요.","I take bus number 5.","버스가 자주 와요?","Does the bus come often?"],
    ["휴가가 언제예요?","When is your vacation?","팔월 십오 일이에요. 아침 일곱 시 비행기예요.","It's August 15. My flight is at seven in the morning.","어디에 가요?","Where are you going?"]
  ],
  after:"HTSK Lesson 10 (numbers) and Lesson 11 (time words, and which system goes with each)."
});
