const pageRatios=[[[1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.791, 0.7466], [0.7073, 0.7073, 0.7073, 0.7073, 0.7073, 0.7073, 0.7073], [0.7073, 0.7073, 0.7073, 0.7073, 0.7073, 0.7073, 0.7073]], [[1.7805, 1.7688, 1.7706, 1.7894, 1.7758, 1.7805, 1.7592, 1.7795], [0.7725, 0.7725, 0.7725, 0.7725, 0.7725, 0.7725, 0.7725, 0.7725, 0.7725, 0.7725]], [[1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778]], [[1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778, 1.7778], [0.7072, 0.7072, 0.7072, 0.7072, 0.7072, 0.7072]], [[0.7064, 1.7778, 1.4995, 1.4995, 1.4995], [0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066, 0.7066]]]
pageRatios[0].push(pageRatios[0][0].splice(8))
function gCount(i,j){
 const count=[[0,7,7],[89,10],[16,16],[32,6],[381,194,0]][i][j]
 return count?' · '+count+t(' pp.','쪽'):''
}
function switchLanguage(){
 const notesOpen=$('.fieldnote')?.open,gridOpen=!!$('.thumbs.grid')
 const answers=['.prediction','.evidence div'].map(q=>[...document.querySelectorAll(q+' button')].findIndex(el=>el.getAttribute('aria-pressed')==='true'))
 const seats=$('.chairs')?.dataset.order
 const open=[...document.querySelectorAll('.file:has(.label[aria-expanded=true])')].map(f=>f.id)
 const skill=[...document.querySelectorAll('.selector button')].findIndex(b=>b.getAttribute('aria-pressed')==='true')
 const anchor=['.fieldnote','.lab','.readerCap','.viewer','.downloads','.skills','.academic','.jobs','#contact','#about','#work'].find(q=>{
  const r=$(q)?.getBoundingClientRect();return r&&r.top<innerHeight*.45&&r.bottom>95
 })
 const oldScroll=scrollY
 const y=anchor&&$(anchor).getBoundingClientRect().top
 const expanded=$('.lab')?.open,prints=Number($('.printer')?.dataset.prints||0)
 const off=$('.monitor')?.classList.contains('asleep')
 k=1-k;localStorage.lang=k?'ko':'en'
 if(currentProject()>=0)history.replaceState(null,'',projectPath(currentProject()))
 document.body.classList.add('turning')
 render()
 for(const id of open){const b=$('#'+id+' .label');if(b?.getAttribute('aria-expanded')==='false')toggle(b)}
 if(skill>=0)switchSkill(skill)
 if($('.console')&&!still.matches)$('.console').classList.add('languageFlip')
 if(off)powerDesk(false)
 if(expanded&&$('.lab'))$('.lab').open=true
 if(notesOpen&&$('.fieldnote'))$('.fieldnote').open=true
 if(gridOpen&&!$('.thumbs.grid'))$('.viewer .controls button')?.click()
 if(seats)$('.chairs')?.restoreOrder(JSON.parse(seats))
 ;['.prediction','.evidence div'].forEach((q,i)=>document.querySelectorAll(q+' button')[answers[i]]?.click())
 if(prints){const p=$('.printer');p.dataset.prints=prints-1;printAddress(p)}
 const restore=()=>scrollTo({top:anchor&&$(anchor)?scrollY+$(anchor).getBoundingClientRect().top-y:oldScroll,behavior:'instant'})
 restore()
 requestAnimationFrame(restore)
 $('nav button').focus({preventScroll:true})
 requestAnimationFrame(()=>document.body.classList.remove('turning'))
}
function zoomControls(box){
 const pane=box.querySelector('.pane'),pic=pane.querySelector('img')
 const pointers=new Map()
 let scale=1,pinch=0,tap=0
 function set(next,x,y){
  const r=pane.getBoundingClientRect()
  const dx=x==null?r.width/2:x-r.left,dy=y==null?r.height/2:y-r.top
  const old=scale
  scale=Math.min(5,Math.max(1,next))
  pic.style.width=100*scale+'%'
  pane.scrollLeft=(pane.scrollLeft+dx)*scale/old-dx
  pane.scrollTop=(pane.scrollTop+dy)*scale/old-dy
  pane.style.cursor=scale>1?'grab':'zoom-in'
  box.querySelector('[data-action=minus]').disabled=scale===1
  box.querySelector('[data-action=plus]').disabled=scale===5
 }
 box.onclick=e=>{
  const a=e.target.dataset.action
  if(a==='close'||e.target===box)box.close()
  if(a==='plus'||a==='minus')set(scale+(a==='plus'?.5:-.5))
 }
 pane.tabIndex=0;pic.draggable=false
 function distance(){const [a,b]=pointers.values();return Math.hypot(b.x-a.x,b.y-a.y)}
 pane.onpointerdown=e=>{
  if(e.button!==0)return
  pane.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,still:true})
  if(pointers.size===2){pinch=distance();for(const p of pointers.values())p.still=false}
 }
 pane.onpointermove=e=>{
  const p=pointers.get(e.pointerId)
  if(!p)return
  const dx=p.x-e.clientX,dy=p.y-e.clientY
  if(Math.abs(dx)+Math.abs(dy)>2)p.still=false
  p.x=e.clientX;p.y=e.clientY
  if(pointers.size===2){
   const [a,b]=pointers.values(),now=distance()
   if(pinch>0)set(scale*now/pinch,(a.x+b.x)/2,(a.y+b.y)/2)
   pinch=now
  }else{pane.scrollLeft+=dx;pane.scrollTop+=dy}
 }
 pane.onpointerup=e=>{
  const p=pointers.get(e.pointerId)
  pointers.delete(e.pointerId)
  if(!p?.still)return
  if(tap&&e.timeStamp-tap<340){set(scale===1?2:1,p.x,p.y);tap=0}
  else tap=e.timeStamp
 }
 pane.onpointercancel=e=>pointers.delete(e.pointerId)
 set(1)
}
// Bend a sheet in narrow strips around the stationary binding.
function curlPage(stage,front,back,forward){
 if(!front?.naturalWidth)return
 const sheet=document.createElement('canvas')
 sheet.className='paperTurn';sheet.setAttribute('aria-hidden','true')
 sheet.width=1400;sheet.height=1040
 const ctx=sheet.getContext('2d'),dir=forward?1:-1
 stage.append(sheet)
 const begin=performance.now()
 function draw(now){
  const t=Math.min(1,(now-begin)/640)
  if(!sheet.isConnected||t>=1||still.matches){sheet.remove();return}
  ctx.clearRect(0,0,1400,1040)
  const progress=(1-Math.cos(t*Math.PI))/2,curve=Math.sin(progress*Math.PI)
  let x=700
  for(let j=0;j<100;j++){
   const u=j/100,a=progress*Math.PI+curve*(u-.5)*.94
   const next=x+dir*7*Math.cos(a),sx=Math.min(x,next),width=Math.abs(next-x)+.85
   const lift=curve*u*24,flip=a>Math.PI/2,img=flip?back:front
   const start=(forward!==flip?j:99-j)/100
   ctx.fillStyle='#fff';ctx.fillRect(sx,25-lift,width,990+2*lift)
   if(img?.naturalWidth)ctx.drawImage(img,start*img.naturalWidth,0,img.naturalWidth*.01,img.naturalHeight,sx,25-lift,width,990+2*lift)
   ctx.fillStyle='rgba(33,39,34,'+(curve*(.06+.21*Math.sin(a)))+')'
   ctx.fillRect(sx,25-lift,width,990+2*lift)
   if(Math.abs(u-progress)<.09){ctx.fillStyle='rgba(255,255,255,'+(.18*curve*(1-Math.abs(u-progress)/.09))+')';ctx.fillRect(sx,25-lift,width,990+2*lift)}
   x=next
  }
  requestAnimationFrame(draw)
 }
 requestAnimationFrame(draw)
}
