const startDate = new Date('2026-01-11T00:00:00+08:00');
const now = new Date();
document.getElementById('daysTogether').textContent = Math.max(1, Math.floor((now - startDate)/86400000)+1);

const events = [
  {date:'02/16', title:'Pingu 拍照排進清單', text:'從 Pingu 照片吵到現在後，懷寶說過完年休假第一個就開始 Pingu 拍照，會把事情一件一件實現。', tags:['Pingu','承諾','修復']},
  {date:'02/17', title:'露營、旅館與爆看動漫計畫', text:'你們討論理想連假：出去某個地方玩，然後在那個地方爆看動漫。', tags:['動漫','默契','約會想像']},
  {date:'02/17', title:'520 壓歲錢', text:'小舜突然確認有沒有轉錯，懷寶說有收到，是 520。', tags:['壓歲錢','520','禮物']},
  {date:'02/18', title:'排球少年上癮', text:'因為排少看太晚，隔天大睡過頭，懷寶說排少是會上癮的。', tags:['排球少年','動漫','熬夜']},
  {date:'02/18', title:'公關畫家春聯事件', text:'小舜幫家人拍影片、剪片，又寫了好多春聯，懷寶說可以壟斷春聯市場。', tags:['春聯','家人','稱讚']},
  {date:'02/20', title:'顏色季節花與動物測驗', text:'小舜被形容成黃色、夏天、向日葵、很笨的哈巴狗；懷寶被形容成深淺藍、秋天、玫瑰、法鬥。', tags:['默契題','心理測驗','可愛']},
  {date:'02/21', title:'使用守則與有效回應表', text:'小舜請 AI 整理自己的使用守則，也希望懷寶整理自己的使用守則。', tags:['溝通','使用守則','理解型承諾']},
  {date:'02/21', title:'電影清單之夜', text:'你們列出雲端情人、王牌冤家、星際效應、寄生上流、花束般的戀愛等電影清單。', tags:['電影','清單','深夜']},
  {date:'02/22', title:'高鐵自由座恐慌與 20 分鐘倒數', text:'小舜在人很多的車上感到恐慌，靠音樂撐過最後 20 分鐘，懷寶一路陪著確認狀況。', tags:['陪伴','高鐵','安慰']},
  {date:'02/24', title:'面試直接錄取', text:'小舜面試後直接錄取，懷寶也剛好訂好機票，兩人說這是順順的一天。', tags:['工作','錄取','順順的一天']},
  {date:'02/25', title:'我愛妳幻聽症', text:'小舜因朋友在旁邊不好意思說我愛你，懷寶說自己有我愛妳幻聽症。', tags:['我愛妳','好樂迪','可愛']},
  {date:'02/25', title:'張懷懷的十個優點', text:'小舜列出懷寶十個優點：努力、樂觀、音樂品味好、不輕易放棄、和善、熱心等。', tags:['稱讚','優點','收藏']},
  {date:'02/25', title:'2026 相簿建立', text:'小舜建立「2026我的懷寶要每天開開心心ㄛ p.s小舜也是」相簿。', tags:['相簿','照片','紀錄']},
  {date:'02/28', title:'蕭小舜小公主', text:'小舜要懷寶選最喜歡的公主，懷寶一眼選出蕭小舜小公主。', tags:['公主','默契','我愛妳']},
  {date:'03/01', title:'THT 與燭光八卦開端', text:'小舜覺得燭光跟 THT 可能有八卦，懷寶說大耳朵準備好了。', tags:['燭光','THT','八卦']},
  {date:'03/03', title:'元宵節湯圓與抱抱', text:'本來不能載小舜，後來懷寶說還是去小舜家吃湯圓，並補抱抱。', tags:['元宵','湯圓','抱抱']},
  {date:'03/04', title:'燭光第一天有營業的上班', text:'小舜第一天有營業時段上班，只有兩個客人，其中一位訂 Joji。', tags:['燭光','上班','Joji']},
  {date:'03/05', title:'棺材式浪漫與未知的連結', text:'小舜說想買一個棺材一起躺著像結婚一樣，懷寶回應希望一起遇到未知的事情，好的不好的都一起度過。', tags:['深夜','浪漫','陪伴']},
  {date:'Photo #1', title:'認識後的第一張合照', text:'圓形鏡子裡的第一張合照，成為 Our Memories 的 Legendary Photo #0001。', tags:['第一張合照','照片','Legendary']}
];

