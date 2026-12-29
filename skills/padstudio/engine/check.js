// Dò lỗi hình trên khung thật: chữ đè chữ, chữ bị che, chữ nhỏ, chữ mờ, chữ ra ngoài, khung trống, đứng hình.
window.runCheck=(step=.25,from=0,to=HH.D)=>{
const {c,cv,W,H,D,cl,draw,marks,solids,arrows,seen3,bad,FM}=HH,safe=H>W*1.2&&FM.safe!==false,everIn=new Map(),shapes={n:0},blind=[],cw=cv.width,ch=cv.height,S=Math.min(cw,ch),ui=!!FM.ui,minS=(H>W?.033:.026)*(ui?.6:1),whole=new Set();// ui: phim giao diện, chữ phụ được nhỏ, chữ chỉ cần có lúc nằm trọn trong khung
const found=new Map(),hit=(kind,who,t,note)=>{const k=kind+'|'+who;let f=found.get(k);if(!f)found.set(k,f={kind,who,ts:[],note});f.ts.push(+t.toFixed(2));if(note)f.note=note};
const lum=(d,i)=>{const f=v=>{v/=255;return v<=.04?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(d[i])+.7152*f(d[i+1])+.0722*f(d[i+2])};
let seen=[],probe=true,only=null; // only: chữ hát đang xét; chữ hát khác chỉ cần biết khung
const orig=CanvasRenderingContext2D.prototype.fillText;
c.fillText=function(s,x,y,...r){const a=c.globalAlpha;if(!probe||a<.3||!String(s).trim())return orig.call(c,s,x,y,...r);
 if(!isFinite(x)||!isFinite(y)){hit('LỖI','chữ "'+s+'" có toạ độ không phải số',HH.t);return}
 const m=c.getTransform(),q=c.measureText(s),sc=Math.hypot(m.a,m.b),X=m.a*x+m.c*y+m.e,Y=m.b*x+m.d*y+m.f,b=[X-q.actualBoundingBoxLeft*sc,Y-q.actualBoundingBoxAscent*sc,X+q.actualBoundingBoxRight*sc,Y+q.actualBoundingBoxDescent*sc],px=parseFloat(c.font.match(/([\d.]+)px/)[1])*sc;
 const x0=Math.max(0,Math.floor(b[0])),y0=Math.max(0,Math.floor(b[1])),w=Math.min(cw,Math.ceil(b[2]))-x0,h=Math.min(ch,Math.ceil(b[3]))-y0,e={cap:!!window.INCAPTION&&FM.voice!==false,s:String(s),word:window.INWORD,a,b,px,x0,y0,w,h};
 const pre=w>1&&h>1&&(!e.word||e.word===only)&&c.getImageData(x0,y0,w,h).data;orig.call(c,s,x,y,...r);
 // chữ hát vẽ nhiều lớp chồng nhau (bóng, mép, mặt): nền là thứ nằm dưới lớp đầu tiên
 if(pre&&e.word&&a>.6){const j=seen.findLastIndex(q=>q.word===e.word&&q.s===e.s&&q.pre&&Math.abs(q.x0-x0)<w*.12&&Math.abs(q.y0-y0)<h*.12&&Math.abs(q.w-w)<w*.12);if(j>=0){const q=seen[j];for(let Y=Math.max(y0,q.y0);Y<Math.min(y0+h,q.y0+q.h);Y++)for(let X=Math.max(x0,q.x0);X<Math.min(x0+w,q.x0+q.w);X++){const i=((Y-y0)*w+X-x0)*4,k=((Y-q.y0)*q.w+X-q.x0)*4;for(let v=0;v<3;v++)pre[i+v]=q.pre[k+v]}seen.splice(j,1)}e.pre=pre}
 if(pre){const post=c.getImageData(x0,y0,w,h).data,k=new Uint8Array(w*h);let mx=0;const df=new Float32Array(w*h);for(let i=0;i<w*h;i++){const j=i*4;df[i]=Math.abs(pre[j]-post[j])+Math.abs(pre[j+1]-post[j+1])+Math.abs(pre[j+2]-post[j+2]);if(df[i]>mx)mx=df[i]}
  // màu chữ lấy ở nơi đổi nhiều nhất so với nền; bóng đổ quanh chữ không tính
  const col=c.fillStyle.match(/^#(..)(..)(..)/)?.slice(1).map(v=>parseInt(v,16))||c.fillStyle.match(/[\d.]+/g).slice(0,3).map(Number);
  let n=0,lp=0;for(let i=0;i<w*h;i++){const j=i*4;let z=0;for(let v=0;v<3;v++)z+=Math.abs(post[j+v]-(pre[j+v]*(1-a)+col[v]*a));if(z<70&&df[i]>=mx*.4){k[i]=1;n++;lp+=lum(pre,j)}}e.k=k;e.n=n;e.post=post;e.mx=mx;e.lp=lp/n}
 seen.push(e)};
const small=document.createElement('canvas');small.width=96;small.height=Math.round(96*H/W);const sc=small.getContext('2d',{willReadFrequently:true});let last=null,still=0,stillAt=0;
const life=new Map(),keys=[];
const read=(seen,t)=>{
 for(const e of seen){const z=e.px/S,nm='"'+(e.word?.w||e.s)+'"';if(!e.cap&&!e.word)life.set(e.s,(life.get(e.s)||0)+step); // phụ đề đi theo lời đọc nên không tính là quá nhanh

  if(z<minS&&e.a>.5)hit('CHỮ NHỎ',nm,t,`cỡ ${Math.round(z*1080)}, nên từ ${Math.ceil(minS*1080)}`);
  const A=(e.b[2]-e.b[0])*(e.b[3]-e.b[1]),vis=Math.max(0,e.w)*Math.max(0,e.h);if(e.a>.5&&vis>=A*.93)whole.add(nm);if(e.a>.5&&vis<A*.93)hit('CHỮ RA NGOÀI',nm,t,`mất ${Math.round(100*(1-vis/A))}%`);else if(e.a>.5&&(e.b[0]<cw*.02||e.b[2]>cw*.98||e.b[1]<ch*.015||e.b[3]>ch*.985))hit('CHỮ SÁT MÉP',nm,t);
  if(safe&&e.a>.5&&(e.b[3]>ch*.885||e.b[1]<ch*.07))hit('CHỮ Ở VÙNG NÚT',nm,t,'TikTok, Reels, Shorts đặt nút ở 12% dưới và 8% trên; không đăng ở đó thì ghi "safe": false trong film.json');
  if(e.a>.5)for(const[x0,y0,x1,y1]of arrows){const w=e.b[2]-e.b[0],h=e.b[3]-e.b[1],L=e.b[0]+w*.06,R=e.b[2]-w*.06,T=e.b[1]+h*.15,B=e.b[3]-h*.15;let n=0;for(let i=0;i<=40;i++){const x=x0+(x1-x0)*i/40,y=y0+(y1-y0)*i/40;if(x>L&&x<R&&y>T&&y<B)n++}if(n){hit('MŨI TÊN XUYÊN CHỮ',nm,t);break}}
  if(e.k&&e.n>12&&e.a>.6){const f=c.getImageData(e.x0,e.y0,e.w,e.h).data;let cov=0,la=0,lb=0,nb=0;const F=[0,0,0],G=[0,0,0],df3=(p,j,m)=>Math.abs(p[j]-m[0])+Math.abs(p[j+1]-m[1])+Math.abs(p[j+2]-m[2]);
   for(let i=0;i<e.k.length;i++)if(!e.k[i]){const j=i*4;for(let v=0;v<3;v++){F[v]+=f[j+v];G[v]+=e.post[j+v]}lb+=lum(f,j);nb++}for(let v=0;v<3;v++){F[v]/=nb||1;G[v]/=nb||1}
   // bị che = nét đổi màu và chìm vào nền quanh nó; tối góc hay phủ màu nhẹ không tính
   for(let i=0;i<e.k.length;i++)if(e.k[i]){const j=i*4;la+=lum(f,j);if(df3(f,j,[e.post[j],e.post[j+1],e.post[j+2]])>120&&df3(f,j,F)<.45*df3(e.post,j,G))cov++}
   if(e.mx<60)hit('CHỮ KHÓ ĐỌC',nm,t,'gần như trùng màu nền');else if(cov/e.n>.12)hit('CHỮ BỊ CHE',nm,t,`${Math.round(100*cov/e.n)}% nét bị vật vẽ sau đè lên`);
   else if(nb&&e.a>.85){la/=e.n;lb/=nb;const R=v=>(Math.max(la,v)+.05)/(Math.min(la,v)+.05),r=Math.max(R(lb),R(e.lp));if(r<(ui?1.7:2.2))hit('CHỮ KHÓ ĐỌC',nm,t,`tương phản ${r.toFixed(1)}, nên trên 3`)}}}
 for(let i=0;i<seen.length;i++)for(let j=i+1;j<seen.length;j++){const p=seen[i],q=seen[j];if(p.a<.5||q.a<.5||p.word&&p.word===q.word)continue;const w=Math.min(p.b[2],q.b[2])-Math.max(p.b[0],q.b[0]),h=Math.min(p.b[3],q.b[3])-Math.max(p.b[1],q.b[1]);if(w<=0||h<=0)continue;const A=e=>(e.b[2]-e.b[0])*(e.b[3]-e.b[1]);if(p.s===q.s&&w*h>.8*A(p))continue;if(w*h>.1*Math.min(A(p),A(q)))hit('CHỮ ĐÈ CHỮ',`"${p.word?.w||p.s}" và "${q.word?.w||q.s}"`,t)}
};
for(let t=from;t<to;t+=step){seen=[];try{draw(t)}catch(e){hit('LỖI',e.message,t,(e.stack||'').split('\n').slice(0,3).join(' '));continue}
 if(ui)seen=seen.filter(e=>e.w>0&&e.h>0);
 seen=seen.filter(e=>!e.word);read(seen,t); // chữ của lời hát xét riêng ở dưới
 for(let i=0;i<marks.length;i++)for(let j=i+1;j<marks.length;j++){const p=marks[i],q=marks[j],w=Math.min(p.x+p.w,q.x+q.w)-Math.max(p.x,q.x),h=Math.min(p.y+p.h,q.y+q.h)-Math.max(p.y,q.y);if(p.name!==q.name&&w>0&&h>0&&w*h>.12*Math.min(p.w*p.h,q.w*q.h))hit('HÌNH CHỒNG',`${p.name} và ${q.name}`,t)}
 const known=marks.length+solids.length+seen3.length;shapes.n+=known;
 // cảnh tự vẽ mà không khai vật nào: máy không biết ở đó có gì (cảnh chỉ có chữ thì chữ đã được dò)
 if(!known&&!seen.some(e=>!e.cap)){const b=blind.at(-1);if(b&&t-b[1]<step*1.5)b[1]=t;else blind.push([t,t])}
 for(const p of marks)if(p.x<-p.w*.1||p.y<-p.h*.1||p.x+p.w>cw+p.w*.1||p.y+p.h>ch+p.h*.1)hit('HÌNH RA NGOÀI',p.name,t);
 // khối lồng vào nhau: so trong không gian thật, nên vật chỉ che nhau theo chiều sâu thì không báo
 if(solids.length<=30)for(let i=0;i<solids.length;i++)for(let j=i+1;j<solids.length;j++){const p=solids[i],q=solids[j];if(p.kind!==q.kind||p.a<.5||q.a<.5)continue;const vol=w=>(w[1]-w[0])*(w[3]-w[2])*(w[5]-w[4]);let v=1;for(const k of[0,2,4])v*=Math.max(0,Math.min(p.w[k+1],q.w[k+1])-Math.max(p.w[k],q.w[k]));const f=v/Math.min(vol(p.w),vol(q.w));if(f>.2&&f<.97)hit('VẬT LỒNG NHAU',`${p.kind} thứ ${i+1} và thứ ${j+1}`,t,`${Math.round(f*100)}% nằm trong nhau`)}
 const look=(k,b)=>{const w=Math.min(cw,b[2])-Math.max(0,b[0]),h=Math.min(ch,b[3])-Math.max(0,b[1]),A=Math.max(1,(b[2]-b[0])*(b[3]-b[1])),o=everIn.get(k)||{n:0,ok:false,t};o.n++;if(w>0&&h>0&&(w*h>A*.15||w*h>cw*ch*.02))o.ok=true;everIn.set(k,o)};
 solids.forEach((p,i)=>p.a>.5&&look(`${p.kind} thứ ${i+1}`,p.s));for(const p of seen3)look(p.name,p.s);
 if(bad.length){bad.length=0;hit('LỖI','nét vẽ có toạ độ không phải số (NaN)',t)}
 sc.drawImage(cv,0,0,small.width,small.height);const d=sc.getImageData(0,0,small.width,small.height).data,w=small.width,h=small.height;let g=0,mv=0;for(let y=0;y<h-1;y++)for(let x=0;x<w-1;x++){const i=(y*w+x)*4,l=k=>d[k]*.3+d[k+1]*.59+d[k+2]*.11;if(Math.abs(l(i)-l(i+4))+Math.abs(l(i)-l(i+w*4))>16)g++;if(last)mv+=Math.abs(l(i)-(last[i]*.3+last[i+1]*.59+last[i+2]*.11))}
 g/=w*h;mv/=w*h;keys.push([+t.toFixed(2),+(g*100).toFixed(1),+mv.toFixed(2)]);if(g<.0015&&t>.6&&t<D-.8)hit('KHUNG TRỐNG','gần như không có hình',t);
 if(last&&mv<.05){if(!still)stillAt=t-step;still+=step;if(still>=2.5)hit('ĐỨNG HÌNH','không có gì chuyển động',t,`từ giây ${stillAt.toFixed(1)}`)}else still=0;last=d}

 for(const[k,o]of everIn)if(!o.ok&&o.n*step>=1)hit('VẬT NGOÀI KHUNG',k,o.t,'được vẽ nhưng không lúc nào vào khung');
 for(const[s,v]of life){const n=s.split(/\s+/).length;if(n>=4&&v<n*.22+.4)hit('CHỮ QUÁ NHANH','"'+s+'"',0,`hiện ${v.toFixed(1)} giây cho ${n} chữ`)}
// từng chữ của lời hát có hiện đúng lúc không: chưa hát thì chưa có, hát rồi thì phải có
let sungN=0;const part=HH.sungWords().filter(w=>w.t>=from&&w.t+.22<=to);if(part.length){const kinds={},add=(k,w,note)=>(kinds[k]??={l:[],note}).l.push(w),box=e=>(e.b[2]-e.b[0])*(e.b[3]-e.b[1]),over=(p,q)=>Math.max(0,Math.min(p.b[2],q.b[2])-Math.max(p.b[0],q.b[0]))*Math.max(0,Math.min(p.b[3],q.b[3])-Math.max(p.b[1],q.b[1]));
 for(const w of part){sungN++;const at=q=>{seen=[];draw(cl(q,0,D-.01));return HH.said.has(w)};probe=false;if(!at(w.t+.1)){add('LỜI KHÔNG HIỆN',w,'hát rồi mà .1 giây sau chưa thấy chữ');continue}
  if(w.t>.4&&at(w.t-.25))add('LỜI HIỆN SỚM',w,'hiện trước khi hát hơn .25 giây');
  // rồi xét đúng một lúc: vừa hiện xong, người xem đang đọc (kiểu từng chữ một thì chữ sau có thể thay sớm hơn, nên lùi lại lúc nó còn). Sau đó nó thành cảnh, máy quay được bỏ lại
  const see=[.22,.16].find(q=>at(w.t+q))??.1;probe=true;only=w;at(w.t+see);only=null;const all=seen.filter((e,i)=>!seen.slice(i+1).some(q=>q.s===e.s&&over(e,q)>.8*box(e))),own=all.filter(e=>e.word===w),keep=new Map(found);found.clear();read(own,w.t);for(const p of own)for(const q of all)if(q.word!==w&&q.a>.5&&p.a>.5&&over(p,q)>.25*Math.min(box(p),box(q)))hit('CHỮ ĐÈ CHỮ','',w.t);
  if(!own.length){ // vẽ qua canvas phụ, đường nét, 3D: vẽ lại khung này mà bỏ chữ ra, chỗ khác nhau chính là chữ
   const A=c.getImageData(0,0,cw,ch).data;probe=false;window.SKIPWORD=w;draw(cl(w.t+see,0,D-.01));window.SKIPWORD=null;const B=c.getImageData(0,0,cw,ch).data,r=[];let n=0,edge=0;for(let i=0;i<A.length;i+=4){if(Math.abs(A[i]-B[i])+Math.abs(A[i+1]-B[i+1])+Math.abs(A[i+2]-B[i+2])<45)continue;n++;const p=i>>2,x=p%cw,y=p/cw|0;if(x<2||y<2||x>cw-3||y>ch-3)edge++;if(n%3===0){const a=lum(A,i)+.05,b=lum(B,i)+.05;r.push(a>b?a/b:b/a)}}
   r.sort((a,b)=>a-b);const m=r[r.length>>1]||1;if(n<cw*ch*.0006)hit('CHỮ KHÔNG THẤY','',w.t,'gọi word mà trên hình gần như không có gì');else{if(m<2.2)hit('CHỮ KHÓ ĐỌC','',w.t,`tương phản ${m.toFixed(1)}, nên trên 3`);if(edge>4)hit('CHỮ SÁT MÉP','',w.t)}}
  const got=[...found.values()];found.clear();for(const[k,f]of keep)found.set(k,f);for(const k of new Set(got.map(f=>f.kind)))add(k,w,got.find(f=>f.kind===k).note)}
 for(const[k,{l,note}]of Object.entries(kinds)){hit(k,'lời hát '+l.slice(0,6).map(w=>`"${w.w}" ${w.t.toFixed(1)}`).join(', ')+(l.length>6?` và ${l.length-6} chữ nữa`:''),l[0].t+.22,(note||'')+(l.length>1&&note?', chữ đầu tiên':''));found.get([...found.keys()].at(-1)).now=true}}
if(ui)for(const[k,f]of found)if(!f.now&&(f.kind==='CHỮ RA NGOÀI'||f.kind==='CHỮ SÁT MÉP')&&whole.has(f.who))found.delete(k);
probe=false;const sig=t=>{draw(t);return c.getImageData(0,0,cw,ch).data},differ=(a,b)=>{let n=0,m=0,x0=cw,y0=ch,x1=0,y1=0;for(let i=0;i<a.length;i++){const d=Math.abs(a[i]-b[i]);if(d>6){n++;const p=i>>2,x=p%cw,y=p/cw|0;m=Math.max(m,d);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}}return n>20&&`, lệch tới ${m}/255 trong khung x ${Math.round(x0*W/cw)}-${Math.round(x1*W/cw)}, y ${Math.round(y0*H/ch)}-${Math.round(y1*H/ch)}`}; // trình duyệt làm tròn màu lệch 1-2 bậc, không tính
try{for(const f of[.3,.7]){const a=sig(D*f);sig(D*.05);sig(D*.95);const d=differ(sig(D*f),a);if(d){hit('LỖI','cùng một giây nhưng vẽ ra hai hình khác nhau: có biến nhớ giữa các khung'+d,D*f);break}}}catch{}
const once=['LỖI','CHỮ QUÁ NHANH','KHUNG TRỐNG','ĐỨNG HÌNH','VẬT NGOÀI KHUNG'],res=[...found.values()].filter(f=>f.now||once.includes(f.kind)||(()=>{let r=1,m=1;for(let i=1;i<f.ts.length;i++){r=f.ts[i]-f.ts[i-1]<step*1.5?r+1:1;if(r>m){m=r;f.end=i}}if(m*step<.7)return false;f.ts=f.ts.slice((f.end??0)-m+1);return true})()).map(f=>({kind:f.kind,who:f.who,note:f.note||'',from:f.ts[0],to:f.ts.at(-1),n:f.ts.length,mid:f.ts[f.ts.length>>1]}));
return{res,keys,texts:life.size,sung:sungN,shapes:shapes.n,blind:blind.map(([a,b])=>[a,Math.min(to,b+step)])}};
