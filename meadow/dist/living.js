const visited=new Set(JSON.parse(sessionStorage.getItem('openedWork')||'[]'))
let audioDesk,soundOn=localStorage.officeSound==='on',turning
function noise(kind,force=false){
 if((!soundOn&&!force)||!audioDesk)return
 const ctx=audioDesk,now=ctx.currentTime
 const [hz,len,n]=({paper:[720,.14,1],print:[175,.07,6],click:[290,.05,1],bird:[1440,.1,2]})[kind]
 for(let i=0;i<n;i++){
  const when=now+i*(len+.023),amp=ctx.createGain(),filter=ctx.createBiquadFilter()
  let src
  if(kind==='paper'){
   src=ctx.createBufferSource()
   const buf=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*len),ctx.sampleRate)
   const samples=buf.getChannelData(0)
   for(let j=0;j<samples.length;j++)samples[j]=Math.random()*2-1
   src.buffer=buf
  }else{
   src=ctx.createOscillator();src.type=kind==='bird'?'sine':'triangle'
   src.frequency.setValueAtTime(hz+i*24,when)
   src.frequency.exponentialRampToValueAtTime(hz*(kind==='bird'?1.4:.45),when+len)
  }
  filter.type='lowpass';filter.frequency.value=2900
  amp.gain.setValueAtTime(.0001,when);amp.gain.linearRampToValueAtTime(.055,when+.007)
  amp.gain.exponentialRampToValueAtTime(.0001,when+len)
  src.connect(filter).connect(amp).connect(ctx.destination);src.start(when);src.stop(when+len)
 }
}
function turnSheet(){
 turning?.skipTransition()
 const j=currentProject(),out=$('.dossier'),key=out?Number(out.dataset.project):j
 const query='#file-'+key+' .fan img:last-child'
 const before=$(out?'.stage img':query)
 if(!before||still.matches||!document.startViewTransition||out&&!(deskHash()==='#file-'+key||lastFile===key&&['','#work'].includes(deskHash()))){navigateDesk();return}
 before.style.viewTransitionName='sheet'
 let after
 const tr=turning=document.startViewTransition(()=>{
  document.body.classList.add('turning')
  navigateDesk()
  after=$(out?query:'.stage img')
  if(after)after.style.viewTransitionName='sheet'
 })
 tr.finished.finally(()=>{
  before.style.viewTransitionName=''
  if(turning!==tr)return
  if(after)after.style.viewTransitionName=''
  document.body.classList.remove('turning')
  turning=null
 })
}
function routeStop(job){
 const node=$('.routeStop')
 if(!node)return
 node.dataset.stop=job
 node.querySelector('span').textContent=({teacher:t('Pyeongchang · Gangneung','평창 · 강릉'),gige:t('Seongnam','성남'),compass:t('Seoul','서울')})[job]
}
function powerDesk(on){
 const monitor=$('.monitor')
 monitor.classList.toggle('asleep',!on)
 monitor.querySelector('.power')?.setAttribute('aria-pressed',on)
 $('.screen').inert=!on
}
function printAward(award,detail){
 const sheet=document.createElement('section')
 sheet.id='certificate'
 sheet.innerHTML='<p>ANNA READY &nbsp; / &nbsp; SUWON</p><h1>'+t('Certificate of Unnecessary Printing','무한 인쇄상')+'</h1><p>'+t('For exceptional commitment to a task that could have been completed considerably earlier.','다시 인쇄를 아홉 번 누르고 이 상장까지 인쇄한 분께 드립니다.')+'</p><hr>'+t('Recipient','수상자')+'<p>'+t('Department of Administrative Affairs · Anna Ready','나무 일동 승인')+'</p>'
 if(award){
  sheet.querySelector('h1').textContent=award
  sheet.querySelector('p:nth-of-type(2)').textContent=detail
  if(visited.size===5&&award===t('Certified folder inspector','공인 폴더 검사관')){
   sheet.querySelector('hr').insertAdjacentHTML('beforebegin','<svg class="seal" viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="48" cy="48" r="45"/><circle cx="48" cy="48" r="40" stroke-dasharray="2 4"/><path d="M34 42C9 1 48 9 47 39H50C52 5 83 7 62 42C85 82 9 82 34 42Z"/><path d="M40 50v4m16-4v4m-12 3q4 7 8 0M22 54l14 3m-13 5 13-2m37-6-13 3m12 5-12-2"/></svg>')
   sheet.querySelector('p:last-child').textContent=t('Filed by Tony · Logistics · Staff 0001','접수 담당 · 물류팀 토니 · 사번 0001')
  }
 }
 document.body.append(sheet)
 window.print()
 sheet.remove()
}
function liveDesk(active){
 const signal=sceneEvents.signal
 if(active>=0){visited.add(active);sessionStorage.openedWork=JSON.stringify([...visited])}
 for(const j of visited)$('#file-'+j)?.classList.add('read')
 const update=()=>{
  const dest=active>=0?'work':['contact','about','work'].find(id=>{const el=$('#'+id);return el&&el.getBoundingClientRect().top<innerHeight*.4})
  for(const a of document.querySelectorAll('nav a:not(.logo)')){
   if(a.hash==='#'+dest)a.setAttribute('aria-current','location')
   else a.removeAttribute('aria-current')
  }
  const cloud=$('.cloudbank')
  if(cloud&&!still.matches)cloud.style.translate='0 '+Math.min(scrollY*.09,80)+'px'
 }
 update()
 window.addEventListener('scroll',update,{passive:true,signal})
 if($('.monitor')){
  $('.monitor').insertAdjacentHTML('beforeend','<button class=power aria-pressed=true aria-label="'+t('Monitor power','모니터 전원')+'"></button>')
  $('.power').onclick=()=>powerDesk($('.monitor').classList.contains('asleep'))

  $('.jobs').insertAdjacentHTML('beforebegin','<div class=routeStop aria-hidden=true><svg viewBox="165 45 215 115"><use href="#routeLand"/><use href="#routeLine"/><circle cx="315" cy="134" r="8"/><circle cx="354" cy="96" r="8"/><circle cx="221" cy="135" r="8"/><circle cx="194" cy="106" r="8"/></svg><span></span></div>')
  $('.map-land').id='routeLand';$('.map-route').id='routeLine'
  routeStop($('.job[aria-pressed=true]').dataset.place)
 }
 $('.hero .garden i:nth-child(2)')?.insertAdjacentHTML('beforeend','<span class=wings></span><span class=reel></span><span class=reel></span>')
 $('#work .face')?.insertAdjacentHTML('beforeend','<span aria-hidden=true class=beetle></span>')
 if(window.AudioContext){
  const slot=$('.hero')||$('footer')
  slot.insertAdjacentHTML('beforeend','<button class=sound></button>')
  const b=$('.sound')
  b.innerHTML='<i aria-hidden="true"><b></b></i><span></span>'
  const label=()=>{b.setAttribute('aria-pressed',soundOn);b.lastChild.textContent=soundOn?t('Sound on','소리 켬'):t('Sound off','소리 끔')}
  label()
  if(soundOn&&!audioDesk)document.addEventListener('pointerdown',()=>{audioDesk??=new AudioContext();audioDesk.resume()},{once:true,signal})
  b.onclick=()=>{audioDesk??=new AudioContext();audioDesk.resume();soundOn=!soundOn;localStorage.officeSound=soundOn?'on':'off';label();noise('click',true)}
  document.addEventListener('click',e=>{
   const hit=e.target.closest('button,a,summary')
   if(hit&&hit!==b)noise(hit.matches('.printer')?'print':hit.matches('.label,.documents,.back,.controls button,summary')?'paper':'click')
  },{signal,capture:true})
 }
}