const questions = [
  {type:'圖片題', tag:'第一張合照', image:'assets/first-photo.jpeg', q:'這是哪一個重要回憶？', options:['第一次約會的時候','我們認識後的第一張合照','第一次一起旅行的時候','第一次住一起的時候'], answer:1, hint:'它被放進 Legendary Photo #0001。', source:'認識後的第一張合照'},
  {type:'圖片題', tag:'照片細節', image:'assets/first-photo.jpeg', q:'這張第一張合照是用什麼方式拍的？', options:['路人幫拍','自拍棒自拍','圓形鏡子自拍','證件照機拍'], answer:2, hint:'照片裡有一個很大的圓形反射畫面。', source:'第一張合照'},
  {type:'回憶題', tag:'Pingu', q:'懷寶說過完年休假第一個要開始做什麼？', options:['買福袋','Pingu 拍照','看王牌冤家','去古亭公園看花'], answer:1, hint:'這是從吵架一路延伸出來的待辦。', source:'Pingu 拍照排進清單'},
  {type:'回憶題', tag:'壓歲錢', q:'小舜轉給懷寶的壓歲錢金額是？', options:['100','200','520','1314'], answer:2, hint:'這個數字本身就很像一句情話。', source:'520 壓歲錢'},
  {type:'默契題', tag:'心理測驗', q:'在顏色、季節、鮮花、動物測驗裡，小舜被形容成什麼動物？', options:['法鬥','很笨的哈巴狗','貓頭鷹','海豹'], answer:1, hint:'可愛、滑稽、低防禦性。', source:'顏色季節花與動物測驗'},
  {type:'默契題', tag:'心理測驗', q:'同一個測驗裡，懷寶被形容成哪一種花？', options:['向日葵','玫瑰花','繡球花','百合'], answer:1, hint:'帶刺但浪漫。', source:'顏色季節花與動物測驗'},
  {type:'動漫題', tag:'排球少年', q:'小舜看《排球少年》時，初期比較可能喜歡哪位角色？', options:['菅原學長','影山','日向','田中'], answer:0, hint:'小舜說自己喜歡聰明安靜的。', source:'排球少年上癮'},
  {type:'動漫題', tag:'排球少年', q:'懷寶說日向感覺像是被什麼生出來的？', options:['太陽','排球','烏野高校','熱血漫畫'], answer:1, hint:'答案超級直白。', source:'排球少年上癮'},
  {type:'生活題', tag:'春聯', q:'小舜變成哥哥的什麼角色，寫了好多春聯？', options:['專屬司機','公關畫家','法律顧問','排球教練'], answer:1, hint:'最後懷寶說可以開始收費。', source:'公關畫家春聯事件'},
  {type:'工作題', tag:'錄取', q:'2/24 小舜面試後發生什麼事？', options:['被要求二面','直接錄取了','改成遠端面試','取消面試'], answer:1, hint:'懷寶的反應是「什麼！！！」。', source:'面試直接錄取'},
  {type:'工作題', tag:'順順的一天', q:'小舜直接錄取的同一天，懷寶也完成了什麼？', options:['買好機票','買到福袋','整理完房間','申請信用卡成功'], answer:0, hint:'因此被說是順順的一天。', source:'面試直接錄取'},
  {type:'誰說的', tag:'可愛對話', q:'「我有我愛妳幻聽症…」是誰說的？', options:['小舜','懷寶','賴嘻嘻','朱'], answer:1, hint:'他想聽小舜補說我愛妳。', source:'我愛妳幻聽症'},
  {type:'回憶題', tag:'相簿', q:'小舜建立的 2026 相簿大意是希望誰每天開開心心？', options:['只有小舜','只有懷寶','懷寶，也包含小舜','所有朋友'], answer:2, hint:'相簿名有 p.s 小舜也是。', source:'2026 相簿建立'},
  {type:'默契題', tag:'公主', q:'小舜問懷寶選最喜歡的公主時，懷寶選了誰？', options:['小美人魚','貝兒','蕭小舜小公主','睡美人'], answer:2, hint:'他說一眼看到。', source:'蕭小舜小公主'},
  {type:'生活題', tag:'高鐵', q:'小舜在自由座人很多、有點恐慌時，給自己倒數還要撐多久？', options:['5分鐘','10分鐘','20分鐘','1小時'], answer:2, hint:'後來又變成剩 10 分鐘。', source:'高鐵自由座恐慌'},
  {type:'生活題', tag:'元宵', q:'3/3 是元宵節，懷寶最後說要去小舜家吃什麼？', options:['牛肉麵','湯圓','滷味','麥噹噹'], answer:1, hint:'元宵節的代表食物。', source:'元宵節湯圓與抱抱'},
  {type:'工作題', tag:'燭光', q:'小舜第一天有營業時段上班，店裡大約來了幾個客人？', options:['2個','10個','0個','30個'], answer:0, hint:'其中一個訂 Joji。', source:'燭光第一天有營業的上班'},
  {type:'音樂題', tag:'Joji', q:'燭光第一天營業上班時，小舜把客人訂的歌手一開始打成 Jojo，後來修正成？', options:['J.Cole','Joji','Leo王','陳一豪'], answer:1, hint:'小舜說：懂聽。', source:'燭光第一天有營業的上班'},
  {type:'深夜題', tag:'浪漫', q:'3/5 深夜小舜說想買一個什麼，兩個人躺在裡面像結婚一樣？', options:['帳篷','棺材','大沙發','睡袋'], answer:1, hint:'很黑色幽默但也很浪漫。', source:'棺材式浪漫與未知的連結'},
  {type:'深夜題', tag:'陪伴', q:'面對「什麼都不知道的活著好笨」，懷寶回應希望兩人一起遇到什麼？', options:['所有未知的事情','所有便宜福袋','所有排球比賽','所有黑膠唱片'], answer:0, hint:'好的、不好的，都一起度過。', source:'棺材式浪漫與未知的連結'},
  {type:'電影題', tag:'電影清單', q:'下列哪一部有出現在你們 2/21 的電影清單？', options:['雲端情人','你的名字','魔戒首部曲','芭比'], answer:0, hint:'它也排在小舜列出的前三名之一。', source:'電影清單之夜'},
  {type:'溝通題', tag:'使用守則', q:'小舜希望懷寶不要只有「記得」，而是做到哪一種承諾？', options:['記憶型承諾','理解型承諾','敷衍型承諾','猜拳型承諾'], answer:1, hint:'重點是知道為什麼需要，下一次情境變了也能照顧。', source:'使用守則與有效回應表'},
  {type:'購物題', tag:'福袋', q:'小舜 2/20 回台南買動漫福袋時，店員問她喜歡我英哪個角色，她回答？', options:['爆豪','綠谷','轟','相澤老師'], answer:2, hint:'冷熱雙重個性。', source:'動漫福袋與繡花鞋'},
  {type:'可愛題', tag:'臭臭', q:'高鐵上有人放屁，小舜崩潰說超臭，懷寶怎麼安慰？', options:['再臭也不可能有我的臭','你忍一下就好','快下車逃跑','不要呼吸'], answer:0, hint:'很荒謬但很懷寶。', source:'高鐵自由座恐慌'}
];

