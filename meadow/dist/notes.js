function projectNote(i){
 const [heading,copy,link,group,page]=[
 [t('What can the class see?','교실 화면에는 어디까지 보여야 할까?'),
 t('I built ClassKind to plan seating offline. Present Mode lets students find their seats while the teacher’s editing controls stay off the projector.','자리 배치표를 만드는 교사와 자리를 확인하는 학생에게 필요한 정보는 다릅니다. 그래서 교사용 편집 화면과 학생에게 보여 줄 화면을 분리했습니다.'),
 t('View Present Mode instructions','발표 모드 안내 보기'),k?2:1,3],
 [t('How much of a song do you need?','노래를 얼마나 들려줘야 할까?'),
 t('I designed a workshop around short listening tasks. In one, teachers use a 10–30-second clip to help students hear how a singer expresses a wish.','소망을 표현하는 수업이라면 먼저 학생들이 들어야 할 표현을 정합니다. 그다음 앞뒤에 어떤 말이 오는지 반복해서 들을 수 있도록 노래에서 10~30초 분량을 고릅니다.'),
 t('See the micro-listening slide','짧게 듣기 활동 보기'),0,4],
 [t('What happens after orientation?','오리엔테이션이 끝나면 누가 도와줄까?'),
 t('I helped design a 15-hour course for first-year EPIK teachers in Gyeonggi. I use that course to examine where mentoring and classroom practice can pick up after orientation.','경기도의 신규 EPIK 교사를 위한 15시간 연수 과정 설계에 참여했습니다. 이 사례를 바탕으로 오리엔테이션 이후에 멘토링과 수업 실습을 어떻게 이어 갈 수 있을지 살펴봤습니다.'),
 t('See the Gyeonggi training example','경기도 연수 사례 보기'),0,10],
 [t('Why does a bee visit so many flowers?','꿀벌은 왜 여러 꽃을 찾아갈까?'),
 t('In my reading workshop, teachers use a photo of a bee to invite predictions. Students then find a detail in the text that supports or changes their answer.','꽃가루를 모으는 꿀벌 그림 옆에 질문을 넣었습니다. 먼저 그림을 보고 이유를 예상한 뒤, 글을 읽고 처음 생각을 뒷받침하거나 바꾸게 한 단서를 찾도록 했습니다.'),
 t('View the sample lesson','꿀벌 수업 자료 보기'),1,3],
 [t('How do you ask for time off in Korean?','휴가를 신청하려면 어디부터 찾아볼까?'),
 t('I organized my 381-page self-study guide around workplace tasks. Readers can look up “request leave” before they know how to say it in Korean.','휴가를 신청하고 싶은데 한국어로 뭐라고 해야 할지 모를 때가 있습니다. 필요한 표현을 바로 찾을 수 있도록 업무 상황별로 해당 단원을 안내하는 색인을 만들었습니다.'),
 t('View the book’s task index','상황별 색인 보기'),1,9]
 ][i]
 const note=document.createElement('section')
 note.className='rationale'
 note.innerHTML='<h2>'+heading+'</h2><p>'+copy+'</p><button>'+link+' ↓</button>'
 const folio=$('.folio')
 folio.querySelector('p').remove()
 folio.after(note)
 const obj=$('.carousel')
 const host=$('.lab summary')||$('.repair')
 if(i<2){
  const strip=document.createElement('section')
  strip.className='plateLinks'
  const links=i===0?[[0,0,'Teacher view','교사 화면'],[0,3,'Present Mode','발표 모드']]:[[1,3,'Plan the clip','듣기 설계'],[1,4,'Listening example','듣기 예시'],[1,6,'Classroom tasks','수업 활동']]
  strip.innerHTML='<span class="carousel" aria-hidden="true"></span><div><strong>'+(i===0?t('App screenshots','실제 앱 화면'):t('Inside the workshop','연수 자료 살펴보기'))+'</strong><div></div></div>'
  for(const [g,n,en,ko] of links){
   const b=document.createElement('button');b.textContent=t(en,ko);b.onclick=()=>showPlate(g,n)
   strip.querySelector('div div').append(b)
  }
  obj.remove();note.after(strip)
 }else if(i===2){obj.tabIndex=-1;obj.setAttribute('aria-hidden','true');host.prepend(obj)}
 else {
  const art=document.createElement('span')
  art.className='carousel';art.setAttribute('aria-hidden','true');obj.replaceWith(art);host.prepend(art)
 }

 note.querySelector('button').onclick=()=>{
  const viewer=$('.viewer')
  viewer.openPage(group,page)
  $('.stage button')?.focus({preventScroll:true})
  viewer.scrollIntoView({block:'start',behavior:still.matches?'instant':'smooth'})
 }
}
