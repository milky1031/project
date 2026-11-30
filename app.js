(() => {
const topics={
loops:{label:'반복문 & range',sets:[
[
{q:'다음 코드가 출력하는 값을 순서대로 고르면?',code:'for i in range(2, 7, 2):\n    print(i, end=" ")',options:['2 4 6','2 4 6 8','3 5 7','2 3 4 5 6'],answer:0,hint:'range의 마지막 값 7은 포함되지 않고, 2씩 커져요.',explain:'range(2, 7, 2)는 2부터 7보다 작은 수까지 2씩 이동합니다. 2, 4, 6이 출력돼요.',trap:'range의 끝값은 포함되지 않아요.'},
{q:'반복문은 몇 번 실행될까요?',code:'for n in range(4):\n    print(n)',options:['3번','4번','5번','0번'],answer:1,hint:'range(4)는 0부터 3까지의 정수를 만들어요.',explain:'range(4)의 값은 0, 1, 2, 3으로 총 4개입니다.',trap:'range(n)은 0부터 n-1까지, 총 n회 반복해요.'},
{q:'다음 코드의 출력은?',code:'total = 0\nfor x in range(1, 4):\n    total += x\nprint(total)',options:['3','6','10','4'],answer:1,hint:'반복되는 x는 1, 2, 3이에요.',explain:'total은 0에서 시작해 1, 2, 3을 차례로 더하므로 6입니다.',trap:'누적 변수는 반복 전 0으로 초기화해요.'}
],
[
{q:'다음 코드의 출력 결과는?',code:'for i in range(5, 1, -2):\n    print(i, end=" ")',options:['5 3','5 3 1','5 4 3 2','3 1'],answer:0,hint:'2씩 줄어들며 1보다 큰 값만 나와요.',explain:'5에서 2씩 감소하면 5, 3 다음 값 1은 끝값 1과 같으므로 제외돼요.',trap:'감소하는 range에서도 끝값은 포함하지 않아요.'},
{q:'아래 조건에서 출력되는 값은?',code:'for i in range(3):\n    print(i + 1, end=" ")',options:['0 1 2','1 2 3','1 2','2 3 4'],answer:1,hint:'i는 0, 1, 2이고 출력할 때마다 1을 더해요.',explain:'i가 0, 1, 2일 때 각각 1, 2, 3을 출력합니다.',trap:'반복 변수와 실제 출력식은 다를 수 있어요.'},
{q:'반복문 실행 후 count의 값은?',code:'count = 0\nfor _ in range(2, 8, 3):\n    count += 1\nprint(count)',options:['2','3','6','8'],answer:0,hint:'반복 값이 몇 개인지 직접 적어보세요.',explain:'range(2, 8, 3)의 값은 2와 5이므로 두 번 반복합니다.',trap:'range의 세 번째 인자는 증가 간격이에요.'}
]]},
dict:{label:'딕셔너리 get',sets:[
[
{q:'다음 코드가 출력하는 값은?',code:'scores = {"민지": 90, "준호": 82}\nprint(scores.get("수아", 0))',options:['None','0','KeyError','수아'],answer:1,hint:'수아라는 키는 없어요. get의 두 번째 인자를 확인해요.',explain:'get(key, 기본값)은 키가 없을 때 지정한 기본값을 돌려줍니다. 여기서는 0이에요.',trap:'get의 기본값을 생략하면 None이 반환돼요.'},
{q:'딕셔너리에서 "apple" 값을 가져오는 코드는?',code:'fruit = {"apple": "사과", "grape": "포도"}',options:['fruit(apple)','fruit["사과"]','fruit.get("apple")','fruit.apple'],answer:2,hint:'키를 문자열로 전달해 값을 조회하는 메서드를 떠올려요.',explain:'fruit.get("apple")은 apple 키에 연결된 "사과"를 반환합니다.',trap:'딕셔너리 조회에는 키를 사용해요.'},
{q:'아래 코드 실행 후 항목의 개수는?',code:'point = {"x": 2}\npoint["y"] = 5\nprint(len(point))',options:['1','2','5','오류'],answer:1,hint:'새 키와 값을 대입하면 항목이 하나 추가돼요.',explain:'x와 y, 두 개의 키가 있으므로 len(point)는 2입니다.',trap:'딕셔너리 길이는 키와 값 쌍의 개수예요.'}
],
[
{q:'다음 코드의 결과는?',code:'data = {"a": 1}\nprint(data.get("b"))',options:['0','False','None','KeyError'],answer:2,hint:'get의 기본값을 따로 적지 않았어요.',explain:'키 b가 없고 기본값도 지정하지 않았으므로 None이 반환됩니다.',trap:'없는 키의 [] 조회는 오류지만 get은 기본값을 반환해요.'},
{q:'딕셔너리에 새 항목을 추가하는 코드는?',code:'menu = {"커피": 3000}',options:['menu.add("차", 2500)','menu["차"] = 2500','menu.append("차")','menu.insert("차", 2500)'],answer:1,hint:'새 키에 값을 대입하면 항목이 만들어져요.',explain:'menu["차"] = 2500처럼 새 키에 값을 대입하면 항목이 추가됩니다.',trap:'add, append, insert는 딕셔너리 문법이 아니에요.'},
{q:'실행 결과로 알맞은 것은?',code:'stock = {"연필": 4}\nprint(stock.get("연필", 0))',options:['0','4','연필','None'],answer:1,hint:'키가 존재할 때는 기본값 대신 저장된 값을 돌려줘요.',explain:'연필 키가 있으므로 저장된 값 4가 반환됩니다.',trap:'기본값은 키가 없을 때만 사용돼요.'}
]]},
print:{label:'print 줄바꿈',sets:[
[
{q:'다음 코드의 출력 결과는?',code:'print("파이", "썬", sep="-")',options:['파이 썬','파이-썬','파이썬-','파이\\n썬'],answer:1,hint:'sep는 여러 값을 출력할 때 사이에 넣는 구분자예요.',explain:'sep="-"이므로 두 값 사이에 하이픈을 넣어 파이-썬을 출력합니다.',trap:'sep는 값 사이, end는 출력 끝에 붙어요.'},
{q:'두 print의 출력 결과는?',code:'print("Hi", end="!")\nprint("Py")',options:['Hi!Py','Hi\\n!Py','Hi ! Py','Hi!\\nPy'],answer:0,hint:'첫 print의 기본 줄바꿈을 end="!"로 바꿨어요.',explain:'첫 print가 줄바꿈 대신 !를 끝에 붙이고, 다음 print가 바로 이어 출력됩니다.',trap:'end를 지정하면 기본 줄바꿈 문자를 대체해요.'},
{q:'실행 결과로 맞는 것은?',code:'print(1, 2, 3, sep="", end="!")',options:['1 2 3!','123!','1,2,3','123\\n!'],answer:1,hint:'sep가 빈 문자열이면 값 사이에 문자가 들어가지 않아요.',explain:'값 사이 구분자는 없고 마지막에 !가 붙어 123!이 됩니다.',trap:'기본 sep는 공백 한 칸이에요.'}
],
[
{q:'다음 두 문장이 출력하는 것은?',code:'print("A", end=" ")\nprint("B")',options:['AB','A B','A\\nB','A  B'],answer:1,hint:'첫 print가 끝날 때 공백 하나를 붙입니다.',explain:'첫 출력 뒤 공백을 붙이고 줄바꿈은 하지 않아 두 번째 값이 이어집니다.',trap:'end=" "는 공백을 남기고 같은 줄에 출력해요.'},
{q:'다음 코드의 출력은?',code:'print("red", "blue", sep=" / ")',options:['redblue','red / blue','red, blue','red\\nblue'],answer:1,hint:'sep 문자열 전체가 두 값 사이에 들어가요.',explain:'sep=" / "이므로 두 값 사이에 공백-슬래시-공백이 삽입됩니다.',trap:'sep는 모든 인자 사이에 반복해서 적용됩니다.'},
{q:'기본 설정으로 두 번 출력하면 어떻게 될까요?',code:'print("봄")\nprint("여름")',options:['봄여름','봄 여름','각각 다른 줄','오류'],answer:2,hint:'print의 기본 end 값을 생각해봐요.',explain:'print의 기본 end는 줄바꿈 문자이므로 각 값이 서로 다른 줄에 출력됩니다.',trap:'end를 지정하지 않은 print는 줄바꿈해요.'}
]]},
slice:{label:'인덱싱 & 슬라이싱',sets:[
[
{q:'다음 코드의 결과는?',code:'word = "PYTHON"\nprint(word[1:4])',options:['PYT','YTH','YTHO','THO'],answer:1,hint:'인덱스 1부터 인덱스 4 직전까지예요.',explain:'인덱스 1, 2, 3의 문자인 Y, T, H가 선택됩니다.',trap:'슬라이싱의 끝 인덱스는 포함하지 않아요.'},
{q:'문자열의 마지막 글자를 가져오는 코드는?',code:'word = "CODE"',options:['word[4]','word[-1]','word[-4]','word[1]'],answer:1,hint:'음수 인덱스 -1은 마지막 요소를 가리켜요.',explain:'word[-1]은 문자열에서 마지막 글자인 E를 반환합니다.',trap:'길이가 4인 문자열의 양수 인덱스는 0부터 3까지예요.'},
{q:'아래 코드가 출력하는 것은?',code:'nums = [10, 20, 30, 40, 50]\nprint(nums[::2])',options:['[10, 30, 50]','[20, 40]','[10, 20]','[50, 30, 10]'],answer:0,hint:'세 번째 슬라이스 값은 간격이에요. 기본 시작부터 2칸씩 이동해요.',explain:'간격을 2로 지정해 인덱스 0, 2, 4의 값을 가져옵니다.',trap:'슬라이스 [::2]는 처음부터 두 칸마다 선택해요.'}
],
[
{q:'문자열에서 "THON"을 얻는 슬라이스는?',code:'word = "PYTHON"',options:['word[1:5]','word[2:]','word[:4]','word[-2:]'],answer:1,hint:'T의 인덱스는 2예요. 뒤쪽 끝은 생략할 수 있어요.',explain:'word[2:]는 인덱스 2부터 끝까지 가져오므로 THON입니다.',trap:'끝 인덱스를 생략하면 문자열 끝까지 선택해요.'},
{q:'다음 코드의 결과는?',code:'letters = ["a", "b", "c"]\nprint(letters[-2])',options:['a','b','c','오류'],answer:1,hint:'-1은 마지막, -2는 뒤에서 두 번째 항목이에요.',explain:'뒤에서 두 번째 항목은 b입니다.',trap:'음수 인덱스는 뒤에서부터 -1, -2 순으로 세요.'},
{q:'실행 결과로 올바른 것은?',code:'text = "ABCDEFG"\nprint(text[::3])',options:['ADG','ABCD','ACEG','GDA'],answer:0,hint:'인덱스 0부터 세 칸 간격으로 선택해요.',explain:'인덱스 0, 3, 6의 문자는 A, D, G입니다.',trap:'간격이 3이면 인덱스 0, 3, 6처럼 이동해요.'}
]]}
};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const st={topic:'loops',minutes:10,difficulty:'normal',answers:{},combo:0,began:0,remaining:600,timer:null,sets:{},results:[],submitted:false};
let profile={};try{profile=JSON.parse(localStorage.getItem('pycram-profile'))||{}}catch{}
let xp=Number(profile.xp)||0,best=Number(profile.bestCombo)||0,streak=Number(profile.streak)||0;
function save(){ $('#xpValue').textContent=xp.toLocaleString();$('#sideXp').textContent=xp.toLocaleString();$('#bestCombo').textContent=best;$('#streakValue').textContent=streak;try{localStorage.setItem('pycram-profile',JSON.stringify({xp:xp,bestCombo:best,streak:streak}))}catch{} }
save();
function view(name){$$('.view').forEach(x=>x.classList.toggle('active-view',x.id===name+'View'));$$('.nav-link').forEach(x=>x.classList.toggle('active',x.dataset.view===name));$('.main-nav').classList.remove('open');window.scrollTo({top:0,behavior:'smooth'})}
function toast(msg){let el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2300)}
function render(){
const data=st.questions;
$('#topicLabel').textContent=topics[st.topic].label;$('#progressCount').textContent='01';$('#progressBar').style.width='33.333%';$('#bossHp').style.width='100%';$('#bossHpText').textContent='3 / 3';$('#comboValue').textContent='0';$('#comboCaption').textContent='정답을 연속으로 맞혀봐!';
$('#coachBubble').firstChild.textContent='준비됐어? 코드를 한 줄씩 읽어보면 답이 보여!';
$('#submitBtn').innerHTML='정답 제출하고 보스 공격하기! <span>⚔</span>';
$('#questionStack').innerHTML=data.map((q,i)=>'<article class="question-card" data-question="'+i+'"><div class="question-head"><span class="question-num">QUESTION 0'+(i+1)+'</span><span class="difficulty-tag">'+(st.difficulty==='hard'?'🔥 도전':'🌱 보통')+'</span></div><p class="question-prompt">'+esc(q.q)+'</p><pre class="code-block"><code>'+esc(q.code).replace(/  /g,' &nbsp;')+'</code></pre><div class="options-grid">'+q.options.map((o,j)=>'<button class="option" data-option="'+j+'" aria-pressed="false"><span class="letter">'+ 'ABCD'[j] +'</span><span>'+esc(o)+'</span></button>').join('')+'</div><div class="hint-row"><button class="hint-btn">💡 힌트 보기</button><div class="hint-content">'+esc(q.hint)+'</div></div></article>').join('');
$('#submitBtn').disabled=true;st.submitted=false;
$$('.question-card .option').forEach(b=>b.addEventListener('click',()=>{if(st.submitted)return;const card=b.closest('.question-card'),i=Number(card.dataset.question);st.answers[i]=Number(b.dataset.option);$$('.option',card).forEach(x=>{x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',String(x===b))});$('#submitBtn').disabled=Object.keys(st.answers).length!==3}));
$$('.hint-btn').forEach(b=>b.addEventListener('click',()=>{const hint=b.nextElementSibling;hint.classList.toggle('open');b.textContent=hint.classList.contains('open')?'💡 힌트 접기':'💡 힌트 보기'}));
}
function tick(){let m=String(Math.floor(st.remaining/60)).padStart(2,'0'),s=String(Math.max(0,st.remaining%60)).padStart(2,'0');$('#timerDisplay').textContent=m+':'+s;$('.run-timer').classList.toggle('urgent',st.remaining<=60)}
function start(){clearInterval(st.timer);st.answers={};st.combo=0;st.submitted=false;let arr=topics[st.topic].sets,idx=st.sets[st.topic]||0;st.questions=arr[idx%arr.length];st.sets[st.topic]=idx+1;st.remaining=st.minutes*60;st.began=Date.now();render();tick();view('quiz');st.timer=setInterval(()=>{st.remaining--;tick();if(st.remaining<=0){clearInterval(st.timer);grade(true)}},1000)}
function grade(timeout){
if(st.submitted)return;if(!timeout&&Object.keys(st.answers).length!==3){toast('세 문항의 답을 모두 골라주세요!');return}
st.submitted=true;clearInterval(st.timer);let score=0,run=0,max=0;
st.results=st.questions.map((q,i)=>{let ans=st.answers[i],ok=ans===q.answer;if(ok){score++;run++;max=Math.max(max,run)}else run=0;return{q:q,answer:ans,correct:ok}});
let earned=score*50+(score===3?50:0);xp+=earned;best=Math.max(best,max);if(score)streak=Math.max(streak,1);save();
st.results.forEach((r,i)=>{let card=$('.question-card[data-question="'+i+'"]');$$('.option',card).forEach((b,j)=>{b.disabled=true;if(j===r.q.answer)b.classList.add('correct');if(j===r.answer&&!r.correct)b.classList.add('wrong')});if(r.correct)card.classList.add('celebrate')});
$('#bossHp').style.width=(100-score/3*100)+'%';$('#bossHpText').textContent=(3-score)+' / 3';$('#comboValue').textContent=max;$('#comboCaption').textContent=score===3?'완벽해! 보스를 물리쳤어!':score?'좋아, 정답을 맞혔어!':'다시 도전하면 돼!';
$('#coachBubble').firstChild.textContent=score===3?'완벽한 공격이야! 함정 드래곤을 물리쳤어!':score?'좋아! 오답도 확인하면 다음엔 맞힐 수 있어.':'괜찮아! 해설을 읽고 한 번 더 도전해보자.';
$('#submitBtn').disabled=true;$('#submitBtn').innerHTML='채점 완료! 결과 확인하기 ✓';setTimeout(()=>result(score,earned,max,timeout),550)
}
function result(score,earned,max,timeout){
$('#resultTitle').textContent=score===3?'완벽한 클리어!':score?'퀘스트 완료!':'다시 도전해봐요!';$('#resultSubtitle').textContent=timeout?'시간이 끝났어요. 정답과 핵심 개념을 확인해봐요.':score===3?'함정 드래곤을 물리쳤어요. 대단해요!':'정답과 해설을 확인하고 다음 퀘스트로 가요.';
$('#scoreText').innerHTML=score+'<span>/3</span>';$('.score-orbit').style.background='conic-gradient(var(--green) '+score/3*100+'%, #dfe9d4 0)';$('#scoreMessage').textContent=score===3?'완벽하게 전부 맞혔어요!':score===0?'오답노트가 다음 정답의 열쇠예요.':score+'문제를 맞혔어요. 잘하고 있어요!';
$('#earnedXp').textContent=earned;$('#resultCombo').textContent=max;let elapsed=st.minutes*60-st.remaining;$('#clearTime').textContent=String(Math.floor(elapsed/60)).padStart(2,'0')+':'+String(elapsed%60).padStart(2,'0');$('#reviewCount').textContent='3개 문항';
$('#reviewList').innerHTML=st.results.map((r,i)=>'<article class="review-item"><div class="review-top"><span class="answer-mark '+(r.correct?'right':'wrong')+'">'+(r.correct?'✓':'×')+'</span><b>문제 0'+(i+1)+'</b><small>'+(r.correct?'정답이에요!':r.answer===undefined?'시간 초과 · 미응답':'다시 확인해요')+'</small></div><p class="review-question">'+esc(r.q.q)+'</p><div class="review-answer">내 답: <b>'+(r.answer===undefined?'선택하지 않음':'ABCD'[r.answer]+'. '+esc(r.q.options[r.answer]))+'</b>　 정답: <b>'+'ABCD'[r.q.answer]+'. '+esc(r.q.options[r.q.answer])+'</b></div><div class="review-explanation"><strong>🐍 파이 쌤 해설</strong>'+esc(r.q.explain)+'<br><b>시험 방어 팁</b> '+esc(r.q.trap)+'</div></article>').join('');
view('results');if(score)confetti()
}
function confetti(){let layer=$('#confetti'),colors=['#82ce39','#ffb703','#3b82f6','#f28c92','#b897ff'];for(let i=0;i<42;i++){let bit=document.createElement('i');bit.className='confetti-piece';bit.style.left=Math.random()*100+'vw';bit.style.background=colors[i%colors.length];bit.style.animationDelay=Math.random()*.5+'s';layer.append(bit);setTimeout(()=>bit.remove(),2400)}}
$$('.nav-link').forEach(b=>b.addEventListener('click',()=>{let n=b.dataset.view;if(n==='quiz'&&!st.questions){toast('먼저 주제와 시간을 선택해 퀘스트를 시작해요!');view('home');return}if(n==='results'&&!st.results.length){toast('첫 퀘스트를 완료하면 오답노트가 생겨요!');view('home');return}view(n)}));
$$('.topic-card').forEach(b=>b.addEventListener('click',()=>{$$('.topic-card').forEach(x=>x.classList.toggle('selected',x===b));st.topic=b.dataset.topic}));
$$('.segmented button').forEach(b=>b.addEventListener('click',()=>{$$('.segmented button').forEach(x=>x.classList.toggle('selected',x===b));st.minutes=Number(b.dataset.minutes)}));
$$('.difficulty-chips button').forEach(b=>b.addEventListener('click',()=>{$$('.difficulty-chips button').forEach(x=>x.classList.toggle('selected',x===b));st.difficulty=b.dataset.difficulty}));
$('#startBtn').addEventListener('click',start);$('#cheatStartBtn').addEventListener('click',()=>{view('home');start()});$('#retryBtn').addEventListener('click',start);$('#backHome').addEventListener('click',()=>{clearInterval(st.timer);view('home')});$$('[data-open-cheatsheet]').forEach(b=>b.addEventListener('click',()=>view('cheatsheet')));$('.menu-toggle').addEventListener('click',()=>$('.main-nav').classList.toggle('open'));$('#submitBtn').addEventListener('click',()=>grade(false));
})();