const achievements = [
  {icon:'📷', title:'第一張合照', text:'Legendary Photo #0001 已收藏', unlocked:true},
  {icon:'🎮', title:'默契新手', text:'完成第一場默契挑戰', unlocked:false},
  {icon:'🏐', title:'排少上癮者', text:'排球少年相關回憶已收錄', unlocked:true},
  {icon:'💬', title:'我愛妳幻聽症', text:'收藏一則超可愛深夜對話', unlocked:true},
  {icon:'🥣', title:'元宵抱抱湯圓', text:'元宵節回憶已收錄', unlocked:true},
  {icon:'🔒', title:'第 100 題解鎖', text:'題庫累積到 100 題後開啟', unlocked:false}
];

const stats = [
  ['事件', events.length], ['題庫', questions.length], ['照片', 1], ['成就', achievements.filter(a=>a.unlocked).length], ['通話線索', '多筆'], ['資料版本', 'v1.0']
];

let quiz=[], idx=0, selected=null, score=0, hints=3, skips=3, time=20, timerId=null;
const $=id=>document.getElementById(id);

function show(tab){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  $(tab).classList.add('active');
  document.querySelectorAll('.bottom-nav button').forEach(b=>b.classList.toggle('active', b.dataset.tab===tab));
  if(tab==='timeline') renderTimeline();
  if(tab==='achievements') renderAchievements();
  if(tab==='stats') renderStats();
  if(tab==='game' && !quiz.length) startGame();
}

document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.tab)));
$('startGameBtn').onclick=()=>{startGame(); show('game')};
$('playAgainBtn').onclick=()=>{startGame(); show('game')};

