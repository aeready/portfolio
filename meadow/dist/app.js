const $=q=>document.querySelector(q),mobile=matchMedia('(max-width:700px)'),dialog=$('dialog'),base='/'
let k=+(localStorage.lang==='ko'),t=(a,b)=>k?b:a
const titles=()=>['ClassKind',t('Music in English Classes','음악을 활용한 영어 수업'),t('Beyond Teacher Induction','신규 교사 연수를 넘어'),t('Reading for Meaning','의미 중심 읽기'),t('Korean Office Survival Guide','첫 출근했습니다!')]
const files=[['ClassKind 앱','영문 소개서','국문 소개서'],['전체 연수 자료','연수 안내서'],['연구 발표 자료','저용량 발표 자료'],['연수 발표 자료','예시 읽기 교재'],['전체 교재','단어 카드','Anki 단어장']]
const slugs=['classkind','music-in-english-classes','beyond-teacher-induction','reading-for-meaning','korean-office-survival-guide']
const currentProject=()=>deskHash().startsWith('#project/')?slugs.indexOf(deskHash().slice(9)):-1
let lastFile=-1
function folder(j,i){
 const art=[0,1,3,4,2][i],pics=data[j].pics
 const shots=[pics.at(-1),pics[1],j+'.webp']
 return `<section class=file id="file-${j}" style="--cover:url(folder${art}.webp)"><button class=label aria-expanded=false onclick="toggle(this)"><span class=face><small class=tabno>${t('FILE','파일')} 0${i+1}</small><span class=title>${!k&&mobile.matches?titles()[j].replace('Teacher Induction','Teacher<br>Induction').replace('Office Survival','Office<br>Survival'):titles()[j]}<span class="kind">${catalog(j)}</span></span><b aria-hidden=true>+</b></span></button><div inert class=drawer><div><a class=documents href="#project/${slugs[j]}" onclick="return pull(event,this,${j})"><span class=fan>${shots.map(src=>`<img loading=lazy decoding=async src="${src}" alt="">`).join('')}</span><span class=caption>${data[j].desc[k]}<strong>${t('Open project','프로젝트 열기')} →</strong></span></a></div></div></section>`
}
function pull(e,a,j){
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return true
 sessionStorage.restoreDesk=JSON.stringify([...document.querySelectorAll('.file:has(.label[aria-expanded=true])')].map(el=>el.id))
 sessionStorage.workHash=deskHash()
 sessionStorage.returnTo=JSON.stringify([j,scrollY,innerWidth])
 lastFile=j
 return true
}
const sizes={"assets/downloads/classkind-2-1-0.zip": "553 KB", "assets/downloads/classkind-overview-en.pdf": "1.3 MB", "assets/downloads/classkind-overview-ko.pdf": "1.8 MB", "assets/epik-workshop-full.pdf": "21.5 MB", "assets/epik-course-guide.pdf": "1.5 MB", "assets/downloads/teacher-development-final.pdf": "4.7 MB", "assets/downloads/teacher-development-small.pdf": "2.0 MB", "assets/reading-for-meaning.pdf": "6.1 MB", "assets/being-a-bee-sample.pdf": "1.3 MB", "assets/downloads/korean-office-survival-guide.pdf": "21.5 MB", "assets/downloads/korean-office-vocab-deck.pdf": "10.2 MB", "assets/downloads/korean-office-anki.apkg": "71 KB"}
function detail(i){
 const d=data[i]
 return `<article class=dossier data-project="${i}" style="--file:${['#e69897','#edc454','#e99f6f','#a8bf7e','#94b5d9'][i]}"><header class=folio><div><a href="#file-${i}" class=back>← ${t('Back to folders','폴더로 돌아가기')}</a><h1 tabindex="-1">${titles()[i]}</h1></div><button class=carousel type=button></button><p>${d.desc[k]}</p></header><section class=viewer></section><section class=downloads><h2>${t('Project files','자료 다운로드')}</h2><div class=links>${d.docs.map(([path,title,type],j)=>`<a target=_blank rel=noopener href="${base+path}">${t(title,files[i][j])}<small>${type.startsWith('PDF')?t('View ','보기 '):t('Download ','받기 ')}${type.split(' ·')[0]}${gCount(i,j)}${sizes[path]?' · '+sizes[path]:''} ${type.startsWith('PDF')?'↗':'↓'}</small></a>`).join('')}</div></section><a class=nextFile href="#project/${slugs[[3,0,4,2,1][i]]}"><small>${t('Next folder','다음 폴더')}</small>${titles()[[3,0,4,2,1][i]]} →</a></article><div class="meadow endroll"  aria-hidden=true></div>`
}
function printAddress(b){
 let slip=$('#slip')
 const count=Number(b.dataset.prints||0)
 b.dataset.prints=count+1
 const lines=[
   t('one for your records', '보관용 한 장'),
   t('and one for accounting', '경리팀에도 한 장'),
   t('Special delivery!', '토끼가 왔어요!'),
   t('Who ordered carrots?', '당근 주문하신 분?'),
   t('Please consider the trees.', '나무를 생각해 주세요.'),
   t('I asked the trees.', '나무에게 물어봤어요.'),
   t("They said it's fine.", '괜찮대요.'),
   t('toner levels concerning', '토너가 부족합니다'),
   t('wait, I’m a thermal printer', '잠깐, 나 감열식인데?')
 ]
 const i=(count-1)%lines.length
 if(count===10){receipts();twitch(b,[{rotate:'-1deg'},{rotate:'1deg'},{rotate:'-.6deg'},{}],500)}
 const bunny=i===2||i===3
 slip.querySelector('small').textContent=count?lines[i]:t('nice to meet you!', '만나서 반가워요!')
 if(count===10)slip.querySelector('small').textContent=t('PAPER JAM… just kidding.','용지 걸림… 농담이에요!')
 const art=slip.querySelector('.barcode')
 art.classList.toggle('bunny',bunny)
 art.textContent=bunny?'(\\_/)\n(' + ['•ᴗ•','•ᵕ•','^.^'][i-2] + ')\n'+['/ >✉','/ >🥕','/ >♡'][i-2]:''
 art.setAttribute('aria-label',bunny?t('A little printed rabbit','문자로 그린 토끼'):'')
 slip.querySelector('.award')?.remove()
 art.hidden=i===8
 if(i===8)slip.insertAdjacentHTML('beforeend','<button class="award" onclick="printAward()">'+t('Print certificate ↗','상장 인쇄 ↗')+'</button>')
 slip.querySelector('button').textContent=t('Copy email','주소 복사')
 slip.inert=false
 b.removeAttribute("aria-expanded")
 slip.classList.remove('printing')
 void slip.offsetWidth
 slip.classList.add('printing')
 b.querySelector('span').textContent=t('Reprint','다시 출력')
}
async function copyAddress(b){
 const address=$('#address')
 try{
   await navigator.clipboard.writeText(address.textContent)
   ring();twitch($('#slip'),[{translate:'0 -7px'},{translate:'0 2px'},{translate:'0 0'}],280);$('#slip small').textContent=t('Email copied ✓','주소 복사 완료!');b.textContent=t('Copied ✓','복사 완료 ✓')
 }catch{
   const r=document.createRange()
   r.selectNodeContents(address)
   getSelection().removeAllRanges()
   getSelection().addRange(r)
   b.textContent=t('Selected · copy manually','선택됨 · 직접 복사해 주세요')
 }
}
function toggle(el){
 const row=el.parentElement
 const top=row.getBoundingClientRect().top
 let open=el.nextElementSibling.inert;el.nextElementSibling.inert=!open;el.setAttribute('aria-expanded',open)
 if(open&&top>=60&&top<innerHeight*.7&&!document.body.classList.contains('turning')){
  const origin=scrollY
  requestAnimationFrame(()=>{
   if(!row.isConnected||Math.abs(origin-scrollY)>4)return
   const diff=row.getBoundingClientRect().top-top
   if(Math.abs(diff)>4)scrollBy({top:diff,behavior:'instant'})
  })
 }
 const j=Number(el.parentElement.id.split('-')[1])
 const angle=[-.7,.8,-.55,-.85,.6][j]
 twitch(el,[{rotate:'0deg'},{rotate:angle+'deg',translate:'0 3px'},{rotate:(angle*-.38)+'deg'},{}],open?380:260)
}
function render(){
 if(dialog.open)dialog.close()
let hash=deskHash(),about=t('About','소개'),contact=t('Contact','연락처'),work=t('Work','프로젝트'),phone=mobile.matches
document.documentElement.lang=k?'ko':'en'
$('nav').setAttribute('aria-label',t('Main navigation','주 메뉴'))
$('#skipWork').textContent=t('Skip to content','본문 바로가기')
$('nav').innerHTML=`<a class=logo href="#home" aria-label="Anna Ready">Anna <i>Ready</i><b>.</b></a><a href="#work">${work}</a><a href="#about">${about}</a><a href="#contact">${contact}</a><button onclick="switchLanguage()">${t('한국어','English')}</button>`
let home=`<div class=hero><div class=cloudbank aria-hidden=true></div><h1>${t(phone?'I train|<i>English teachers</i>|and design the|<em>materials they use.</em>':'I train <i>English teachers</i>|and design the|<em>materials</em> they use.','영어 교사 연수를 진행하고|선생님들이 수업에 쓸|<em>자료를 만듭니다.</em>').split('|').map(line=>`<span>${line}</span>`).join(' ')}</h1><a class=cta href="#work">${t('Browse my work','포트폴리오 보기')} ↓</a></div><div id=work>${[1,0,3,2,4].map(folder).join('')}</div><div class=meadow aria-hidden=true></div>`
let bio=`<section class=page id=about><article class=paper><h1>${t('About me','소개')}</h1><div class=postcard><div><strong>${t('Suwon, South Korea','대한민국 수원')}</strong><span>${t('US citizen','미국 국적')} &nbsp;·&nbsp; ${t('F-6 visa','F-6 비자')}</span></div></div><p>${t('<strong>I train teachers and research the English language teaching market at Compass Publishing.</strong> I taught English in Gangwon for seven years before moving into teacher training in Gyeonggi.','<strong>웅진컴퍼스에서 영어 교사 연수와 ELT 시장 조사를 담당하고 있습니다.</strong> 강원도에서 7년간 영어를 가르친 뒤 경기도에서 교사 연수를 진행했습니다.')}</p><p>${t('Most of my projects begin with a question from the classroom. How much of a song do students need to hear to catch a grammar pattern? Can you rearrange thirty students before the bell rings? Sometimes the answer becomes a teacher workshop. Sometimes I end up building an app.','수업 중에 생긴 질문이 프로젝트의 출발점이 되곤 합니다. 문법 패턴을 알아차리려면 노래를 얼마나 들어야 할까요? 수업 시작 1분 전, 학생 30명의 자리를 어떻게 바꿀 수 있을까요? 답을 찾다 보면 교사 연수가 되기도 하고, 어쩌다 보니 앱까지 만들게 되기도 합니다.')}</p><div class=links><a href="${base}assets/anna-ready-cv.pdf?v=20261216" target=_blank>${t('Résumé','이력서')}</a><a href="#contact">${contact}</a></div></article></section>`
let mail=`<section id=contact><div class=station><h1>${t('Get in <i>touch</i>','연락처')}</h1><p>${t('Write to me in English or Korean.','한국어와 영어로 문의하실 수 있습니다.')}</p>
<div class=machine><button class=printer onclick="printAddress(this)" aria-controls=slip><img loading=lazy width=1200 height=600 style="height:auto" src="printer.webp" alt=""><span>${t('Print email','이메일 인쇄')}</span></button>
<div class=feed><div id=slip inert><small role=status></small><a id=address href="mailto:annaready@live.com">annaready@live.com</a><div class="receiptActions"><button onclick="copyAddress(this)" aria-live=polite>${t('Copy email','주소 복사')}</button><a href="anna-ready.vcf" download>${t("Save contact","연락처 저장")}</a></div><div class=barcode role=img></div></div></div></div>
<div class=contactLinks><a class=linkedin href="https://www.linkedin.com/in/annaready/" target=_blank rel=noopener>LinkedIn</a><a class=cv href="${base}assets/anna-ready-cv.pdf?v=20261216" target=_blank rel=noopener>${t("Résumé","이력서")}</a></div></div></section>`
const active=currentProject()
document.title=active>=0?titles()[active]+' — Anna Ready':['#about','#contact','#work'].includes(hash)?({ '#about':about,'#contact':contact,'#work':work })[hash]+' — Anna Ready':t('Anna Ready — Education Portfolio','Anna Ready — 교육 포트폴리오')
$('meta[name=description]').content=active>=0?data[active].desc[k]:t('Teacher training, English learning materials and classroom software by Anna Ready in South Korea.','안나 레디의 영어 교사 연수, 교재 개발 및 수업 도구 포트폴리오입니다.')
$('main').innerHTML=active>=0?detail(active):phone?home+bio+profile()+mail:hash==='#about'?bio+profile():hash==='#contact'?mail:home
$('footer').innerHTML=`<span>© Anna Ready</span><button class=toTop onclick="scrollTo({top:0,behavior:still.matches?'instant':'smooth'});document.querySelector('nav a').focus({preventScroll:true})">${t('Back to top','맨 위로')} ↑</button>`
if(active>=0)reader(active);if($('.work-map'))initProfile();if(phone){let obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')}));document.querySelectorAll('.file,.paper').forEach(el=>obs.observe(el))}
room();choreograph();liveDesk(active);office(active);edition(active);prepareLinks(document)
}

function jump(){
 if($('.lost')){scrollTo(0,0);return}
 if(currentProject()>=0){scrollTo({top:0,behavior:'instant'});$('.dossier h1').focus({preventScroll:true});return}
 let target=document.getElementById(deskHash().slice(1))
 if(target?.classList.contains('file')||(lastFile>=0&&(!deskHash()||deskHash()==='#work'))){
   const file=target?.classList.contains('file')?target:document.getElementById('file-'+lastFile)
   lastFile=-1
   if(file){let b=file.querySelector('button');if(b.getAttribute('aria-expanded')==='false')toggle(b);b.focus({preventScroll:true});const [j,y,w]=JSON.parse(sessionStorage.returnTo||'[]')
   if(file.id==='file-'+j&&innerWidth===w){document.body.classList.add('turning');void file.offsetHeight;scrollTo({top:y,behavior:'instant'});if(!turning)requestAnimationFrame(()=>document.body.classList.remove('turning'))}
   else file.scrollIntoView({behavior:'instant'});return}
 }
 if(target)target.scrollIntoView();else scrollTo(0,0)
}
function navigateDesk(){
 const page=deskHash()
 if(currentProject()<0)document.title=({'#work':t('Work','프로젝트'),'#contact':t('Contact','연락처'),'#about':t('About','소개')})[page]?.concat(' — Anna Ready')||t('Anna Ready — Education Portfolio','Anna Ready — 교육 포트폴리오')
 if(deskHash().startsWith('#project/')||$('.lost')||$('.dossier')||(!mobile.matches&&(!$('.hero')||['#about','#contact'].includes(deskHash()))))render()
 jump()
}
if(location.pathname.includes('/work/'))k=+location.pathname.startsWith('/ko/')
mobile.onchange=()=>{render();jump()};render();jump()
