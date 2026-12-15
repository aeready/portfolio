import {readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs'
import vm from 'node:vm'
process.chdir('dist')
const source=read('index.html','utf8')
const data=JSON.parse(read('data.js','utf8').split('=')[1])
const js=read('app.js','utf8')
const slugs=JSON.parse(js.match(/const slugs=(.*)/)[1].replaceAll("'",'"'))
const site='https://annaready.kr'
const pages=[site+'/']
for(const k of [0,1]){
 const titles=vm.runInNewContext(js.match(/const titles=.*/)[0]+';titles()',{t:(a,b)=>k?b:a})
 slugs.forEach((slug,i)=>{
 const path=(k?'ko/':'')+'work/'+slug+'/', url=site+'/'+path, title=titles[i]+' — Anna Ready', desc=data[i].desc[k]
 pages.push(url)
 const meta='<link rel="canonical" href="'+url+'"><link rel="alternate" hreflang="en" href="'+site+'/work/'+slug+'/"><link rel="alternate" hreflang="ko" href="'+site+'/ko/work/'+slug+'/"><meta property="og:title" content="'+title+'"><meta property="og:description" content="'+desc+'"><meta property="og:url" content="'+url+'"><meta property="og:image" content="'+site+'/'+data[i].pics[0]+'">'
 mkdirSync(path,{recursive:true})
 write(path+'index.html',source.replace('<html lang=en>',k?'<html lang=ko>':'<html lang=en>').replace(/<title>.*?<\/title>/,meta+'<title>'+title+'</title>').replace('Anna Ready — teacher training and materials design',desc).replace('<main></main>','<main><h1>'+titles[i]+'</h1><p>'+desc+'</p></main>'))
 })
}
write('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(url=>'<url><loc>'+url+'</loc></url>').join('')+'</urlset>')
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+site+'/sitemap.xml\n')
