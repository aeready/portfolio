const shelfOrder=[1,0,3,2,4]
function catalog(i){
 return [
  t('Seating planner · EN / KO','자리 배치 앱 · 한영 지원'),
  t('Teacher workshop · 89 pages','교사 연수 · 89쪽'),
  t('Graduate research · 16 slides','대학원 연구 · 16장'),
  t('Reading workshop · Sample lessons','독해 연수 · 예시 수업'),
  t('Self-study book · 381 pages','한국어 독학 교재 · 381쪽')
 ][i]
}
function libraryDesk(){
 return `<section class="academic" aria-labelledby="degreeTitle"><h2 id="degreeTitle">${t('Education','학력')}</h2>
 <div class="studyCard"><div class="catalogue" aria-hidden="true"><i></i> AR / 02 <b></b></div><img class="sprig" src="/field-12.webp" loading="lazy" alt="">
 <article><span>${t('Graduated · 2018','2018년 졸업')}</span><h3>${t('BA in History','역사학 학사')}</h3><p>${t('University of California, Santa Cruz','캘리포니아 대학교 산타크루즈')}</p><em>${t('Honors in the Major','전공 우등 졸업')}</em></article>
 <article><span>${t('In progress · Expected 2028','재학 중 · 2028년 졸업 예정')}</span><h3>${t('MSc in Education','교육학 석사과정')}</h3><p>${t('University of Southampton','사우샘프턴 대학교')}</p><a href="#project/beyond-teacher-induction">${t('Read my research','연구 발표 보기')} →</a></article>
 </div></section>`
}
function imprint(i){
 const info=[
 t('Unzip ClassKind 2.1.0 on a computer and open ClassKind.html in your browser. Tested in Chrome. Back up your class before use.','컴퓨터에서 ClassKind 2.1.0의 압축을 풀고 ClassKind.html을 브라우저로 여세요. Chrome에서 테스트했습니다. 사용 전에 학급 데이터를 백업하세요.'),
 t('The preview highlights eight slides. The course guide accompanies the full workshop. Embedded audio and video do not play in the PDF.','연수 슬라이드 중 8장을 발췌했습니다. 전체 자료와 연수 안내서를 함께 보세요. PDF에서는 삽입된 음원과 영상이 재생되지 않습니다.'),
 t('This presentation is part of my MSc in Education at the University of Southampton. Both PDFs contain the same 16 slides.','사우샘프턴 대학교 교육학 석사과정 연구 발표입니다. 두 PDF의 슬라이드 16장은 동일합니다.'),
 t('The workshop models the reading sequence. The six-page sample lets you follow it from a learner’s perspective.','연수에서 독해 지도 과정을 살펴본 뒤 6쪽 분량의 예시 자료로 학생의 입장에서 활동을 따라 해 보세요.'),
 t('First edition · November 2026. Preview 31 pages in the Chapter 1 tab. Print the vocabulary cards or import the APKG file into Anki for spaced review.','2026년 11월 초판입니다. 1장 탭에서 31쪽을 미리 볼 수 있습니다. 단어 카드를 인쇄하거나 APKG 파일을 Anki로 불러와 복습하세요.')
 ]
 const folio=$('.folio')
 folio.querySelector('h1').insertAdjacentHTML('beforebegin',`<div class="folioMark"><span>${t('File','파일')} 0${shelfOrder.indexOf(i)+1} / 05</span> ${catalog(i)}</div>`)
 $('.downloads h2').insertAdjacentHTML('afterend','<p class="edNote">'+info[i]+'</p>')
 $('.rationale').insertAdjacentHTML('beforeend',i===0?'<a class="fullApp" href="/assets/downloads/classkind-2-1-0.zip" download>'+t('Download full desktop app · ZIP','PC용 전체 앱 다운로드 · ZIP')+' ↓</a>':'<button class="skipFiles">'+t('Project files','자료 다운로드')+' ↓</button>')
 if(i!==0)$('.skipFiles').onclick=()=>{const h=$('.downloads h2');h.tabIndex=-1;h.focus({preventScroll:true});h.scrollIntoView({block:'start',behavior:still.matches?'instant':'smooth'})}
}
function edition(i){
 if(i>=0){imprint(i);fieldNotes(i);if(i===0)seatingSample();const activity=$(".dossier .lab,.dossier .repair");if(mobile.matches&&activity)$(".viewer").after(activity);hideTony(i);return}
 if($('.skills')){
 $('.skills').insertAdjacentHTML('beforebegin',libraryDesk()+'<h2 class="toolsTitle">'+t('Skills and tools','역량과 도구')+'</h2>')
 }
}
