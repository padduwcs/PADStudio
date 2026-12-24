#!/usr/bin/env node
// Một lệnh cho cả quy trình. Không cần npm install: chỉ Node 22+, ffmpeg, và Chrome/Edge/Chromium có sẵn.
import {spawn,spawnSync} from 'node:child_process';
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import http from 'node:http';import crypto from 'node:crypto';import {fileURLToPath} from 'node:url';
import {mixAudio,SR,SOUNDS} from './mix.mjs';import {findAsset,getAsset,ensureThree,THREE_DIR} from './do-3d.mjs';
const SKILL=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),HOME=path.join(os.homedir(),'.padstudio'),CONF=path.join(HOME,'config.json');
const conf=fs.existsSync(CONF)?JSON.parse(fs.readFileSync(CONF,'utf8')):{};
const die=m=>{console.error('LỖI: '+m);process.exit(1)};
const argv=process.argv.slice(2),flags={},pos=[];for(let i=0;i<argv.length;i++){const a=argv[i];if(a.startsWith('--')){const[k,v]=a.slice(2).split('=');flags[k]=v??(['draft','voice','big','json'].includes(k)?true:argv[++i])}else pos.push(a)}
const [cmd,dirArg,...rest]=pos;

const HELP=`node hh.mjs <lệnh> <thư mục phim> [...]
  new    <dir> [--size 1080x1920] [--lang vi]   tạo phim mới (film.json, film.js)
  voice  <dir>                                  đọc lời, ghi mốc thời gian thật vào timing.json
  shots  <dir> [mốc ...]                        ảnh ghép nhiều khung -> out/shots.jpg (mốc: 3.5, id, id@0.4, id$+0.3)
  check  <dir>                                  dò chữ đè, chữ nhỏ, bị che, khung trống, đứng hình
  render <dir> [ten.mp4] [--draft] [--from mốc --to mốc] [--tabs n]
  find   <từ khoá tiếng Anh> [--type hdris|textures|models]   tìm đồ 3D miễn phí (Poly Haven, CC0)
  get    <dir> <tên ...> [--res 2k]             tải đồ 3D vào phim
  doctor [--voice] [--python đường_dẫn] [--hf thư_mục]   kiểm máy; --voice cài VieNeu-TTS (tải khoảng 1 GB)`;

// ---- mốc thời gian: số giây | "id" đầu câu | "id$" cuối câu | "id@0.4" giữa câu | "end"; cộng trừ giây: "id$-0.2"
export function makeAt(T,D){const memo={};return e=>{if(typeof e==='number')return e;if(e in memo)return memo[e];const m=/^\s*(\d+(?:\.\d+)?|[A-Za-z_]\w*)(\$|@[\d.]+)?\s*([+-]\s*[\d.]+)?\s*$/.exec(e);if(!m)throw Error('Mốc thời gian sai: '+e);let v;if(/^\d/.test(m[1]))v=+m[1];else if(m[1]==='end')v=D;else{const r=T[m[1]];if(!r)throw Error(`Không có câu "${m[1]}" trong film.json. Có: ${Object.keys(T).join(', ')}`);v=m[2]==='$'?r[1]:m[2]?r[0]+(r[1]-r[0])*+m[2].slice(1):r[0]}return memo[e]=v+(m[3]?+m[3].replace(/\s/g,''):0)}}

// ---- phim
function load(d){if(!d)die('thiếu thư mục phim\n'+HELP);const dir=path.resolve(d),f=path.join(dir,'film.json');if(!fs.existsSync(f))die('không thấy '+f);let film;try{film=JSON.parse(fs.readFileSync(f,'utf8'))}catch(e){die('film.json hỏng: '+e.message)}
 film.size??=[1080,1920];film.fps??=30;film.lead??=.5;film.tail??=2;film.lines??=[];if(film.size.some(v=>v%2))die('khổ hình phải là số chẵn');const ids=film.lines.map(l=>l.id);
 for(const i of ids)if(!/^[A-Za-z_]\w*$/.test(i)||i==='end')die(`id câu "${i}" không hợp lệ: dùng chữ không dấu, không bắt đầu bằng số, khác "end"`);if(new Set(ids).size<ids.length)die('có id câu bị trùng');fs.mkdirSync(path.join(dir,'out'),{recursive:true});return{dir,film}}
