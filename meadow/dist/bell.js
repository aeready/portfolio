// One school minute lasts six seconds. All motion stops outside the CRT.
function bellGame(m,signal){
 const screen=m.querySelector('.screen'),keys=$('.selector'),disk=$('.drive')
 const pad=keys,oldKeys=[...keys.children]
 pad.classList.add('pad')
 const text=(en,ko)=>t(en,ko)
 pad.innerHTML='<button aria-label="'+text('Left','왼쪽')+'">◀</button><button></button><button aria-label="'+text('Right','오른쪽')+'">▶</button>'
 for(const b of pad.children)b.setAttribute('aria-pressed','false')
 m.classList.add('playing')
 const area=document.createElement('div')
 area.className='arcade';area.tabIndex=0
 area.innerHTML='<canvas width="180" height="108" aria-hidden=true></canvas><div class=brief role=status></div>'
 m.append(area)
 const [left,mid,right]=pad.children,[canvas,brief]=area.children,ctx=canvas.getContext('2d')
 let caught,avoided,state,items,pos,score,elapsed,spawn,last,id,streak,hit,bag
 const sprites=[
 ['0000110','0001111','0011110','0111100','1111000','1100000','1000000'],
 ['1111111','1000001','1011101','1000001','1000001','1111111','1000000','1111111'],
 ['1111100','1000110','1011111','1000001','1011101','1000001','1011101','1000001','1111111'],
 ['111111111','010000010','011111110','010000010','011111110','010000010','011111110','010000010','011111110'],
 ['00011111000','00100000100','11111111111','10001010001','11111111111','01111111110','01111111110']
,
 ['0100100','0010010','0000000','1111110','1001011','1001011','1111110']
 ]
 function stamp(n,x,y){
  const s=sprites[n]
  s.forEach((line,j)=>[...line].forEach((b,i)=>{if(b==='1')ctx.fillRect(Math.round(x)-s[0].length+i*2,Math.round(y)+j*2,2,2)}))
 }
 function draw(){
  ctx.clearRect(0,0,180,108);ctx.fillStyle='#193922';ctx.font='bold 11px monospace'
  const sec=Math.ceil(Math.max(0,30-elapsed)*10)
  ctx.fillText(Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'),3,10)
  ctx.fillText('+'+score,145,10)
  if(hit>elapsed)ctx.fillText(bag,70,10)
  ctx.fillRect(0,13,180,1)
  for(let j=0;j<5;j++)ctx.fillRect(j*36+16,106,4,1)
  items.forEach(o=>stamp(o.type,o.x*36+18,o.y))
  stamp(4,pos*36+18,90)
 }
 function message(title,sub,action){
  brief.hidden=false;brief.replaceChildren()
  const h=document.createElement('strong');h.textContent=title;brief.append(h,document.createTextNode(sub))
  mid.textContent=action;left.disabled=right.disabled=true
 }
 function finish(){
  state='end'
  disk.querySelector('b').innerHTML='FINAL_final_2<br>진짜최종'
  const best=Math.max(score,Number(localStorage.bellBest||0))
  localStorage.bellBest=best;sessionStorage.bellTicket=score
  receipts()
  const remark=[text('The vice principal wants a word.','교감 선생님이 찾으세요.'),text('Who borrowed the HDMI adapter?','HDMI 젠더 누가 가져갔죠?'),text('You have a lesson. Technically.','일단 수업은 되겠어요.'),text('Copies made. Crisis averted.','복사 끝! 위기 탈출.'),text('Time for coffee!','커피 마실 시간도 있네요!'),text('Suspiciously prepared.','이렇게 완벽하다니, 수상한데요?')][Math.min(5,Math.floor(score/5))]
  message(text('Score ','점수 ')+score+text(' · Best ',' · 최고 ')+best,text('Collected ','수집 ')+caught+text(' · Dodged ',' · 회피 ')+avoided,text('Retry','다시'))
  const a=document.createElement('a');a.href='#contact';a.textContent=text('Score ticket ↓','점수표 ↓');a.onclick=()=>{sessionStorage.issueScore='1';if($('#contact'))issueScore()}
  brief.append(a);noise('bird')
 }
 function tick(now){
  if(state!=='run')return
  let dt=Math.min(.07,(now-last)/1000);last=now;elapsed+=dt
  if(elapsed>=30){finish();return}
  if(elapsed>=spawn&&elapsed<28.9){
   items.push({x:Math.floor(Math.random()*5),type:Math.random()<.045?5:Math.random()<.3?2:Math.floor(Math.random()*2),y:16})
   spawn+=1.18-elapsed*.017
  }
  for(let o of items){
   o.y+=dt*(33+elapsed*1.1)
   if(o.y>=76&&o.x===pos){
    if(o.type!==2)caught++
    o.y=120
    if(o.type===5){score+=5;bag="+5"}else if(o.type===2){score=Math.max(0,score-2);streak=0;bag='-2'}
    else{streak++;score+=streak%4?1:3;bag=streak%4?'+1':'+3!'}
    hit=elapsed+.45;noise(o.type===2?'paper':'click')
   }
  }
  avoided+=items.filter(o=>o.y>=92&&o.y<120&&o.type===2).length
  items=items.filter(o=>o.y<92)
  draw();id=requestAnimationFrame(tick)
 }
 function pause(){
  if(state!=='run')return
  state='pause';cancelAnimationFrame(id)
  message(text('Recess','쉬는 시간'),text('Score ','점수 ')+score,text('Resume','계속'))
 }
 function play(){
  if(state==='run'){pause();return}
  if(state!=='pause'){caught=avoided=elapsed=spawn=score=streak=hit=0;pos=2;items=[]}
  state='run';brief.hidden=true;left.disabled=right.disabled=false
  mid.textContent=text('Pause','일시 정지');last=performance.now();area.focus({preventScroll:true});draw();id=requestAnimationFrame(tick)
 }
 function move(d){if(state==='run'){pos=Math.max(0,Math.min(4,pos+d));draw()}}
 left.onclick=()=>move(-1);right.onclick=()=>move(1);mid.onclick=play
 function drag(e){if(state==='run'){let r=canvas.getBoundingClientRect();pos=Math.max(0,Math.min(4,Math.floor((e.clientX-r.left)*5/r.width)));draw()}}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag(e)}
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))drag(e)}
 const life=new AbortController(),opts={signal:life.signal}
 const watchGame=new IntersectionObserver(es=>{if(!es[0].isIntersecting)pause()})
 watchGame.observe(area)
 function eject(){
  state='exit';cancelAnimationFrame(id);watchGame.disconnect();life.abort()
  pad.replaceChildren(...oldKeys);pad.classList.remove('pad');area.remove();m.classList.remove('playing');m.eject=null
  disk.setAttribute('aria-expanded','false');disk.querySelector('span').textContent=text('Play','게임')
 }
 m.eject=eject;signal.addEventListener('abort',eject,{once:true,signal:life.signal})
 window.addEventListener('blur',pause,opts)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()},opts)
 $('.skills').addEventListener('keydown',e=>{
  if(e.key==='Escape'){eject();disk.focus();return}
  if(['ArrowLeft','ArrowRight','a','d'].includes(e.key)){e.preventDefault();move(['ArrowLeft','a'].includes(e.key)?-1:1)}
  if(e.target===area&&[' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)play()}
 },opts)
 disk.setAttribute('aria-expanded','true');disk.querySelector('span').textContent=text('Eject','꺼내기')
 message(text('Before the Bell','종 치기 전에'),text('Catch books & pencils. Dodge forms! 30s · Drag or use ← →','책과 연필을 받고 서류는 피하세요! 30초 · 드래그 또는 ← →'),text('Start','시작'))
 area.focus({preventScroll:true})
}
