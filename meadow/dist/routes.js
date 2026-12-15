function projectPath(i){return (k?'/ko':'')+'/work/'+slugs[i]+'/'}
function deskHash(){
 const route=location.pathname.match(/^\/(?:ko\/)?work\/([^/]+)\/?$/)
 return location.hash||(route?'#project/'+route[1]:'')
}
function prepareLinks(root){
 for(const el of root.querySelectorAll('a[href^="#project/"]')){
  const i=slugs.indexOf(el.getAttribute('href').slice(9))
  if(i>=0)el.href=projectPath(i)
 }
}
function openRoute(){
 clearScene()
 if(location.pathname.includes('/work/'))k=+location.pathname.startsWith('/ko/')
 turnSheet()
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a||a.id==='skipWork'||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return
 if(a.origin!==location.origin||!(a.pathname.includes('/work/')||a.getAttribute('href').startsWith('#')))return
 e.preventDefault()
 if(dialog.open)dialog.close()
 if(location.href===a.href){jump();return}
 history.pushState(null,'',a.href)
 openRoute()
})
window.addEventListener('popstate',openRoute)