const API=fs.readFileSync(path.join(SKILL,'engine/hh.js'),'utf8').match(/\nreturn\{([\s\S]*?)\};\s*\}\)\(\);/)[1].replace(/get \w+\(\)\{[^}]*\}/g,'').split(',').map(k=>k.split(':')[0].trim()).filter(Boolean).join(',');
const run=(exe,args,o={})=>spawnSync(exe,args,{encoding:'utf8',maxBuffer:1<<30,windowsHide:true,...o});
const decode=(f,speed=1)=>{const r=run('ffmpeg',['-v','error','-i',f,...(speed!==1?['-af','atempo='+speed]:[]),'-ac','1','-ar',SR,'-f','f32le','-'],{encoding:'buffer'});if(r.status)die('không đọc được '+f+': '+r.stderr);const b=r.stdout;return new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+(b.length&~3)))};
const pyExe=()=>[process.env.PADSTUDIO_PY,conf.python,path.join(HOME,'venv',process.platform==='win32'?'Scripts/python.exe':'bin/python')].find(p=>p&&fs.existsSync(p));

// ---- giọng đọc: chỉ đọc lại câu đã đổi
function voice({dir,film}){const v=film.voice===undefined?{engine:'vieneu'}:film.voice||{engine:'none'},eng=v.engine||'vieneu',cd=path.join(dir,'clips'),todo=[];
 const items=film.lines.map(l=>{const say=l.say||l.text;if(eng==='none')return{l};if(eng==='files'){const f=['wav','mp3','m4a','ogg'].map(x=>path.join(cd,l.id+'.'+x)).find(fs.existsSync);if(!f)die(`thiếu clips/${l.id}.wav`);return{l,f}}
  const f=path.join(cd,`${l.id}-${crypto.createHash('md5').update(JSON.stringify([eng,v.name,v.cmd,v.seed,l.take,say])).digest('hex').slice(0,8)}.wav`);if(!fs.existsSync(f))todo.push({text:say,out:f});return{l,f}});
 if(todo.length){fs.mkdirSync(cd,{recursive:true});console.log(`đọc ${todo.length} câu mới bằng ${eng}...`);
  if(eng==='cmd'){for(const q of todo){const txt=q.out+'.txt';fs.writeFileSync(txt,q.text);const fill={text_file:txt,out:q.out,voice:v.name||''},a=v.cmd.map(x=>x.replace(/\{(text_file|out|voice)\}/g,(_,k)=>fill[k]).replace('{text}',()=>q.text)),r=run(a[0],a.slice(1),{cwd:dir,input:v.stdin?q.text:undefined});fs.rmSync(txt);if(r.status||!fs.existsSync(q.out))die('lệnh đọc giọng hỏng: '+(r.error?.message||r.stderr||r.stdout))}}
  else if(eng==='vieneu'){const py=pyExe();if(!py)die('chưa cài VieNeu-TTS. Chạy: node hh.mjs doctor --voice, hoặc đặt "voice": false');const env={...process.env,PYTHONUTF8:'1'};if(conf.hf)env.HF_HOME=conf.hf;const r=run(py,[path.join(SKILL,'scripts/vieneu_doc.py')],{env,input:JSON.stringify({name:v.name,items:todo}),stdio:['pipe','inherit','pipe']});if(r.status)die('VieNeu hỏng:\n'+(r.stderr||'').slice(-1500))}
  else die('voice.engine phải là vieneu, cmd, files hoặc none')}
 let p=film.lead;const T={},parts=[];for(const{l,f}of items){let len;if(f){let a=decode(f,v.speed),i=0,j=a.length-1;while(i<j&&Math.abs(a[i])<.012)i++;while(j>i&&Math.abs(a[j])<.012)j--;a=a.subarray(Math.max(0,i-1200),j+3600);parts.push([p,a]);len=a.length/SR}else{const s=l.text||'',cjk=(s.match(/[\u3040-\u30ff\u4e00-\u9fff]/g)||[]).length;len=l.dur??Math.max(1.4,cjk?cjk/4.5:s.split(/\s+/).length/2.8+.3)}T[l.id]=[+p.toFixed(3),+(p+len).toFixed(3)];p+=len+(l.gap??.6)}
 const D=+(film.duration??(film.lines.length?T[film.lines.at(-1).id][1]+film.tail:10)).toFixed(3),timing={D,lines:T};fs.writeFileSync(path.join(dir,'timing.json'),JSON.stringify(timing));return{timing,parts}}
