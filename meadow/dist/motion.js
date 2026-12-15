const still=matchMedia('(prefers-reduced-motion: reduce)')
let entrance=true,watch,interrupted,cleanup
function clearScene(){
  clearTimeout(cleanup)
  interrupted?.abort()
  document.querySelector('.intro')?.remove()
  document.body.classList.remove('opening')
}
function playIntro(){
  clearScene()
  if(still.matches)return
  const stage=document.createElement('div')
  stage.className='intro'
  stage.setAttribute('aria-hidden','true')
  stage.innerHTML=`<div class="bundle">

  <div class="topfile"><img src="prop-0.webp" alt="">
  <div class="stamp">Anna <i>Ready</i></div>
  <div class="tag">${t('Education portfolio','교육 포트폴리오')}<div class="barcode"></div></div></div>
  </div>`
  document.body.append(stage)
  document.body.classList.add('opening')
  interrupted=new AbortController()
  for(const event of ['wheel','touchstart','keydown','pointerdown','hashchange'])
    window.addEventListener(event,clearScene,{once:true,passive:true,signal:interrupted.signal})
  cleanup=setTimeout(clearScene,2450)
}
function choreograph(){
  watch?.disconnect()
  clearScene()
  if(still.matches)return
  let start=entrance&&!deskHash()&&scrollY<20
  entrance=false
  if(start)playIntro()
  const footer=document.querySelector('footer')
  if(document.querySelector('.hero')){
    let replay=document.createElement('button')
    replay.className='replay'
    replay.textContent=t('↻ Replay intro','↻ 인트로 다시 보기')
    replay.onclick=()=>{window.scrollTo({top:0,behavior:'instant'});playIntro()}
    footer.children[0].after(replay)
  }
  watch=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(!isIntersecting)continue
      target.classList.add('arrive')
      watch.unobserve(target)
    }
  },{threshold:.09})
  document.querySelectorAll('.file,.job,.monitor,.board,.selector,.paper,.meadow').forEach((el,i)=>{
    el.style.setProperty('--way',i%2?1:-1)
    watch.observe(el)
  })
}
still.addEventListener('change',clearScene)