function shuffle(arr){return [...arr].sort(()=>Math.random()-.5)}
function startGame(){
  quiz=shuffle(questions).slice(0,20); idx=0; score=0; hints=3; skips=3; selected=null; $('hintLeft').textContent=hints; $('skipLeft').textContent=skips; renderQuestion();
}
function renderQuestion(){
  clearInterval(timerId); time=20; $('timer').textContent=time; timerId=setInterval(()=>{time--; $('timer').textContent=time; if(time<=0){clearInterval(timerId); reveal(false,'時間到！這題先收藏成下次的回憶挑戰。')}},1000);
  const q=quiz[idx]; selected=null; $('questionCounter').textContent=`第 ${idx+1} 題 / 共 ${quiz.length} 題`; $('progressBar').style.width=`${(idx)/quiz.length*100}%`; $('questionTag').textContent=`${q.type}｜${q.tag}`; $('questionText').textContent=q.q; $('feedback').classList.add('hidden'); $('submitBtn').classList.remove('hidden'); $('nextBtn').classList.add('hidden');
  const img=$('questionImage'); if(q.image){img.src=q.image; img.classList.remove('hidden')}else img.classList.add('hidden');
  const options=$('options'); options.innerHTML=''; q.options.forEach((op,i)=>{const btn=document.createElement('button');btn.className='option';btn.innerHTML=`<b>${String.fromCharCode(65+i)}</b><span>${op}</span>`;btn.onclick=()=>{if($('nextBtn').classList.contains('hidden')){selected=i;document.querySelectorAll('.option').forEach(o=>o.classList.remove('selected'));btn.classList.add('selected')}};options.appendChild(btn)});
}
function reveal(correct,msg){
  clearInterval(timerId); const q=quiz[idx]; const opts=document.querySelectorAll('.option'); opts.forEach((o,i)=>{if(i===q.answer)o.classList.add('correct'); if(i===selected && i!==q.answer)o.classList.add('wrong')}); if(correct)score++;
  $('feedback').innerHTML=`<strong>${correct?'答對了！':'先記起來 ♡'}</strong><br>${msg || q.hint}<br><small>題目來源：${q.source}</small>`; $('feedback').classList.remove('hidden'); $('submitBtn').classList.add('hidden'); $('nextBtn').classList.remove('hidden'); $('progressBar').style.width=`${(idx+1)/quiz.length*100}%`;
}
$('submitBtn').onclick=()=>{if(selected===null){$('feedback').textContent='先選一個答案唷！'; $('feedback').classList.remove('hidden'); return} const q=quiz[idx]; reveal(selected===q.answer, selected===q.answer?'這段回憶已經被你們成功喚醒。':`正確答案是「${q.options[q.answer]}」。${q.hint}`)};
$('nextBtn').onclick=()=>{idx++; if(idx>=quiz.length)finish(); else renderQuestion()};
$('hintBtn').onclick=()=>{if(hints<=0)return; hints--; $('hintLeft').textContent=hints; const q=quiz[idx]; $('feedback').innerHTML=`💡 提示：${q.hint}`; $('feedback').classList.remove('hidden')};
$('skipBtn').onclick=()=>{if(skips<=0)return; skips--; $('skipLeft').textContent=skips; idx++; if(idx>=quiz.length)finish(); else renderQuestion()};
function finish(){clearInterval(timerId); localStorage.setItem('ourMemoriesLastScore', score); $('scoreText').textContent=`${score} / ${quiz.length}`; let pct=score/quiz.length; $('scoreMessage').textContent=pct>=.8?'你們的共同記憶超級閃亮，根本是回憶收藏家。':pct>=.55?'很多都記得，剩下的就當作一起回顧的理由。':'這不是輸，是回憶需要被重新抱抱一次。'; $('earnedBadges').innerHTML='<span class="badge">🎮 默契新手</span><span class="badge">📷 第一張合照守護者</span>'; show('result')}

function renderTimeline(){ $('timelineList').innerHTML=events.map(e=>`<article class="event"><div class="date-pill">${e.date}</div><div class="event-body"><h3>${e.title}</h3><p>${e.text}</p><div class="chips">${e.tags.map(t=>`<span class="chip">#${t}</span>`).join('')}</div></div></article>`).join('') }
function renderAchievements(){ $('achievementList').innerHTML=achievements.map(a=>`<article class="ach ${a.unlocked?'':'locked'}"><div class="medal">${a.unlocked?a.icon:'🔒'}</div><div><h3>${a.title}</h3><p>${a.text}</p></div></article>`).join('') }
function renderStats(){ $('statsGrid').innerHTML=stats.map(s=>`<article class="stat"><span>${s[0]}</span><strong>${s[1]}</strong></article>`).join('') }
renderTimeline(); renderAchievements(); renderStats();
