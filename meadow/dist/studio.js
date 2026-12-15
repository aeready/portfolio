let followJobs, sceneEvents
function twitch(node,frames,duration=380,easing='steps(6)'){
 if(node&&!still.matches)node.animate(frames,{duration,easing})
}
function room(){
 sceneEvents?.abort()
 sceneEvents=new AbortController()
 followJobs?.disconnect()
 $('.hero')?.insertAdjacentHTML('afterbegin','<div class="garden" aria-hidden="true"><i></i><i></i></div>')
 const fig=$('.work-map')
 if(fig){
  finishMap(fig)
  const positions={
   seoul:[91,62,'M194 104 L149 56 H135'],
   seongnam:[103,253,'M221 139 L217 247 H166'],
   suwon:[94,192,'M205 149 L151 186 H134'],
   gangneung:[441,52,'M354 99 L386 46 H399'],
   pyeongchang:[432,206,'M315 138 L363 200 H386']
  }
  const svg=fig.querySelector('svg')
  const anchor=svg.querySelector('.map-route')
  for(const label of svg.querySelectorAll('.map-label')){
   const [x,y,d]=positions[label.dataset.key]
   label.setAttribute('x',x)
   label.setAttribute('y',y)
   label.setAttribute('text-anchor','middle')
   const line=document.createElementNS(svg.namespaceURI,'path')
   line.setAttribute('d',d)
   line.setAttribute('class','guide')
   anchor.before(line)
   const box=document.createElementNS(svg.namespaceURI,'rect')
   const width=label.getComputedTextLength()+20
   box.setAttribute('x',x-width/2)
   box.setAttribute('y',y-21)
   box.setAttribute('width',width)
   box.setAttribute('height',29)
   box.setAttribute('class','map-tag')
   svg.append(box,label)
  }
 }
 if(fig){
  const jobs=[...document.querySelectorAll('.jobs .job')]
  fig.setAttribute('role','group')
  const placeNames=fig.querySelectorAll('text[data-job]')
  fig.querySelectorAll('.map-pin').forEach((pin,index)=>{
    pin.setAttribute('tabindex','0')
    pin.setAttribute('role','button')
    const group=pin.dataset.job||pin.closest('[data-job]')?.dataset.job
    const label=[...placeNames].find(el=>el.dataset.job===group&&el.textContent===placeNames[index]?.textContent)||placeNames[index]
    if(label)pin.setAttribute('aria-label',label.textContent)
    pin.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pin.onclick()}}
  })
  const route=fig.querySelector('.map-route')
  const stitch=route.cloneNode()
  stitch.setAttribute("d","M314.7 134Q354.7 126 354 95.8Q287.5 29 221 135Q207 108 194 106")
  stitch.setAttribute('class','threaded')
  stitch.setAttribute('pathLength','100')
  route.after(stitch)
  function highlight(el){
   routeStop(el.dataset.place)
   jobs.forEach(job=>job.setAttribute('aria-pressed',job===el))
   fig.querySelectorAll('[data-job]').forEach(node=>node.classList.toggle('lit',node.dataset.job===el.dataset.place))
   stitch.style.strokeDashoffset=({teacher:78,gige:15,compass:0})[el.dataset.place]
  }
  jobs.forEach(job=>{
    job.onfocus=job.onclick=()=>highlight(job)
    job.onmouseenter=()=>{if(matchMedia('(hover:hover)').matches)highlight(job)}
  })
  highlight(jobs[0])
  followJobs=new IntersectionObserver(entries=>{
   const el=entries.find(e=>e.isIntersecting)?.target
   if(el&&!jobs.some(b=>b.matches(':focus-visible'))&&(!matchMedia('(hover:hover)').matches||!$('.jobs').matches(':hover')))highlight(el)
  },{rootMargin:'-42% 0px -42% 0px'})
  jobs.forEach(job=>followJobs.observe(job))
  const monitor=$('.monitor')
  monitor.insertAdjacentHTML('afterend','<svg class="lead" viewBox="0 0 420 160" preserveAspectRatio="none" aria-hidden="true"><defs><path id="wire" d="M0 27 C80 20 58 140 138 132 C212 126 231 47 181 37 C128 24 120 154 260 123 S289 39 420 27"/></defs><use href="#wire" stroke="#691827" stroke-width="10"/><use href="#wire" stroke="#bf2838" stroke-width="7" y="-1"/><use href="#wire" stroke="#f58d76" stroke-width="1.3" y="-3"/></svg>')
  const lead=monitor.nextElementSibling, keys=$('.skills .console')
  function connect(){
   const r=lead.getBoundingClientRect(), m=monitor.getBoundingClientRect(), k=keys.getBoundingClientRect()
   if(!r.width||!r.height)return
   const below=k.top>m.top+m.height*.78

   const x=m.left-r.left+m.width*(below ? .19 : .79), y=m.top-r.top+m.height*(below ? .954 : .76)
   const u=k.left-r.left+k.width*(below ? .80 : .08), v=k.top-r.top+k.height*(below ? .16 : .54)
   lead.setAttribute('viewBox','0 0 '+r.width+' '+r.height)
   lead.querySelector('#wire').setAttribute('d',below?
    'M'+x+' '+y+' C'+x+' '+(v+12)+' '+u+' '+(y-10)+' '+u+' '+v:
    'M'+x+' '+y+' C'+(x+70)+' '+(y+80)+' '+(u-90)+' '+(v-25)+' '+u+' '+v)
  }
  const cableObserver=new ResizeObserver(connect)
  ;[monitor,keys,lead].forEach(el=>cableObserver.observe(el))
  sceneEvents.signal.addEventListener('abort',()=>cableObserver.disconnect())
  connect()
 }
 $('#contact')?.insertAdjacentHTML('afterbegin','<div class="garden" aria-hidden="true"><i class="receiver"></i><i></i></div>')
}
function ring(){twitch($('.receiver'),[{}, {translate:'0 -4px',rotate:'-1deg'},{translate:'0 1px',rotate:'1deg'},{translate:'0 -3px',rotate:'-.7deg'},{}],485,'steps(3)')}
function changeFrame(i,group){
 const motion=[
  [{scale:1},{scale:.94,filter:'brightness(1.25)'},{scale:1}],
  [{rotate:'0deg'},{rotate:'-5deg'},{rotate:'3deg'},{rotate:'0deg'}],
  [{filter:'brightness(1)'},{filter:'brightness(1.5)'},{filter:'brightness(1)'}],
  [{translate:'0 0'},{translate:'0 -3px'},{translate:'0 0'}],
  [{rotate:'0deg'},{rotate:'4deg'},{rotate:'0deg'}]
 ]
 twitch($('.carousel'),motion[i])
 const frame=$(".viewer")
 frame.classList.remove('casting')
 void frame.offsetWidth
 if(!group)frame.classList.add('casting')
}
function finishMap(fig){
 const svg=fig.querySelector('svg')
 svg.removeAttribute('aria-hidden')
 svg.querySelector('defs').insertAdjacentHTML('beforeend',`
 <radialGradient id="lacquer" cx=".32" cy=".22" r=".82"><stop stop-color="#ff9987"/><stop offset=".35" stop-color="#d64437"/><stop offset=".85" stop-color="#942521"/><stop offset="1" stop-color="#541911"/></radialGradient>
 <radialGradient id="brass" cx=".32" cy=".22" r=".82"><stop stop-color="#f1e5c1"/><stop offset=".38" stop-color="#bfa37e"/><stop offset=".86" stop-color="#796247"/><stop offset="1" stop-color="#392f22"/></radialGradient>
 <linearGradient id="terrain" x2="0.4" y2="1"><stop stop-color="#f8db67" stop-opacity=".32"/><stop offset=".48" stop-color="#fcffa4" stop-opacity=".05"/><stop offset="1" stop-color="#12372f" stop-opacity=".38"/></linearGradient>`)
 const land=svg.querySelector('.map-land')
 const tint=land.cloneNode()
 tint.removeAttribute('class')
 tint.setAttribute('fill','url(#terrain)')
 land.after(tint)
 const lawn=document.createElementNS(svg.namespaceURI,'g')
 lawn.setAttribute('aria-hidden','true')
 lawn.setAttribute('pointer-events','none')
 const extent=land.getTotalLength()
 let seed=32
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 let blades=['','','']
 for(let l=0;l<extent;l+=.92){
  const p=land.getPointAtLength(l)
  if(p.y<208||p.y>437||Math.sin(p.x*.14+p.y*.098)<.45)continue
  let h=2+rand()*6
  blades[Math.floor(rand()*3)]+='M'+p.x.toFixed(1)+' '+p.y.toFixed(1)+'q0 -3 '+(rand()*7-3).toFixed(1)+' -'+h.toFixed(1)
 }
 lawn.innerHTML=blades.map((d,i)=>'<path fill="none" stroke="'+['#83953f','#bfd26e','#456720'][i]+'" stroke-width=".72" d="'+d+'"/>').join('')
 tint.after(lawn)
 fig.querySelectorAll('.map-pin-body').forEach(pin=>{
  pin.innerHTML='<image href="field-14.webp" x="-15" y="-30" width="32" height="32" transform="rotate(10)" />'
 })
}