const srt=({dir,film},T)=>{if(!film.lines.length)return;const f=s=>new Date(Math.round(s*1000)).toISOString().slice(11,23).replace('.',',');fs.writeFileSync(path.join(dir,'out/phu-de.srt'),film.lines.map((l,i)=>`${i+1}\n${f(T.lines[l.id][0])} --> ${f(T.lines[l.id][1]+.15)}\n${l.show||l.text}\n`).join('\n'))};

// ---- trình duyệt
const findBrowser=()=>{const w=process.platform==='win32',e=process.env,c=[e.PADSTUDIO_BROWSER,conf.browser,...(w?[e['ProgramFiles'],e['ProgramFiles(x86)'],e.LOCALAPPDATA].filter(Boolean).flatMap(r=>['Google/Chrome/Application/chrome.exe','Microsoft/Edge/Application/msedge.exe','Chromium/Application/chrome.exe'].map(x=>path.join(r,x))):process.platform==='darwin'?['Google Chrome','Microsoft Edge','Chromium'].map(n=>`/Applications/${n}.app/Contents/MacOS/${n}`):['google-chrome','google-chrome-stable','chromium','chromium-browser','microsoft-edge'].flatMap(n=>(e.PATH||'').split(':').map(d=>path.join(d,n))))];return c.find(x=>x&&fs.existsSync(x))};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function page({dir,film},timing,{scale=1,check=false}){const font=film.font?`@font-face{font-family:Rieng;src:url(/f/${film.font})}`:'';
 return`<!doctype html><meta charset="utf-8"><style>@font-face{font-family:Manrope;src:url(/s/assets/fonts/manrope-variable.ttf);font-weight:200 800}${font}body{margin:0}</style><script type="importmap">{"imports":{"three":"/t/build/three.module.js","three/addons/":"/t/examples/jsm/"}}</script><canvas id="cv"></canvas><script>window.FILM=${JSON.stringify(film).replace(/</g,'\\u003c')};window.TIMING=${JSON.stringify(timing)};window.SCALE=${scale};window.CHECK=${check};window.makeAt=${makeAt};
window.ERR=null;addEventListener('error',e=>ERR=ERR||(e.message+' @ '+String(e.filename).split('/').pop()+':'+e.lineno));
window.go=(async()=>{const add=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(Error('không tải được '+u));document.head.append(s)});
await Promise.all(['500','600','700','800'].map(w=>document.fonts.load(w+' 50px Manrope','ăề1')));${font?"await document.fonts.load('50px Rieng');":''}window.IMG={};for(const n of FILM.images||[]){const i=new Image();i.src='/f/'+n;await i.decode();IMG[n]=i}
await add('/s/engine/hh.js');await add('/s/engine/check.js');await add('/f/film.js');if(ERR)throw Error(ERR);await HH.ready;HH.draw(0);return 1})()</script>`}
async function open(P0,timing,o={}){const exe=findBrowser();if(!exe)die('không thấy Chrome, Edge hay Chromium. Đặt biến PADSTUDIO_BROWSER trỏ tới file chạy');
 if(/\bsetup3d\s*\(/.test(fs.readFileSync(path.join(P0.dir,'film.js'),'utf8')))await ensureThree(HOME);
 const html=page(P0,timing,o),MIME={'.json':'application/json','.wasm':'application/wasm','.js':'text/javascript','.ttf':'font/ttf','.otf':'font/otf','.woff2':'font/woff2','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp'};
 const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);if(u==='/'){r.setHeader('content-type','text/html; charset=utf-8');return r.end(html)}const root=u.startsWith('/s/')?SKILL:u.startsWith('/f/')?P0.dir:u.startsWith('/t/')?THREE_DIR(HOME):null,f=root&&path.resolve(root,u.slice(3));if(!f||!f.startsWith(root+path.sep)||!fs.existsSync(f)){r.statusCode=404;return r.end()}if(u==='/f/film.js'){r.setHeader('content-type','text/javascript; charset=utf-8');return r.end(`(({${API}})=>{(()=>{${fs.readFileSync(f,'utf8')}\n})()})(HH)`)} // mọi hàm của HH dùng được ngay; tên khai báo trong phim được phép trùng
  r.setHeader('content-type',(MIME[path.extname(f).toLowerCase()]||'application/octet-stream')+(f.endsWith('.js')?'; charset=utf-8':''));fs.createReadStream(f).pipe(r)});
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port,prof=fs.mkdtempSync(path.join(os.tmpdir(),'padstudio-'));
 const br=spawn(exe,['--headless=new','--remote-debugging-port=0','--user-data-dir='+prof,'--no-first-run','--no-default-browser-check','--disable-extensions','--disable-background-networking','--disable-component-update','--disable-sync','--disable-renderer-backgrounding','--disable-background-timer-throttling','--force-color-profile=srgb','--hide-scrollbars','--enable-unsafe-swiftshader',...(process.getuid?.()===0?['--no-sandbox']:[]),'about:blank'],{stdio:'ignore'});
 let closed=false;const close=async()=>{if(closed)return;closed=true;try{await cdp('Browser.close')}catch{}await Promise.race([new Promise(r=>br.once('exit',r)),wait(3000)]);br.kill();srv.close();srv.closeAllConnections?.();for(let i=0;i<5;i++){try{fs.rmSync(prof,{recursive:true,force:true,maxRetries:3});break}catch{await wait(300)}}};
 let ep;for(let i=0;i<120&&!ep;i++){await wait(100);try{ep=fs.readFileSync(path.join(prof,'DevToolsActivePort'),'utf8').trim().split('\n')}catch{}}if(!ep||ep.length<2){br.kill();die('trình duyệt không khởi động')}
 const ws=new WebSocket(`ws://127.0.0.1:${ep[0].trim()}${ep[1].trim()}`);await new Promise((r,n)=>{ws.onopen=r;ws.onerror=()=>n(Error('không nối được trình duyệt'))});let id=0;const wp=new Map();
 ws.onmessage=m=>{const j=JSON.parse(m.data),w=wp.get(j.id);if(w){wp.delete(j.id);j.error?w[1](Error(j.error.message)):w[0](j.result)}};ws.onclose=()=>{for(const w of wp.values())w[1](Error('trình duyệt đã đóng giữa chừng, có thể do hết RAM'));wp.clear()};
 const cdp=(method,params={},sessionId)=>new Promise((r,n)=>{wp.set(++id,[r,n]);ws.send(JSON.stringify({id,method,params,sessionId}))});
 const tab=async k=>{const{targetId}=await cdp('Target.createTarget',{url:`http://${k?`t${k}.localhost`:'127.0.0.1'}:${port}/`}),{sessionId}=await cdp('Target.attachToTarget',{targetId,flatten:true});
  const ev=async e=>{const r=await cdp('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true},sessionId);if(r.exceptionDetails){const x=r.exceptionDetails.exception;throw Error((x?.description||r.exceptionDetails.text).split('\n').slice(0,4).join('\n').replace(/http:\/\/[^/]+\/[sf]\//g,''))}return r.result.value};
  for(let i=0;i<100;i++){try{if(await ev('!!window.go'))break}catch{}await wait(60)}await ev('go');return{ev}};
 return{tab,close}}

// ---- lệnh
async function prep(o){const p=load(dirArg),v=voice(p);srt(p,v.timing);const b=await open(p,v.timing,o);return{p,...v,b}}
const list=T=>Object.entries(T.lines).map(([k,[a,b]])=>`${k} ${a.toFixed(1)}-${b.toFixed(1)}`).join(' | ')+` | hết ${T.D.toFixed(1)}`;
const cmds={
 async new(){if(!dirArg)die(HELP);const d=path.resolve(dirArg);if(fs.existsSync(path.join(d,'film.json')))die('đã có film.json trong '+d);const[w,h]=(flags.size||'1080x1920').split('x').map(Number);if(!(w>0&&h>0)||w%2||h%2)die('--size phải dạng 1080x1920, số chẵn');fs.mkdirSync(d,{recursive:true});const s=n=>fs.readFileSync(path.join(SKILL,'assets/mau',n),'utf8');
  const f=JSON.parse(s('film.json'));f.size=[w,h];f.lang=flags.lang||'vi';if(f.lang!=='vi')f.voice=false;fs.writeFileSync(path.join(d,'film.json'),JSON.stringify(f,null,1).replace(/\[\s+(\d+),\s+(\d+)\s+\]/,'[$1,$2]'));fs.writeFileSync(path.join(d,'film.js'),s('film.js'));console.log('đã tạo',d)},
 async voice(){const p=load(dirArg),v=voice(p);srt(p,v.timing);console.log(list(v.timing))},
 async shots(){const{p,timing:T,b}=await prep({scale:1});try{const at=makeAt(T.lines,T.D);let ts=rest.length?rest.map(x=>at(/^[\d.]+$/.test(x)?+x:x)):[...Object.values(T.lines).map(([a,z])=>a+(z-a)*.8),T.D-.4];if(!rest.length&&ts.length<4)ts=[.1,.3,.5,.7,.9,.98].map(u=>u*T.D);
   const{ev}=await b.tab(0),n=ts.length,[W,H]=p.film.size,ar=W/H,cols=n===1?1:Math.min(n,ar>1.2?3:ar>.8?4:6),cw=Math.round(n===1?(ar>1?1280:760):Math.min(ar>1.2?520:ar>.8?390:270,1560/cols));
   const q=await ev(`(()=>{const ts=${JSON.stringify(ts)},n=${n},cols=${cols},w=${cw},h=Math.round(w*${H}/${W}),s=document.createElement('canvas');s.width=cols*(w+6)-6;s.height=Math.ceil(n/cols)*(h+6)-6;const x=s.getContext('2d');x.imageSmoothingQuality='high';ts.forEach((t,i)=>{HH.draw(t);const X=(i%cols)*(w+6),Y=(i/cols|0)*(h+6);x.drawImage(HH.cv,X,Y,w,h);if(n>1){x.font='700 17px Manrope';x.fillStyle='rgba(0,0,0,.6)';x.fillRect(X,Y,52,24);x.fillStyle='#fff';x.fillText(t.toFixed(1),X+7,Y+18)}});return s.toDataURL('image/jpeg',.86).slice(23)})()`);
   const f=path.join(p.dir,'out/shots.jpg');fs.writeFileSync(f,Buffer.from(q,'base64'));console.log(list(T));console.log('ảnh:',f)}finally{await b.close()}},
 async check(){const{p,timing:T,b}=await prep({scale:.5,check:true});try{const{ev}=await b.tab(0),r=await ev(`runCheck(${+(flags.step||(T.D>150?.5:.25))})`);for(const s of new Set((await ev('HH.cues.map(q=>q.s)')).filter(s=>!SOUNDS.includes(s))))r.res.unshift({kind:'TIẾNG SAI TÊN',who:`"${s}"`,note:'có: '+SOUNDS.join(', '),from:0,to:0,mid:0});if(flags.json)console.log(JSON.stringify(r.keys));if(!r.res.length)console.log(`SẠCH: ${T.D.toFixed(1)} giây, ${r.texts} chữ đã dò.`);else{for(const f of r.res)console.log(`${f.kind}: ${f.who}, giây ${f.from}${f.to>f.from?'-'+f.to:''}${f.note?' ('+f.note+')':''}`);console.log('xem lại: shots',dirArg,[...new Set(r.res.map(f=>f.mid))].slice(0,8).join(' '));process.exitCode=2}}finally{await b.close()}},
 async render(){const draft=!!flags.draft,scale=draft?.5:1,{p,timing:T,parts,b}=await prep({scale}),film=p.film,fps=draft?15:film.fps,mk=makeAt(T.lines,T.D),pt=(x,d)=>x===undefined?d:mk(/^[\d.]+$/.test(x)?+x:x),a=pt(flags.from,0),z=Math.min(pt(flags.to,T.D),T.D),n=Math.round((z-a)*fps),out=path.resolve(p.dir,'out',rest[0]||(draft?'nhap.mp4':path.basename(p.dir)+'.mp4')),t0=Date.now();if(n<1)die('--from và --to không hợp lệ');
  let ff;try{const tabs=[await b.tab(0)],cues=await tabs[0].ev('HH.cues'),wav=path.join(p.dir,'out/am-thanh.wav'),has=mixAudio({D:T.D,cues,parts,out:wav,load:f=>decode(path.resolve(p.dir,f))});
   const want=+(flags.tabs||Math.max(1,Math.min(3,Math.floor(os.cpus().length/3),Math.floor(os.freemem()/6e8))));for(let k=1;k<want;k++){try{tabs.push(await b.tab(k))}catch{break}}
   const w=Math.round(film.size[0]*scale/2)*2,h=Math.round(film.size[1]*scale/2)*2;
   ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',fps,'-i','-',...(has?['-ss',a,'-t',z-a,'-i',wav,'-map','0:v','-map','1:a','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','48000','-c:a','aac','-b:a','192k']:[]),'-c:v','libx264','-preset',draft?'ultrafast':'veryfast','-crf',draft?26:18,'-maxrate','14M','-bufsize','28M','-pix_fmt','yuv420p','-vf',`scale=${w}:${h}:out_color_matrix=bt709:out_range=tv`,'-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',out].map(String),{stdio:['pipe','inherit','inherit']});
   const done=new Promise((r,x)=>{ff.on('error',()=>x(Error('không chạy được ffmpeg')));ff.on('close',k=>k?x(Error('ffmpeg dừng với mã '+k)):r())});ff.stdin.on('error',()=>{});done.catch(()=>{});
   const buf=new Map();let next=0,wr=0,mark=.25,wake=[];const flush=async()=>{while(buf.has(wr)){const d=buf.get(wr);buf.delete(wr++);if(!ff.stdin.write(d))await Promise.race([new Promise(r=>ff.stdin.once('drain',r)),done]);if(wr/n>=mark&&mark<1){console.log(`${Math.round(mark*100)}% sau ${((Date.now()-t0)/1000).toFixed(0)} giây`);mark+=.25}}wake.splice(0).forEach(r=>r())};let chain=Promise.resolve();
   await Promise.all(tabs.map(async({ev})=>{while(next<n){const f=next++;while(f-wr>24)await new Promise(r=>wake.push(r));const s=await ev(`HH.jpg(${a+f/fps},${draft?.8:.95})`);buf.set(f,Buffer.from(s,'base64'));await(chain=chain.then(flush))}}));
   ff.stdin.end();await done;console.log(`xong ${out}\n${(z-a).toFixed(1)} giây phim, dựng ${((Date.now()-t0)/1000).toFixed(0)} giây với ${tabs.length} tab, ${(fs.statSync(out).size/1e6).toFixed(1)} MB`)}catch(e){ff?.kill();throw e}finally{await b.close()}},
 async doctor(){const save=()=>{fs.mkdirSync(HOME,{recursive:true});fs.writeFileSync(CONF,JSON.stringify(conf,null,1))};if(flags.python){if(!fs.existsSync(flags.python))die('không thấy '+flags.python);conf.python=path.resolve(flags.python);save()}if(flags.hf){conf.hf=path.resolve(flags.hf);save()}
  if(flags.voice&&!pyExe()){const v=path.join(HOME,'venv'),sys=['python3','python','py'].find(x=>run(x,['-c','import sys;sys.exit(sys.version_info<(3,10))']).status===0);if(!sys)die('cần Python 3.10 trở lên để cài giọng đọc');console.log('đang cài VieNeu-TTS vào',v);if(run(sys,['-m','venv',v],{stdio:'inherit'}).status)die('không tạo được venv');if(run(pyExe(),['-m','pip','install','-q','vieneu','soundfile'],{stdio:'inherit'}).status)die('pip cài hỏng')}
  let miss=false;const py=pyExe(),ok=(n,v,h)=>{if(!v&&!n.includes('tuỳ chọn'))miss=true;console.log(`${v?'ĐỦ  ':'THIẾU'} ${n}${v?': '+v:'. '+h}`)};ok('Node 22+',+process.versions.node.split('.')[0]>=22&&process.version,'Cập nhật Node');ok('ffmpeg',(run('ffmpeg',['-version']).stdout||'').split(' ')[2],'Cài ffmpeg và thêm vào PATH');ok('trình duyệt',findBrowser(),'Cài Chrome, Edge hoặc Chromium');
  const r=py&&run(py,['-c','import vieneu,soundfile;print("ok")']);ok('giọng VieNeu (tuỳ chọn)',r?.status===0&&py,'Chạy: node hh.mjs doctor --voice');console.log(`RAM trống ${(os.freemem()/1e9).toFixed(1)} GB, ${os.cpus().length} luồng`);if(miss)process.exitCode=1},
 async find(){if(!dirArg)die('thiếu từ khoá, ví dụ: find wood table');const l=await findAsset([dirArg,...rest].join(' '),flags.type);console.log(l.length?l.map(x=>`${x.id}  [${x.type}] ${x.name}${x.size?', cao '+x.size:''}`).join('\n'):'không thấy; thử từ tiếng Anh khác, ngắn hơn')},
 async get(){const{dir}=load(dirArg);if(!rest.length)die('thiếu tên đồ 3D; tìm bằng: find <từ khoá>');for(const n of rest)console.log(await getAsset(dir,n,flags.res||'2k'))}
};
if(!cmds[cmd]){console.log(HELP);process.exit(cmd?1:0)}
try{await cmds[cmd]()}catch(e){die(e.message)}
