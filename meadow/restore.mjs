import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const parts=fs.readdirSync('media').filter(f=>/^stock-[a-z]{2}$/.test(f)).sort()
const data=Buffer.concat(parts.map(f=>fs.readFileSync('media/'+f)))
if(createHash('sha256').update(data).digest('hex')!=='56adb65de0caac165f6355e9bf3fa1d02a36e68decd094c181cd7dc255e3610a')throw Error('Incomplete or changed media archive')
execFileSync('tar',['--exclude=*anna-ready-cv.pdf','-xzf','-','-C','dist'],{input:data})
for(const file of ['routes.mjs','verify.mjs'])execFileSync(process.execPath,[file],{stdio:'inherit'})
