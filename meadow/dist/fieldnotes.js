// Each note points into the corresponding material rather than repeating the project synopsis.
function fieldNotes(i){
 const entries=[
 [t('One seating plan, two audiences','같은 자리표, 두 가지 화면'),
 t('I separated the view teachers edit from the one they project. A student needs to find a desk. The teacher also needs to keep a seat fixed or separate two classmates. Compare the editing controls in the teacher view with the seating plan in Present Mode.','교사는 자리를 고정하거나 두 학생을 떨어뜨려야 하지만 학생은 자기 자리만 찾으면 됩니다. 교사 화면의 편집 도구와 발표 모드의 자리표를 비교해 보세요.'),
 [[0,2,'Seating rules','자리 배치 규칙'],[0,3,'Present Mode','발표 모드'],[0,7,'Korean interface','한국어 화면']]],
 [t('One line worth hearing twice','한 소절을 두 번 듣는 이유'),
 t('The first listen gives students a question to answer. On the second, they listen for the words that support their answer. A short clip leaves time to replay the tricky part and compare what two listeners heard.','처음에는 질문에 대한 답을 생각하며 듣고, 두 번째에는 답의 근거가 되는 표현을 찾습니다. 짧은 구간을 사용하면 어려운 부분을 다시 듣고 서로 들은 내용을 비교할 시간이 생깁니다.'),
 [[1,3,'Listening guide','듣기 안내'],[1,5,'Lyric example','가사 예시'],[1,7,'Ordering task','순서 맞추기']]],
 [t('Where the course ends','연수 이후의 과제'),
 t('I helped design the 15-hour course. My graduate work looks at a separate question. What support can a new teacher get once a real lesson goes differently from the plan? I use the Gyeonggi example to examine the limits of a short course and the role of mentoring.','15시간 연수 설계에 참여한 뒤 대학원에서 한 가지 질문을 더 살펴봤습니다. 실제 수업이 계획과 달라질 때 신규 교사는 어떤 도움을 받을 수 있을까요? 경기도 사례를 토대로 단기 연수의 한계와 멘토링의 역할을 검토했습니다.'),
 [[0,1,'Research focus','연구 주제'],[0,11,'Course limitations','연수의 한계'],[0,13,'Recommendations','제언']]],
 [t('What counts as a good prediction?','좋은 예측이란?'),
 t('I ask learners to return to their first idea after reading. Someone who changes their mind and points to a sentence can show more understanding than someone who guessed correctly. The follow-up question is “Which words helped you decide?”','글을 읽은 뒤 처음 생각으로 돌아갑니다. 처음부터 맞힌 학생보다 근거를 짚어 생각을 바꾼 학생이 글을 더 깊이 이해했을 수도 있습니다. “어떤 표현을 보고 그렇게 생각했나요?”라고 물어보세요.'),
 [[0,3,'Evidence of understanding','이해의 근거'],[1,3,'Read the passage','본문 읽기'],[1,5,'After reading','읽은 후 활동']]],
 [t('From a conversation to a reply','대화에서 실제 답변까지'),
 t('A learner may recognise a job title and still be unsure how to address a colleague. Start with the HR dialogue, compare the levels of formality, then try the practice page before checking the phrase bank.','직급을 알아도 동료를 어떻게 불러야 할지 망설일 수 있습니다. 인사팀 대화를 읽고 높임의 정도를 비교한 다음, 표현 모음을 보기 전에 연습 문제를 풀어 보세요.'),
 [[1,12,'HR dialogue','인사팀 대화'],[1,22,'Register ladder','높임 표현'],[1,29,'Practice','연습'],[1,23,'Phrase bank','표현 모음'],[0,4,'Cards','단어 카드']]]
 ][i]
 const note=document.createElement('details')
 note.className='fieldnote'
 note.innerHTML='<summary>'+t('Behind the work','설계 이야기')+'</summary><h3>'+entries[0]+'</h3><p>'+entries[1]+'</p><div></div>'
 for(const [group,page,en,ko] of entries[2]){
  const b=document.createElement('button')
  b.textContent=t(en,ko)+' ↘'
  b.onclick=()=>showPlate(group,page)
  note.lastChild.append(b)
 }
 $('.downloads').before(note)
 const stage=$('.viewer')
 const tab=document.createElement('div')
 tab.className='readerCap'
 tab.innerHTML='<span></span><button>'+t('Copy project link','프로젝트 링크 복사')+'</button>'
 stage.before(tab)
 const label=tab.firstChild
 const names=[t('Screenshots','앱 화면'),t('Selected slides','발췌 슬라이드'),t('Research slides','연구 발표'),t('Reading sequence','독해 활동'),t('Book preview','교재 미리보기')]
 const showCount=()=>{
 const [group,n]=JSON.parse(sessionStorage.getItem('page'+i)||'[0,0]')
 label.textContent=(i===0&&group===3?t('Visual identity','시각 디자인'):group?$('.sets [aria-pressed=true]')?.textContent:names[i])||names[i]
 if(i===1){
  const count=String(n+1).padStart(2,'0')+' / '+String(plates[i][group].length).padStart(2,'0')
  if(label.dataset.count!==count){label.dataset.count=count;twitch(label,[{translate:'0 -2px'},{translate:'0 0'}],130,'ease-out')}
 }
 if(i===4)tab.style.setProperty('--progress',(n+1)/plates[i][group].length*100+'%')
 }
 showCount()
 const obs=new MutationObserver(showCount)
 obs.observe(stage,{childList:true,subtree:true})
 sceneEvents.signal.addEventListener('abort',()=>obs.disconnect(),{once:true})
 const copy=tab.lastChild,initial=copy.textContent
 copy.onclick=async()=>{
 const link=new URL(projectPath(i),location.origin).href
 try{await navigator.clipboard.writeText(link);copy.textContent=t('Link copied ✓','복사 완료 ✓');setTimeout(()=>copy.textContent=initial,1800)}
 catch{const field=document.createElement('input');field.readOnly=true;field.value=link;field.setAttribute('aria-label',initial);copy.replaceWith(field);field.select()}
 }
 copy.setAttribute('aria-live','polite')
 if(i===2)$('.folioMark').insertAdjacentHTML('afterend','<div class="institutionLine">'+t('MSc in Education · University of Southampton','사우샘프턴 대학교 · 교육학 석사과정')+'</div>')
 if(i===4)$('.folioMark').insertAdjacentHTML('afterend','<div class="institutionLine">'+t('첫 출근했습니다! · Anna Ready · November 2026','Korean Office Survival Guide · Anna Ready · 2026년 11월')+'</div>')
}
function showPlate(group,page){
 const v=$('.viewer');v.openPage(group,page)
 const target=v.querySelector('.stage button, video')
 target?.focus({preventScroll:true})
 v.scrollIntoView({block:'start',behavior:still.matches?'instant':'smooth'})
}
function beeSequence(box){
 const choice=t(['Honey','Pollen'],['꿀','꽃가루'])
 box.innerHTML='<img class=bee alt="" src=field-3.webp><h3>'+t('What travels between flowers?','꽃 사이를 옮겨 다니는 것은?')+'</h3><p>'+t('Predict what a bee carries from one flower to the next.','벌이 이 꽃에서 저 꽃으로 무엇을 옮길지 예상해 보세요.')+'</p><div class="prediction"></div><div class="evidence" aria-live="polite"></div>'
 const evidence=box.lastChild
 choice.forEach((name,n)=>{
 const b=document.createElement('button')
 b.textContent=name;b.setAttribute('aria-pressed','false')
 box.querySelector('.prediction').append(b)
 b.onclick=()=>{
 for(const btn of b.parentNode.children)btn.setAttribute('aria-pressed',btn===b)
 evidence.innerHTML='<p>'+t('A bee drinks nectar. Pollen sticks to its legs. Some of that pollen rubs off when the bee lands on another flower.','벌이 꿀을 빨아 먹을 때 다리에 꽃가루가 묻습니다. 벌이 다른 꽃에 앉으면 그 꽃에 꽃가루가 조금 떨어집니다.')+'</p><strong>'+t('Which detail supports the answer?','답의 근거가 되는 내용은 무엇인가요?')+'</strong><div></div><p role="status"></p>'
 const status=evidence.lastChild
 const examples=t(['It drinks nectar.','Pollen rubs off.'],['꿀을 먹습니다.','꽃가루가 떨어집니다.'])
 examples.forEach((line,j)=>{
 const btn=document.createElement('button');btn.textContent=line
 btn.setAttribute('aria-pressed','false')
 btn.onclick=()=>{
 for(const el of btn.parentNode.children)el.setAttribute('aria-pressed',el===btn)
 status.textContent=j===0?t('That tells us what the bee eats. What leaves its legs?','벌의 먹이에 대한 내용이에요. 다리에서 무엇이 떨어지나요?'):n?t('You predicted pollen and found the evidence.','예측한 꽃가루의 근거를 찾았어요.'):t('The evidence changes the prediction from honey to pollen.','근거를 보고 처음 예상한 꿀을 꽃가루로 바꿀 수 있어요.')
 if(j){const go=document.createElement('button');go.textContent=t('See the sample text ↓','예시 본문 보기 ↓');go.onclick=()=>showPlate(1,3);status.append(document.createElement('br'),go)}
 }
 evidence.querySelector('div').append(btn)
 })
 }
 })
}
function seatingSample(){
 const sample=document.createElement('details')
 sample.className='lab miniSeats'
 sample.innerHTML='<summary>'+t('Lite browser demo · Shuffle eight seats','간단한 웹 체험 · 8명 자리 섞기')+'</summary><div class="exercise"><p>'+t('This simulation uses eight fictional students. The early desktop release also includes seating rules, Present Mode, groups, a name wheel and a timer.','가상의 학생 8명으로 자리 섞기만 체험합니다. PC용 초기 버전에서는 자리 배치 규칙, 발표 모드, 모둠 편성, 이름 룰렛과 타이머도 사용할 수 있습니다.')+'</p><small>'+t('Front of class','칠판')+'</small><div class="chairs" aria-live="polite" aria-atomic="true"></div><button>'+t('Shuffle seats','자리 섞기')+' ↻</button></div>'
 const room=sample.querySelector('.chairs')
 const names=t(['Min','Sol','Kai','Jo','Tae','Yu','Bea','Bo'],['민','솔','카이','조','태','유','비','보'])
 const students=names.map((_,i)=>i)
 const draw=()=>{
  room.dataset.order=JSON.stringify(students)
  room.innerHTML=students.map(n=>'<span data-id="'+n+'">'+names[n]+'</span>').join('')
 }
 room.restoreOrder=ids=>{students.splice(0,8,...ids);draw()}
 draw()
 sample.querySelector('button').onclick=()=>{
  const old=new Map([...room.children].map(el=>[el.dataset.id,el.getBoundingClientRect()]))
  const before=students.join()
  for(let i=students.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[students[i],students[j]]=[students[j],students[i]]}
  if(before===students.join())students.push(students.shift())
  draw()
  for(const el of room.children){
   const a=old.get(el.dataset.id),b=el.getBoundingClientRect()
   twitch(el,[{transform:'translate('+(a.x-b.x)+'px,'+(a.y-b.y)+'px)'},{transform:'none'}],310,'ease-out')
  }
 }
 $('.viewer').after(sample)
}

