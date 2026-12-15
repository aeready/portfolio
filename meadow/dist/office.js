function receipts(){
 const station=$('.station')
 if(!station)return
 let buttons=[]
 if(sessionStorage.bellTicket!==undefined)buttons.push('<button onclick="issueScore()">'+t('Score ticket','게임 점수표')+'</button>')
 if(visited.size===5)buttons.push('<button onclick="ticket(1)">'+t('Folder inspector','폴더 검사관')+'</button>')
 station.querySelector('.extras')?.remove()
 if(buttons.length)station.insertAdjacentHTML('beforeend','<div class=extras>'+buttons.join('')+'</div>')
}
function issueScore(){delete sessionStorage.issueScore;ticket(0)}
function ticket(i){
 const award=[t('Before the Bell','종 치기 전에'),t('Certified folder inspector','공인 폴더 검사관')][i]
 const detail=[t('Score ','점수 ')+sessionStorage.bellTicket+t(' · Best ',' · 최고 ')+localStorage.bellBest,t('5 of 5 inspected','폴더 5개 검사 완료')][i]
 const slip=$('#slip'),p=$('.printer'),n=p.dataset.prints||0
 p.dataset.ticket=1;p.dataset.prints=1
 printAddress(p);p.dataset.prints=n
 slip.querySelector('small').textContent=award
 slip.querySelector('.award')?.remove()
 slip.querySelector('.barcode').hidden=true
 const b=document.createElement('button')
 b.className='award';b.textContent=detail+' ↗'
 b.onclick=()=>printAward(award,detail);slip.append(b)
}
function office(active){
 const signal=sceneEvents.signal
 if(active>=0){demo(active);projectNote(active)}
 if($('#contact')){
  receipts()
  if(sessionStorage.issueScore)issueScore()
  const printer=$('.printer')
  const appear=new IntersectionObserver(entries=>{
   if(!entries.some(e=>e.isIntersecting&&e.intersectionRatio>=.55))return
   appear.disconnect()
   if(!printer.dataset.prints&&!printer.hasAttribute('data-ticket'))printAddress(printer)
  },{threshold:[.55]})
  appear.observe(printer)
  signal.addEventListener('abort',()=>appear.disconnect(),{once:true})
  $('#contact .garden').insertAdjacentHTML('beforeend','<img class=bells src=field-12.webp alt="">')
 }
 if($('.monitor')){
  const m=$('.monitor')
  m.insertAdjacentHTML('beforeend','<img class=moss src=field-11.webp alt="">')
  $('.console').insertAdjacentHTML('beforeend','<button class="drive" aria-expanded="false"><i aria-hidden="true"><b>FINAL_final<br>진짜최종</b></i><span>'+t('Play','게임')+'</span></button>')
  const disk=$('.drive')
  disk.onclick=async()=>{
   if(m.eject){m.eject();return}
   powerDesk(true);disk.disabled=true
   try{
    if(!window.bellGame)await new Promise((resolve,reject)=>{
     const s=document.createElement('script');s.src='bell.js?v=20261216';s.onload=resolve;s.onerror=reject;document.head.append(s)
    })
    if(!signal.aborted){
     bellGame(m,signal)
     const bounds=$('.skills').getBoundingClientRect()
     if(bounds.top<50||bounds.bottom>innerHeight)$('.skills').scrollIntoView({block:'center',behavior:still.matches?'instant':'smooth'})
    }
   }catch{disk.querySelector('span').textContent=t('Retry','재시도')}
   finally{disk.disabled=false}
  }
  let presses=0
  $('.power').onclick=()=>{
   m.eject?.()
   powerDesk(m.classList.contains('asleep'))
   if(++presses===4){
    receipts()
    $('#readout').innerHTML='<button class=powerJoke>'+t('Have you tried leaving it on?','그냥 켜 두는 건 어떨까요?')+' ↵</button>'
    $('.powerJoke').onclick=()=>switchSkill(0)
   }
  }
 }
 if($('#work')){
  const field=$('#work+.meadow')
  field.removeAttribute('aria-hidden')
  field.innerHTML='<button class=snail aria-label="'+t('Tony the snail’s staff ID','달팽이 토니의 사원증')+'"></button><img class=hopper alt="" src=field-13.webp>'
  $('.snail').onclick=()=>{
   receipts()
   dialog.onclick=null;dialog.className='badge';dialog.setAttribute('aria-label',t('Tony the snail’s staff ID','달팽이 토니의 사원증'))
   dialog.innerHTML='<form method=dialog><button aria-label="'+t('Close','닫기')+'">×</button></form><img alt="" src=field-2.webp><strong>'+t('Tony · 0001','토니 · 0001')+'</strong><p>'+t('Logistics<br>Employment status · In transit','물류팀<br>근무 상태 · 이동 중')+'</p>'
   dialog.showModal()
  }
  if(sessionStorage.restoreDesk&&(deskHash()===sessionStorage.workHash||deskHash()==='#file-'+JSON.parse(sessionStorage.returnTo||'[]')[0])){
   const open=JSON.parse(sessionStorage.restoreDesk)
   document.body.classList.add('turning')
   for(let id of open)if($('#'+id+' .label')?.getAttribute('aria-expanded')==='false')toggle($('#'+id+' .label'))
   void $('#work').offsetHeight
   if(!turning)document.body.classList.remove('turning')
  }
 }
 if(deskHash().startsWith('#project/')&&active<0){
  $('main').innerHTML='<section class=lost><img src=desk-4.webp alt=""><h1>404</h1><p>'+t('This document appears to have been filed somewhere very sensible.','분명 찾기 좋은 곳에 잘 넣어 두었는데요.')+'</p><a href="#work">← '+t('Back to folders','폴더로 돌아가기')+'</a></section>'
 }
}
function demo(i){
 const folio=$('.folio'),obj=$('.carousel')
 if(i<2)return
 const names=[null,null,t('Give the projector a whack','프로젝터 톡톡 두드리기'),t('Try a reading activity','꿀벌 수업 체험'),t('Practise a workplace phrase','표현 카드 뒤집기')]
 const lab=document.createElement('details');lab.className='lab'
 lab.innerHTML='<summary>'+names[i]+'</summary><div class=exercise></div>'
 folio.after(lab)
 const box=lab.lastChild
 const button=(name,fn)=>{let b=document.createElement('button');b.textContent=name;b.onclick=fn;box.append(b);return b}
 obj.setAttribute('aria-label',names[i]);obj.setAttribute('aria-expanded','false')
 obj.onclick=()=>{lab.open=!lab.open;if(lab.open)lab.querySelector('summary').focus({preventScroll:true})}

 lab.ontoggle=()=>obj.setAttribute('aria-expanded',lab.open)
 if(i===2){
  lab.remove()
  const game=document.createElement('div')
  game.className='repair'
  folio.after(game)
  game.innerHTML='<p role=status></p><button></button>'
  const [status,key]=game.children
  obj.removeAttribute('aria-expanded')
  const lines=[
   t('No signal. The workshop starts in 30 seconds.','신호 없음. 연수 시작 30초 전.'),
   t('Searching for HDMI 1…','HDMI 1 검색 중…'),
   t('Searching for HDMI 2…','HDMI 2 검색 중…'),
   t('Have you tried turning it off and on again?','껐다 켜 보셨어요?'),
   t('The IT teacher walks in. It works.','정보 선생님이 들어오셨습니다. 갑자기 됩니다.')
  ]
  let n=0
  function update(){
   const won=n===4
   status.textContent=lines[n]
   key.textContent=won?t('Unplug it ↻','플러그 뽑기 ↻'):n?t('Try again','다시 두드리기'):names[2]
   obj.setAttribute('aria-label',key.textContent)
   folio.dataset.lamp=won?3:Math.min(2,n)
   if(won){
    noise('bird')
    const slide=document.createElement('img')
    slide.className='projection';slide.src='plates/'+plates[2][0][0];slide.alt=t('Workshop title slide','발표 첫 화면')
    game.append(slide)
    twitch(slide,[{opacity:.2,filter:'blur(5px)'},{opacity:1,filter:'blur(0)'}],420)
   }else game.querySelector('img')?.remove()
  }
  key.onclick=obj.onclick=()=>{
   n=(n+1)%5
   const d=n%2?1:-1
   twitch(obj,[{rotate:'0deg'},{rotate:d*8+'deg',translate:'0 4px'},{rotate:-d*4+'deg'},{rotate:'0deg'}],290)
   if(n!==4)noise('click')
   update()
  }
  update()
 }else if(i===3){
  beeSequence(box)
 }else{
  let j=0,side=0
  const cards=[['확인 후 회신드리겠습니다.','I’ll check and get back to you.'],['자료 공유해 주셔서 감사합니다.','Thanks for sharing the materials.'],['잠시 통화 가능하실까요?','Do you have a moment for a call?']]
  const face=button(cards[0][0],()=>{side=1-side;flip()});face.className='phrase'
  function flip(){face.textContent=cards[j][side];twitch(face,[{transform:'rotateX(80deg)'},{}],190)}
  button(t('Flip ↻','뒤집기 ↻'),()=>face.click());button(t('Next →','다음 →'),()=>{j=(j+1)%cards.length;side=0;flip()})
 }
 document.querySelectorAll('.downloads a').forEach(a=>a.addEventListener('click',()=>twitch(a,[{filter:'brightness(1.6)'},{backgroundColor:'#d5efec'},{}])))
}
