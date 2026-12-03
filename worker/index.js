const securityHeaders={'content-security-policy':"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",'strict-transport-security':'max-age=31536000; includeSubDomains','referrer-policy':'strict-origin-when-cross-origin','permissions-policy':'camera=(), microphone=(), geolocation=()','x-content-type-options':'nosniff'};
const secure=headers=>{for(const [k,v] of Object.entries(securityHeaders))headers.set(k,v);return headers};
// Constant-time comparison for the upload key, so response timing cannot reveal how much of a guess was right.
const safeEqual=(a,b)=>{const x=new TextEncoder().encode(String(a??'')),y=new TextEncoder().encode(String(b??''));let d=x.length^y.length;const n=Math.max(x.length,y.length);for(let i=0;i<n;i++)d|=(x[i]||0)^(y[i]||0);return d===0};
const authorised=(request,env)=>Boolean(env.PORTFOLIO_UPLOAD_SECRET)&&safeEqual(request.headers.get('X-Portfolio-Upload-Key'),env.PORTFOLIO_UPLOAD_SECRET);
const respond=(message,status)=>new Response(message,{status,headers:secure(new Headers({'content-type':'text/plain; charset=utf-8','cache-control':'no-store'}))});
// Use the requested website file's extension rather than trusting object metadata.
const SITE_OVERRIDES = new Map();
const RETIRED_ASSETS = new Set();
const immutableAsset=path=>/^\/assets\/.+--[a-f0-9]{12}\.(?:svg|png|jpe?g|webp|avif|woff2?)$/.test(path)||/^\/site--[a-f0-9]{12}\.js$/.test(path);
const siteContentType=key=>{
 if(!key.startsWith('site/'))return null;
 const extension=key.slice(key.lastIndexOf('.')+1).toLowerCase();
 return {html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',avif:'image/avif',ico:'image/x-icon',woff:'font/woff',woff2:'font/woff2',ttf:'font/ttf',otf:'font/otf',pdf:'application/pdf',txt:'text/plain; charset=utf-8',xml:'application/xml; charset=utf-8',json:'application/json; charset=utf-8'}[extension]||null;
};

const STAGING_PREFIX = "/_portfolio-media-stage-07cf090424844e9d8ae40eb2093538fa";
const STAGING_FILES = new Map([["/_portfolio-media-stage-07cf090424844e9d8ae40eb2093538fa/korean-office-survival-guide.pdf", {"key": "site/assets/downloads/korean-office-survival-guide.pdf", "sha256": "c36daa9c5df5f9c7a0056e22f879e2a7a5c323f2461b78d013c2d127428a3dbe", "size": 21455781}], ["/_portfolio-media-stage-07cf090424844e9d8ae40eb2093538fa/korean-office-flashcards.pdf", {"key": "site/assets/downloads/korean-office-flashcards.pdf", "sha256": "7d496fbba46562a1236b4ae3ba1c8a0115492dd1f7020a297dba65245ab66d28", "size": 8956139}]]);
const STAGING_HTML = "<!doctype html><html lang=\"en\"><meta charset=\"utf-8\">\n<meta name=\"robots\" content=\"noindex, nofollow\"><title>Stage portfolio PDFs</title>\n<script defer src=\"/_portfolio-media-stage-07cf090424844e9d8ae40eb2093538fa/upload.js\"></script><h1>Stage portfolio PDFs</h1>\n<form method=\"post\"><label for=\"files\">Select the guide and flashcard PDFs</label>\n<input type=\"file\" id=\"files\" accept=\"application/pdf,.pdf\" multiple required>\n<button type=\"submit\">Stage selected PDFs</button></form>\n<pre id=\"result\" aria-live=\"polite\"></pre></html>";
const STAGING_SCRIPT = "\nconst filesBySize = new Map([[21455781, {\"sha256\": \"c36daa9c5df5f9c7a0056e22f879e2a7a5c323f2461b78d013c2d127428a3dbe\", \"path\": \"/_portfolio-media-stage-07cf090424844e9d8ae40eb2093538fa/korean-office-survival-guide.pdf\"}], [8956139, {\"sha256\": \"7d496fbba46562a1236b4ae3ba1c8a0115492dd1f7020a297dba65245ab66d28\", \"path\": \"/_portfolio-media-stage-07cf090424844e9d8ae40eb2093538fa/korean-office-flashcards.pdf\"}]]);\nconst form = document.querySelector('form');\nconst chooser = document.querySelector('#files');\nconst status = document.querySelector('#result');\nconst submit = form.querySelector('button');\nform.addEventListener('submit', async event => {\n event.preventDefault();\n submit.disabled = true;\n status.textContent = '';\n for (const file of chooser.files) {\n  const expected = filesBySize.get(file.size);\n  try {\n   if (!expected) throw new Error('Unexpected file size');\n   const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', await file.arrayBuffer()));\n   const hash = Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('');\n   if (hash !== expected.sha256) throw new Error('Wrong file');\n   const response = await fetch(expected.path, {method:'PUT', body:file, headers:{'Content-Type':'application/pdf'}});\n   const result = await response.text();\n   status.textContent += file.name + ' ' + response.status + '\\n' + result + '\\n';\n  } catch (error) {\n   status.textContent += file.name + ' ' + error.message + '\\n';\n  }\n }\n submit.disabled = false;\n});\n";

function stagingText(body, contentType) {
 return new Response(body, {headers:secure(new Headers({'Content-Type':contentType,'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}))});
}
function stagingMatch(object, file) {
 if (object?.size !== file.size || !object.checksums?.sha256) return false;
 const sha256 = Array.from(new Uint8Array(object.checksums.sha256), byte => byte.toString(16).padStart(2, '0')).join('');
 return sha256 === file.sha256;
}
async function stagePortfolioPdf(request, url, bucket) {
 if (request.method === 'GET' && url.pathname === STAGING_PREFIX) return stagingText(STAGING_HTML, 'text/html; charset=utf-8');
 if (request.method === 'GET' && url.pathname === STAGING_PREFIX + '/upload.js') return stagingText(STAGING_SCRIPT, 'text/javascript; charset=utf-8');
 const file = STAGING_FILES.get(url.pathname);
 if (!file || request.method !== 'PUT' || request.headers.get('Origin') !== url.origin) return respond('Not found', 404);
 if (Number(request.headers.get('Content-Length')) !== file.size || request.headers.get('Content-Type') !== 'application/pdf' || !request.body) return respond('Unexpected file size or type', 400);
 try {
  let stored = await bucket.head(file.key);
  if (!stored) {
   stored = await bucket.put(file.key, request.body, {
    onlyIf:new Headers({'If-None-Match':'*'}), sha256:file.sha256,
    httpMetadata:{contentType:'application/pdf'}, customMetadata:{sha256:file.sha256}
   });
   if (!stored) stored = await bucket.head(file.key);
  }
  if (!stagingMatch(stored, file)) return respond('Stored checksum or size does not match', 409);
  return stagingText(JSON.stringify({path:'/' + file.key.slice('site/'.length), bytes:stored.size, sha256:file.sha256}), 'application/json; charset=utf-8');
 } catch {
  return respond('Upload rejected', 400);
 }
}

export default {async fetch(request,env){
 const url=new URL(request.url);
 if(url.pathname===STAGING_PREFIX||url.pathname.startsWith(STAGING_PREFIX+'/'))return stagePortfolioPdf(request,url,env.BUCKET);
 if(url.pathname==='/_portfolio-assemble'&&request.method==='POST'){
  if(!authorised(request,env))return respond('Not found',404);
  const spec=await request.json();if(!/^originals\/[a-z0-9-]+\.pptx$/.test(spec.key)||!Array.isArray(spec.parts)||spec.parts.length>50)return respond('Invalid request',400);
  const upload=await env.BUCKET.createMultipartUpload(spec.key,{httpMetadata:{contentType:'application/vnd.openxmlformats-officedocument.presentationml.presentation'},customMetadata:{sha256:spec.sha256}});
  try {let bytes=0;const uploaded=[];
   for(let i=0;i<spec.parts.length;i++){const key=spec.parts[i];if(!/^originals\/[a-z0-9.-]+\.bin$/.test(key))throw Error('Invalid part');const object=await env.BUCKET.get(key);if(!object)throw Error('Missing part');bytes+=object.size;uploaded.push(await upload.uploadPart(i+1,object.body));}
   if(bytes!==spec.bytes)throw Error('Size mismatch');const result=await upload.complete(uploaded);return Response.json({bytes:result.size,sha256:spec.sha256});
  }catch(error){await upload.abort();return respond('Assembly failed',500);}
 }
 if(url.pathname==='/_portfolio-assemble-site'&&request.method==='POST'){
  if(!authorised(request,env))return respond('Not found',404);
  const spec=await request.json();
  if(!/^site\/assets\/downloads\/[a-z0-9-]+\.(pdf|pptx|zip)$/.test(spec.key)||!Array.isArray(spec.parts)||spec.parts.length>20||!Number.isSafeInteger(spec.bytes)||! /^[a-f0-9]{64}$/.test(spec.sha256||''))return respond('Invalid request',400);
  const types={pdf:'application/pdf',pptx:'application/vnd.openxmlformats-officedocument.presentationml.presentation',zip:'application/zip'};
  const type=types[spec.key.split('.').pop()];
  const upload=await env.BUCKET.createMultipartUpload(spec.key,{httpMetadata:{contentType:type},customMetadata:{sha256:spec.sha256}});
  try {let bytes=0;const uploaded=[];
   for(let i=0;i<spec.parts.length;i++){
    const key=spec.parts[i];if(!/^site\/upload-parts\/[a-f0-9-]+\.bin$/.test(key))throw Error('Invalid part');
    const object=await env.BUCKET.get(key);if(!object)throw Error('Missing part');bytes+=object.size;uploaded.push(await upload.uploadPart(i+1,object.body));
   }
   if(bytes!==spec.bytes)throw Error('Size mismatch');
   const result=await upload.complete(uploaded);
   await Promise.all(spec.parts.map(key=>env.BUCKET.delete(key)));
   return Response.json({key:spec.key,bytes:result.size,sha256:spec.sha256});
  }catch(error){await upload.abort();return respond('Assembly failed',500);}
 }
 if(url.pathname.startsWith('/_portfolio-upload/')){
  if(request.method!=='PUT'||!authorised(request,env))return respond('Not found',404);
  const key=decodeURIComponent(url.pathname.slice('/_portfolio-upload/'.length));if(!/^(site|originals)\//.test(key)||key.includes('..'))return respond('Invalid path',400);
  const size=Number(request.headers.get('Content-Length'));if(!size||size>25*1024*1024)return respond('Invalid size',413);
  const hash=request.headers.get('X-Content-SHA256');if(!/^[a-f0-9]{64}$/.test(hash||''))return respond('Invalid checksum',400);
  const object=await env.BUCKET.put(key,request.body,{sha256:hash,httpMetadata:{contentType:siteContentType(key)||request.headers.get('X-File-Content-Type')||'application/octet-stream'},customMetadata:{sha256:hash}});
  return Response.json({key,bytes:object.size,sha256:hash});
 }
 if(!['GET','HEAD'].includes(request.method))return respond('Method not allowed',405);
 let path;try{path=decodeURIComponent(url.pathname);}catch{return respond('Not found',404);}
 if(RETIRED_ASSETS.has(path))return respond('Gone',410);
 if(path.includes('..'))return respond('Not found',404);
 const override=SITE_OVERRIDES.get(path);
 if(override){
  const headers=new Headers({'content-type':override.type,'cache-control':immutableAsset(path)?'public, max-age=31536000, immutable':'private, no-cache','x-content-type-options':'nosniff'});
  secure(headers);headers.set('content-length',String(override.bytes));
  if(path==='/assets/anna-ready-cv.pdf')headers.set('x-robots-tag','noindex, nofollow');
  if(request.method==='HEAD')return new Response(null,{headers});
  let body=Uint8Array.from(atob(override.base64),c=>c.charCodeAt(0));
  if(override.encoding==='gzip'){
   body=new Uint8Array(await new Response(new Response(body).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  }
  return new Response(body,{headers});
 }
 const key=path.startsWith('/assets/originals/')?'originals/'+path.slice('/assets/originals/'.length):'site/'+(path==='/'?'index.html':path.slice(1));
 const object=await env.BUCKET.get(key);if(!object){const page=request.method==='GET'&&!/\.[a-z0-9]{2,5}$/i.test(path)?await env.BUCKET.get('site/404.html'):null;if(!page)return respond('Not found',404);const h=new Headers({'content-type':'text/html; charset=utf-8','cache-control':'no-store'});secure(h);return new Response(page.body,{status:404,headers:h});}
 const headers=new Headers();object.writeHttpMetadata(headers);
 const contentType=siteContentType(key);if(contentType)headers.set('content-type',contentType);if(key==='site/assets/anna-ready-cv.pdf')headers.set('x-robots-tag','noindex, nofollow');
 // Changing the response type must invalidate an older cached response with incorrect metadata.
 const etag=contentType?'\"'+object.httpEtag.replace(/^\"|\"$/g,'')+'-'+contentType.split(';')[0].replace(/[^a-z0-9]/g,'-')+'\"':object.httpEtag;
 secure(headers);headers.set('etag',etag);headers.set('cache-control',immutableAsset(path)?'public, max-age=31536000, immutable':'private, no-cache');headers.set('x-content-type-options','nosniff');headers.set('content-length',String(object.size));
 if(request.headers.get('if-none-match')===etag)return new Response(null,{status:304,headers});
 return new Response(request.method==='HEAD'?null:object.body,{headers});
}};