function hideTony(i){
 const notes={
  1:t('I was asked to rewind the tape. I’m halfway to the button.','테이프를 되감으래요. 버튼까지 절반 왔어요.'),
  3:t('The bee has visited twelve flowers. I’m still on the first petal.','벌은 벌써 열두 송이를 다녀왔어요. 전 아직 첫 꽃잎에 있어요.'),
  4:t('I submitted my leave request in March. It should reach HR by Christmas.','3월에 휴가 신청서를 냈어요. 크리스마스쯤 인사팀에 도착할 거예요.')
 }
 if(!notes[i])return
 const b=document.createElement('button')
 b.className='stowaway'
 b.type='button'
 b.setAttribute('aria-haspopup','dialog')
 b.setAttribute('aria-label',t('A note from Tony the snail','달팽이 토니의 메모'))
 b.innerHTML='<img alt="" src="/field-2.webp" width="44" height="44">'
 $('.viewer').after(b)
 b.onclick=()=>{
  dialog.className='badge dispatch'
  dialog.onclick=null
  dialog.setAttribute('aria-label',b.getAttribute('aria-label'))
  dialog.innerHTML='<form method="dialog"><button aria-label="'+t('Close','닫기')+'">×</button></form><img src="/field-2.webp" alt=""><strong>'+t('Tony · Logistics','토니 · 물류팀')+'</strong><p>'+notes[i]+'</p><small>'+t('Staff 0001 · File ','사번 0001 · 파일 ')+'0'+(shelfOrder.indexOf(i)+1)+'</small>'
  dialog.showModal()
  noise('paper')
 }
}
