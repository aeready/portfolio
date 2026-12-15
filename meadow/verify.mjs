import fs from 'node:fs'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {execFileSync} from 'node:child_process'
process.chdir('dist')
const input=file=>fs.readFileSync(file,'utf8')
const check=file=>assert(fs.statSync(file).size>0,file)
for(const js of fs.readdirSync('.').filter(name=>name.endsWith('.js')))execFileSync(process.execPath,['--check',js])
const context=vm.createContext({})
for(const path of ['data.js','reader.js','detail.js'])vm.runInContext(input(path),context)
const {data,plates,topics,pageRatios}=vm.runInContext('({data,plates,topics,pageRatios})',context)
let count=0
for(const [i,groups] of plates.entries()){
 for(const [j,group] of groups.entries()){
  for(const rows of [topics[0],topics[1],pageRatios])assert.equal(group.length,rows[i][j].length)
  for(const name of group){check('plates/'+name);check('plates/thumb/'+name);count++}
 }
 for(const [path] of data[i].docs)check(path)
}
for(const path of ['assets/anna-ready-cv.pdf','register.webp','anna-ready.vcf','assets/office-guide/rotating-book--6a0835ace802.mp4'])check(path)
for(const prefix of ['work','ko/work']){
 const dirs=fs.readdirSync(prefix);assert.equal(dirs.length,5)
 for(const dir of dirs)assert(input(prefix+'/'+dir+'/index.html').includes('src=fieldnotes.js'))
}
console.log(count+' full previews and matching thumbnails, both sets of captions, download targets and ten project pages verified.')
import {createHash} from 'node:crypto'
for (const page of ['index.html',...['work','ko/work'].flatMap(dir=>fs.readdirSync(dir).map(slug=>dir+'/'+slug+'/index.html'))]){
 const html=input(page)
 assert(html.includes('<style>'+input('portfolio.css')+'</style>'))
 assert(html.includes('class="fallback"')&&html.includes('rel="canonical"'))
 const resources=[...html.matchAll(/(?:src|href)="?([\w.-]+\.(?:css|js))\?v=(\w+)/g)]
 assert.equal(resources.length,14)
 for(const [,path,digest] of resources)assert.equal(createHash('sha256').update(fs.readFileSync(path)).digest('hex').slice(0,12),digest)
}
for(const [file] of data.flatMap(d=>d.docs)){
 const start=fs.readFileSync(file).subarray(0,4).toString()
 if(file.endsWith('.pdf'))assert.equal(start,'%PDF')
 if(/\.(zip|apkg)$/.test(file))assert(start.startsWith('PK'))
}
console.log('Cache fingerprints, fallbacks, canonical links and file signatures passed.')
