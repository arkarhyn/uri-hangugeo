"use strict";
/* ---- "Catch it": the phrases and the clips ----
   Each clip is a few seconds of someone else's YouTube video, played by YouTube's own player and credited. Nothing is stored here.
   s to e is what plays, in seconds. line is when the caption line with the phrase starts; e is when that line ends.
   Times come from the video's own Korean captions. Every clip was looked at, a frame about every 0.2 s, for text that gives the answer away.
   Before adding one, read docs/goals/ear-sample.md, criteria 1 to 3, then run node tools/ear-test.mjs. */
// spell and sound are cut into [text, changed?] so the parts that sound different can be coloured.
const EAR_PHRASES=[
  {id:"gae", ko:"몇 개?", en:"How many things?", spell:[["몇",1],[" "],["개",1]], sound:[["멷",1],[" "],["깨",1]], why:"몇 ends short, with the tongue stopping the air like ㄷ. That makes 개 come out tight: 깨."},
  {id:"need", ko:"필요하세요?", en:"Do you need something?", spell:[["필요",1],["하세요"]], sound:[["피료",1],["하세요"]], why:"The ㄹ under 필 slides over to 요, so you hear 피료."},
  {id:"give", ko:"뭐 드릴까요?", en:"What would you like?", spell:[["뭐 드릴까요"]], sound:null, why:"Said as spelled, only fast. Literally: what shall I give you?"},
];
const EAR_FINALE={ko:"몇 개 필요하세요?", en:"How many do you need?", either:["gae","need"], spell:[["몇 개",1],[" "],["필요",1],["하세요"]], sound:[["멷 깨",1],[" "],["피료",1],["하세요"]]};
const EAR_CLIPS=[
  {id:"gae1", p:"gae", v:"IN51tkDXKIs", s:1874.10, line:1875.19, e:1876.12, by:"힙으뜸", cap:"몇 개 했어요?"},
  {id:"gae2", p:"gae", v:"23zwMS77gFI", s:650.00, line:651.03, e:652.02, by:"힙으뜸", cap:"잘했어요. 몇 개예요?"},
  {id:"gae3", p:"gae", v:"vIUSE2dhuok", s:110.30, line:111.41, e:112.27, by:"잼뱅TV", cap:"그쪽에는 몇 개예요?"},
  {id:"gae4", p:"gae", v:"E-GPQ8HEDhA", s:492.00, line:492.26, e:493.95, by:"김동호 목사 아카이브", cap:"그러니까 이게 다 몇 개예요"},
  {id:"gae5", p:"gae", v:"-KP9C_kwhGA", s:143.50, line:143.68, e:146.20, by:"이연LEEYEON", cap:"되게... 브러쉬가 지금 몇 개야"},
  {id:"gae6", p:"gae", v:"-KP9C_kwhGA", s:632.50, line:632.65, e:635.63, by:"이연LEEYEON", cap:"얼마나 좋아, 색연필 종류가 몇 개야"},
  {id:"need1", p:"need", v:"sIFpXy6TeQ4", s:76.40, line:76.73, e:78.12, by:"짤툰", cap:"여기요. 현금영수증 필요하세요?"},
  {id:"need2", p:"need", v:"QbE6-CrVghs", s:188.40, line:188.92, e:190.37, by:"짤툰", cap:"그래픽 카드 하나 안 필요하세요?"},
  {id:"need3", p:"need", v:"KsQoINbFBrw", s:102.60, line:103.89, e:104.63, by:"짤툰", cap:"봉투 필요하세요?"},
  {id:"need4", p:"need", v:"FdJhqTRYAio", s:75.70, line:76.01, e:77.60, by:"짤툰", cap:"어... 봉투 필요하세요?"},
  {id:"need5", p:"need", v:"YDdm4pcpPvk", s:169.40, line:170.36, e:171.39, by:"사공사", cap:"영수증 필요하세요?"},
  {id:"need6", p:"need", v:"2-7w-SRHQa4", s:138.20, line:139.50, e:140.17, by:"장삐쭈", cap:"또 뭐 필요하세요?"},
  {id:"give1", p:"give", v:"C7Ml74VmpZg", s:464.00, line:464.32, e:466.08, by:"삼성전자 뉴스룸", cap:"뭐 드릴까요?"},
  {id:"give2", p:"give", v:"nK5Ac1Tu5_U", s:52.40, line:52.96, e:54.45, by:"장삐쭈", cap:"아유 어서 오세요. 뭐 드릴까요?"},
  {id:"give3", p:"give", v:"4GVit9Kl0c8", s:10.45, line:10.56, e:13.44, by:"밍꼬발랄", cap:"네. 어서 오세요 손님. 뭐 드릴까요?"},
  {id:"give4", p:"give", v:"47Ns7ZZ78cE", s:284.60, line:285.53, e:286.50, by:"짤툰", cap:"뭐 드릴까요?"},
  {id:"give5", p:"give", v:"7QhY4BX0CAQ", s:51.40, line:51.72, e:53.14, by:"짤툰", cap:"네~ 뭐 드릴까요~?"},
];
if(typeof module!=="undefined") module.exports={EAR_PHRASES, EAR_FINALE, EAR_CLIPS};
