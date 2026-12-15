import {createHash} from 'node:crypto'
import {readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs'
import vm from 'node:vm'
process.chdir('dist')
const template=read('../template.html','utf8')
const hash=str=>createHash('sha256').update(str).digest('hex').slice(0,12)
const css=[template.match(/<style>([\s\S]*?)<\/style>/)[1], ...Array.from(template.matchAll(/<link rel=stylesheet href=([^>]+)>/g),m=>read(m[1],'utf8'))].join('\n')
write('portfolio.css',css)
const source=template.replace(/<style>[\s\S]*?<\/style>/,()=>'<style>'+css+'</style>')
 .replace(/<link rel=stylesheet href=[^">]+>/g,'')
 .replace(/<script src=([\w.-]+)>/g,(_,name)=>'<script src='+name+'?v='+hash(read(name))+' defer>')
const fallback=html=>'<div class="fallback">'+html+'<a href="assets/anna-ready-cv.pdf?v=20261216">Résumé · 이력서 (PDF)</a><a href="mailto:annaready@live.com">annaready@live.com</a></div></main>'

const data=JSON.parse(read('data.js','utf8').split('=')[1])
const js=read('app.js','utf8')
const slugs=JSON.parse(js.match(/const slugs=(.*)/)[1].replaceAll("'",'"'))
const site='https://annaready.kr'
const pages=[site+'/']
for(const k of [0,1]){
 const titles=vm.runInNewContext(js.match(/const titles=.*/)[0]+';titles()',{t:(a,b)=>k?b:a})
 if(!k)write('index.html',source.replace('<title>', '<link rel="canonical" href="'+site+'/"><title>').replace('</main>',fallback('<h1>Anna Ready</h1><p>Teacher training, materials design and classroom software · 교사 연수, 교재 개발 및 교육용 소프트웨어</p>'+[1,0,3,2,4].map(j=>'<a href="/work/'+slugs[j]+'/">'+titles[j]+'</a>').join(''))))
 slugs.forEach((slug,i)=>{
 const path=(k?'ko/':'')+'work/'+slug+'/', url=site+'/'+path, title=titles[i]+' — Anna Ready', desc=data[i].desc[k]
 pages.push(url)
 const meta='<link rel="canonical" href="'+url+'"><link rel="alternate" hreflang="en" href="'+site+'/work/'+slug+'/"><link rel="alternate" hreflang="ko" href="'+site+'/ko/work/'+slug+'/"><meta property="og:title" content="'+title+'"><meta property="og:description" content="'+desc+'"><meta property="og:url" content="'+url+'"><meta property="og:image" content="'+site+'/'+data[i].pics[0]+'">'
 mkdirSync(path,{recursive:true})
 write(path+'index.html',source.replace(/<link rel=preload as=image href=folder.\.webp>/g,'').replace('<html lang=en>',k?'<html lang=ko>':'<html lang=en>').replace(/<title>.*?<\/title>/,meta+'<title>'+title+'</title>').replace('Anna Ready — teacher training and materials design',desc).replace('</main>',fallback('<h1>'+titles[i]+'</h1><p>'+desc+'</p>'+data[i].docs.map(([file,label])=>'<a href="'+file+'">'+label+'</a>').join('')+'<a href="/">Anna Ready</a>')))
 })
}
write('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(url=>'<url><loc>'+url+'</loc></url>').join('')+'</urlset>')
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+site+'/sitemap.xml\n')
