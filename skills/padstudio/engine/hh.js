// Bộ máy vẽ: mọi khung hình là hàm thuần của thời gian t (giây). Tra cách gọi trong references/nen/engine.md.
window.HH=(()=>{
const FM=window.FILM,T=window.TIMING.lines,D=window.TIMING.D,[W,H]=FM.size,U=Math.min(W,H)/1080,K=window.SCALE||1;
const cv=document.getElementById('cv');cv.width=Math.round(W*K);cv.height=Math.round(H*K);
const c=cv.getContext('2d',{willReadFrequently:!!window.CHECK});
{const p=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'shadowBlur');Object.defineProperty(c,'shadowBlur',{get(){return p.get.call(this)/K},set(v){p.set.call(this,v*K)}})}
// lúc nạp phim (three.js cần) thì được; trong lúc vẽ khung thì cấm
let drawing=false;const rand0=Math.random;Math.random=()=>{if(drawing)throw Error('Đừng dùng Math.random trong film(): hình sẽ nhấp nháy. Dùng rnd(số).');return rand0()};

// ---- thời gian và chuyển động
let t=0;const at=window.makeAt(T,D);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lp=(a,b,u)=>a+(b-a)*u;
const io=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,lin=u=>u,out=u=>1-Math.pow(1-u,3),smooth=u=>u*u*(3-2*u);
const back=u=>1+2.9*Math.pow(u-1,3)+1.9*Math.pow(u-1,2);
const seg=(a,b,e=io)=>{a=at(a);b=at(b);return e(cl((t-a)/Math.max(1e-6,b-a)))};
const win=(a,b,f=.4)=>{a=at(a);b=at(b);return seg(a,a+f)*(1-seg(b,b+f))};
const pop=(a,d=.4)=>{const u=cl((t-at(a))/d);return u<=0?0:back(u)};
const kick=(a,k=9)=>{const u=t-at(a);return u<0?0:Math.exp(-u*k)};
// lò xo: tới nơi rồi tự yên, không có điểm dừng gắt. d là số giây tới gần đích, nay 0 không nảy, .15 nhẹ, .3 rõ
const sp=(x,d=.5,nay=0)=>{if(x<=0)return 0;const w=2*Math.PI/Math.max(1e-3,d),z=1-cl(nay,0,.9);if(z>=1)return 1-Math.exp(-w*x)*(1+w*x);const q=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*x)*(Math.cos(q*x)+z*w/q*Math.sin(q*x))};
const spring=(a,d=.5,nay=0)=>sp(t-at(a),d,nay);
// nút bị nhấn: 0 lên 1 trong .08 giây, giữ tới mốc b, thả thì bật quá một chút rồi về 0
const press=(a,b=a)=>{a=at(a);b=Math.max(at(b),a+.12);return t<=a?0:smooth(cl((t-a)/.08))-sp(t-b,.3,.35)};
const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const fly=(p,q,u,lift=150)=>[lp(p[0],q[0],u),lp(p[1],q[1],u)-lift*U*Math.sin(Math.PI*cl(u))];

// ---- diễn: dùng cho nhân vật, máy quay, đồ vật, cả 2D lẫn 3D
// act({trạng thái đầu},[[mốc,giây,{đích},ease],...]) trả về hàm s(dt=0). Mỗi động tác đi tiếp từ chỗ đang đứng nên không bao giờ giật, kể cả khi động tác trước chưa xong
const tron=(v,b,u)=>Array.isArray(v)?v.map((x,i)=>tron(x,b[i],u)):lp(v,b,u);
const act=(first,moves)=>{const L={};for(const k in first)L[k]=[];for(const[m,d,to,e=smooth]of moves)for(const k in to){if(!L[k])throw Error(`act: "${k}" chưa có trong trạng thái đầu`);L[k].push([at(m),Math.max(1e-6,d),to[k],e])}for(const k in L)L[k].sort((p,q)=>p[0]-q[0]);
 return(dt=0)=>{const s=t+dt,r={};for(const k in first){let v=first[k];for(const[a,d,b,e]of L[k]){if(d>1e-5?s<=a:s<a-1e-6)break;const u=d<=1e-5?1:typeof e==='number'?sp(s-a,d,e):e(cl((s-a)/d));v=tron(v,b,u)}r[k]=v}return r}};
// tay chân hai khúc: từ gốc a với tới b, trả [gốc, khớp, đầu mút]; xa quá thì duỗi thẳng về phía b. side 1 hoặc -1: gập về phía nào
const bend=(a,b,l1,l2,side=1)=>{let x=b[0]-a[0],y=b[1]-a[1],d=Math.hypot(x,y)||1e-6;const far=(l1+l2)*.999,near=Math.abs(l1-l2)*1.001+1e-6,k=cl(d,near,far)/d;x*=k;y*=k;d*=k;const u=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-u*u))*side;return[a,[a[0]+x/d*u-y/d*h,a[1]+y/d*u+x/d*h],[a[0]+x,a[1]+y]]};
// hai bàn chân khi thân ở quãng đường x: [[x, độ nhấc],[x, độ nhấc]]; chân trụ đứng yên trên đất nên không trượt
const steps=(x,len,lift)=>[0,1].map(i=>{const p=x/(2*len)+i/2,n=Math.floor(p),f=p-n,w=k=>(k-i/2+.25)*2*len;if(f<.5)return[w(n),0];const u=(f-.5)*2;return[lp(w(n),w(n+1),smooth(u)),lift*Math.sin(Math.PI*u)]});
// 0 mở mắt, 1 nhắm; k khác nhau thì mỗi nhân vật chớp một lúc khác
const blink=(k=1)=>{const n=Math.floor(t/2.8+rnd(k)),u=(t-(n-rnd(k)+.15+.6*rnd(n*7+k))*2.8)/.17;return u>0&&u<1?Math.sin(Math.PI*u):0};
// độ mở miệng 0..1 của câu đang đọc, lấy từ độ to của giọng thật; không có giọng thì tính theo số tiếng. talk('id') chỉ nghe câu đó, talk('a','b') nhiều câu
const talk=(...ids)=>{for(const l of ids.length?ids:FM.lines.map(q=>q.id)){if(!T[l])throw Error(`talk: không có câu "${l}"`);const[a,b]=T[l];if(t<a||t>b)continue;const m=window.MOUTH?.[l];if(m){const x=(t-a)*30,i=Math.floor(x);return lp(+(m[i]??0),+(m[i+1]??0),x-i)/9}const n=(FM.lines.find(q=>q.id===l).text||'').split(/\s+/).filter(Boolean).length,u=(t-a)/(b-a)*n;if(n)return Math.sin(Math.PI*(u%1))*(.45+.55*rnd(Math.floor(u)+a))}return 0};

// ---- chất liệu tự tạo: nhiễu mềm, tranh vẽ sẵn theo điểm ảnh, gió, hạt giấy
const noise=(x,y=0,k=0)=>{const i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j),r=(p,q)=>rnd(p*57+q*131+k*977);return lp(lp(r(i,j),r(i+1,j),u),lp(r(i,j+1),r(i+1,j+1),u),v)};
const fbm=(x,y=0,k=0,n=5)=>{let s=0,m=.5,z=0;for(let o=0;o<n;o++){s+=m*noise(x,y,k+o);z+=m;x*=2.03;y*=2.03;m*=.5}return s/z};
// sheet(w,h,(u,v)=>[r,g,b,a]) vẽ một lần ngoài film(), rồi c.drawImage(tranh,x,y,rộng,cao)
const sheet=(w,h,f)=>{const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d'),d=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const q=f((i+.5)/w,(j+.5)/h,i,j),o=(j*w+i)*4;d.data[o]=q[0];d.data[o+1]=q[1];d.data[o+2]=q[2];d.data[o+3]=q[3]??255}x.putImageData(d,0,0);return k};
// shader(mã,{w,h}): vẽ từng điểm ảnh bằng card đồ hoạ, cho chất lỏng, khói, trường nhiễu. Mã GLSL có hàm vec4 draw(vec2 p), p là toạ độ của phim. Trả về hàm nhận các biến uniform, cho ra một canvas
const shader=(code,{w=W,h=H}={})=>{const o=document.createElement('canvas');o.width=Math.max(1,Math.round(w*K));o.height=Math.max(1,Math.round(h*K));const g=o.getContext('webgl2',{premultipliedAlpha:false,preserveDrawingBuffer:true,antialias:false});if(!g)throw Error('shader: máy này không có WebGL2');
 const head=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;out vec4 mau_;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+17.;a*=.5;}return v;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
#line 1
`,p=g.createProgram();for(const[ty,q]of[[g.VERTEX_SHADER,'#version 300 es\nvoid main(){gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0,1);}'],[g.FRAGMENT_SHADER,head+code+`\nvoid main(){mau_=draw(vec2(gl_FragCoord.x,${o.height}.-gl_FragCoord.y)/${K.toFixed(6)});}`]]){const x=g.createShader(ty);g.shaderSource(x,q);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error('shader: '+g.getShaderInfoLog(x));g.attachShader(p,x)}
 g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error('shader: '+g.getProgramInfoLog(p));g.useProgram(p);g.bindVertexArray(g.createVertexArray());g.viewport(0,0,o.width,o.height);
 const U_={},T_={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){const a=g.getActiveUniform(p,i),n=a.name.replace(/\[0\]$/,'');U_[n]={at:g.getUniformLocation(p,a.name),ty:a.type,n:a.size}}
 const len={[g.FLOAT]:1,[g.FLOAT_VEC2]:2,[g.FLOAT_VEC3]:3,[g.FLOAT_VEC4]:4};let unit=0;
 return(vals={})=>{for(const[n,q]of Object.entries(U_)){let v=vals[n];if(v===undefined)throw Error(`shader: chưa cho giá trị của "${n}"`);
   if(q.ty===g.SAMPLER_2D){const x=T_[n]??={i:unit++,t:g.createTexture()};g.activeTexture(g.TEXTURE0+x.i);g.bindTexture(g.TEXTURE_2D,x.t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,v);for(const k of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.uniform1i(q.at,x.i);continue}
   if(typeof v==='string')v=[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)/255);if(q.ty===g.INT||q.ty===g.BOOL){g.uniform1i(q.at,+v);continue}
   const k=len[q.ty];if(!k)throw Error(`shader: "${n}" phải là float, vec2-4, int hoặc sampler2D`);const f=new Float32Array(k*q.n),z=[v].flat(2);for(let i=0;i<Math.min(f.length,z.length);i++)f[i]=z[i];g[`uniform${k}fv`](q.at,f)}
  g.drawArrays(g.TRIANGLES,0,3);return o}};
const sway=(x=0,y=0,sp=1)=>Math.sin(t*1.25*sp-x*.006/U+y*.004/U)*.6+Math.sin(t*2.3*sp-x*.013/U)*.4;
// con trỏ chuột (đầu mũi tên ở x,y) hoặc ngón tay (chấm tròn, tâm ở x,y); nhan 0..1 lấy từ press()
const pointer=(x,y,{touch=0,nhan=0,a=1,size=1,col='#0f1720',edge='#ffffff'}={})=>{a=cl(a);if(a<.01||window.PLAIN)return;const k=U*size;c.save();c.globalAlpha*=a;c.translate(x,y);c.shadowColor='rgba(10,20,30,.35)';
 if(touch){const r=34*k*(1-.2*nhan);c.shadowBlur=16*k;c.shadowOffsetY=5*k;c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=rgba(col,.34+.22*cl(nhan));c.fill();c.shadowColor='transparent';c.lineWidth=4*k;c.strokeStyle=edge;c.stroke()}
 else{const z=1.75*k*(1-.14*nhan);c.scale(z,z);c.shadowBlur=9*k;c.shadowOffsetY=4*k;c.beginPath();[[0,0],[0,20.5],[5,16],[8.6,24],[12.3,22.4],[8.8,14.6],[15.4,14.6]].forEach(q=>c.lineTo(...q));c.closePath();c.lineJoin='round';c.lineWidth=3.4;c.strokeStyle=edge;c.stroke();c.shadowColor='transparent';c.fillStyle=col;c.fill()}c.restore()};
// một mảnh của ảnh chụp giao diện, vẽ đúng chỗ của nó trong ảnh (toạ độ là điểm ảnh của ảnh chụp). r bo góc; hinh() tự vẽ đường viền cho mảnh không phải ô chữ nhật
const piece=(ten,x,y,w,h,{r=0,hinh,a=1}={})=>{const i=typeof ten==='string'?window.IMG?.[ten]:ten;if(!i)throw Error(`piece: chưa có ảnh "${ten}", ghi tên vào "images" trong film.json`);if(a<.01)return;c.save();c.globalAlpha*=cl(a);if(r||hinh){c.beginPath();hinh?hinh():c.roundRect(x,y,w,h,r);c.clip()}c.drawImage(i,x,y,w,h,x,y,w,h);c.restore()};
// khung hình ở giây s của một đoạn video; ngoài hai đầu thì giữ khung đầu, khung cuối
const clip=(ten,s)=>{const q=window.CLIPS?.[ten];if(!q)throw Error(`clip: chưa có đoạn "${ten}", ghi tên vào "videos" trong film.json`);return s===undefined?{D:q.n/q.fps,fps:q.fps,w:q.img[0].naturalWidth,h:q.img[0].naturalHeight}:q.img[Math.max(0,Math.min(q.n-1,Math.floor(s*q.fps+1e-6)))]};
let gr=null;const grain=(a=.12,size=2)=>{gr??=sheet(256,256,(u,v,i,j)=>{const q=255*rnd(j*256+i*1.7+3);return[q,q,q]});const n=Math.floor(t*12),z=256*size*U,ax=rnd(n)*z,ay=rnd(n+99)*z;c.save();c.globalCompositeOperation='overlay';c.globalAlpha=a;for(let y=-ay;y<H;y+=z)for(let x=-ax;x<W;x+=z)c.drawImage(gr,x,y,z,z);c.restore()};

// ---- màu
const hex=q=>{if(Array.isArray(q))return q;if(q[0]!=='#')return q.split(',').map(Number);q=q.slice(1);if(q.length===3)q=[...q].map(x=>x+x).join('');return[0,2,4].map(i=>parseInt(q.slice(i,i+2),16))};
const rgba=(q,a=1)=>`rgba(${hex(q)},${a})`,mix=(p,q,u)=>{p=hex(p);q=hex(q);return'#'+p.map((x,i)=>Math.round(lp(x,q[i],cl(u))).toString(16).padStart(2,'0')).join('')};
const lighter=(q,u)=>mix(q,'#fff4e0',u),darker=(q,u)=>mix(q,'#0a0f1e',u);
const vg=(y0,y1,...s)=>{const g=c.createLinearGradient(0,y0,0,y1);s.forEach(([o,k])=>g.addColorStop(o,k));return g};
const hg=(x0,x1,...s)=>{const g=c.createLinearGradient(x0,0,x1,0);s.forEach(([o,k])=>g.addColorStop(o,k));return g};
const COL={amber:'#ffc857',mint:'#7ef0b2',ice:'#8ce2ff',rose:'#ff8fa3',coral:'#ffb080',violet:'#b9a5ff',white:'#ffffff'};

// ---- máy quay: x sang phải, y lên cao, z về phía người xem; đơn vị tự chọn
const FOC=1500*U;let C={x:0,y:3,d:10,gy:H*.72};const setC=(x,y,d,g)=>{C={x,y,d,gy:g*H};C.hy=C.gy-FOC/d*y};setC(0,3,10,.72);
// lướt liền qua các mốc [[mốc,a,b,...],...], trả về [a,b,...] lúc này, hoặc ở giây s: không dừng ở mốc giữa, không vọt quá mốc nào
const glide=(keys,s=t)=>{s=at(s);const k=keys.map(q=>[at(q[0]),...q.slice(1)]),m=k.length-1;for(let j=1;j<=m;j++)if(k[j][0]<k[j-1][0]-1e-6)throw Error(`glide: mốc "${keys[j][0]}" (${k[j][0].toFixed(2)} giây) đứng sau mốc "${keys[j-1][0]}" (${k[j-1][0].toFixed(2)} giây) nhưng lại sớm hơn, hình sẽ nhảy`);let i=0;while(i<m-1&&s>k[i+1][0])i++;const a=k[i],b=k[Math.min(i+1,m)],d=Math.max(1e-6,b[0]-a[0]),u=cl((s-a[0])/d),v=u*u,w=v*u,doc=(p,q,n)=>(q[n]-p[n])/Math.max(1e-6,q[0]-p[0]);
 // vận tốc ở mỗi mốc: hai bên cùng chiều thì lấy khoảng giữa, đổi chiều thì bằng 0
 const toc=(j,n)=>{if(!m)return 0;if(!j)return doc(k[0],k[1],n);if(j===m)return doc(k[m-1],k[m],n);const l=doc(k[j-1],k[j],n),r=doc(k[j],k[j+1],n);return l*r<=0?0:2*l*r/(l+r)};
 return a.slice(1).map((x,q)=>{const n=q+1;return x*(2*w-3*v+1)+toc(i,n)*d*(w-2*v+u)+b[n]*(3*v-2*w)+toc(Math.min(i+1,m),n)*d*(w-v)})};
const cam=keys=>{const k=(Array.isArray(keys[0])?keys:[[0,...keys]]).map(q=>[at(q[0]),...q.slice(1)]);let i=0;while(i<k.length-2&&t>k[i+1][0])i++;const a=k[i],b=k[Math.min(i+1,k.length-1)],u=smooth(cl((t-a[0])/Math.max(1e-6,b[0]-a[0])));
 setC(lp(a[1],b[1],u)+a[3]*.005*Math.sin(t*.5),lp(a[2],b[2],u),lp(a[3],b[3],u),lp(a[4],b[4],u));return C};
const P=(x,y,z=0)=>{const s=FOC/Math.max(.15,C.d-z);return[W/2+(x-C.x)*s,C.hy+(C.y-y)*s,s]};
const order=(a,f=x=>x)=>[...a].sort((p,q)=>Math.abs(f(q)-C.x)-Math.abs(f(p)-C.x));

// ---- nét cơ bản (toạ độ màn hình)
const bad=[],path=ps=>{c.beginPath();ps.forEach((p,i)=>{if(!(isFinite(p[0])&&isFinite(p[1])))bad.push(t);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])})};
const poly=(ps,f,st,w=2)=>{path(ps);c.closePath();if(f){c.fillStyle=f;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=w*U;c.stroke()}};
const cut=(ps,u)=>{if(u>=1)return ps;if(u<=0||ps.length<2)return[ps[0]];const L=[0];for(let i=1;i<ps.length;i++)L.push(L[i-1]+Math.hypot(ps[i][0]-ps[i-1][0],ps[i][1]-ps[i-1][1]));const m=L.at(-1)*u;let i=1;while(L[i]<m)i++;const v=(m-L[i-1])/Math.max(1e-6,L[i]-L[i-1]);return[...ps.slice(0,i),[lp(ps[i-1][0],ps[i][0],v),lp(ps[i-1][1],ps[i][1],v)]]};
const line=(ps,col,w=5,{u=1,a=1,glow=0,dash}={})=>{if(a<.01||u<=0)return;c.save();c.globalAlpha*=a;path(cut(ps,u));let sty;if(Array.isArray(col)&&typeof col[0]==='string'){const p=ps[0],q=ps.at(-1);sty=c.createLinearGradient(p[0],p[1],q[0],q[1]);col.forEach((k,i)=>sty.addColorStop(i/(col.length-1),k));col=col[col.length>>1]}c.strokeStyle=sty||rgba(col);c.lineWidth=w*U;if(dash)c.setLineDash(dash.map(x=>x*U));if(glow){c.shadowColor=rgba(col);c.shadowBlur=glow*U}c.stroke();if(glow){c.shadowBlur=0;c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=w*.35*U;c.stroke()}c.restore()};
const arrow=(p,q,col,w=7,{u=1,a=1,glow=0,head=4}={})=>{if(u<=.02||a<.01)return;const e=[lp(p[0],q[0],u),lp(p[1],q[1],u)];if(window.CHECK&&a*c.globalAlpha>.5)arrows.push([p[0]*K,p[1]*K,e[0]*K,e[1]*K]);const g=Math.atan2(q[1]-p[1],q[0]-p[0]),h=Math.min(head*w*U,Math.hypot(e[0]-p[0],e[1]-p[1])*.6),r=(k,s)=>[e[0]-k*Math.cos(g)+s*Math.sin(g),e[1]-k*Math.sin(g)-s*Math.cos(g)];
 line([p,r(h*.8,0)],col,w,{a,glow});c.save();c.globalAlpha*=a;if(glow){c.shadowColor=rgba(col);c.shadowBlur=glow*U}poly([e,r(h,h*.55),r(h,-h*.55)],rgba(col));c.restore()};
const bez=(p,m,q,n=28)=>Array.from({length:n+1},(_,i)=>{const u=i/n,v=1-u;return[v*v*p[0]+2*u*v*m[0]+u*u*q[0],v*v*p[1]+2*u*v*m[1]+u*u*q[1]]});
const wave=(p,q,amp,n,ph=0)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1]),x=(q[0]-p[0])/L,y=(q[1]-p[1])/L,N=Math.ceil(n*18);return Array.from({length:N+1},(_,i)=>{const u=i/N,s=amp*U*Math.sin(u*n*2*Math.PI-ph)*Math.min(1,u*8,(1-u)*8);return[lp(p[0],q[0],u)-y*s,lp(p[1],q[1],u)+x*s]})};
const blob=(x,y,r,col,a,ky=1)=>{if(a<.004||r<=0)return;c.save();c.translate(x,y);c.scale(1,ky);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,rgba(col,a));g.addColorStop(1,rgba(col,0));c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()};
const dot=(x,y,r,col,a=1)=>{if(a<.01||r<=0)return;c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=rgba(col,a);c.fill()};
const ring=(x,y,r,col,a=1,w=3,ky=1)=>{if(a<.01||r<=0)return;c.beginPath();c.ellipse(x,y,r,r*ky,0,0,7);c.strokeStyle=rgba(col,a);c.lineWidth=w*U;c.stroke()};
const flow=(ps,n,col,{sp=.3,size=5,a=1,jit=0,len=0,seed=0}={})=>{if(a<.01)return;for(let k=0;k<n;k++){const u=(rnd(k+seed)+t*sp*(.8+.4*rnd(k+seed+77)))%1,q=cut(ps,u).at(-1),o=(rnd(k+seed+33)-.5)*2*jit*U,f=a*Math.min(1,u*9,(1-u)*9),x=q[0]+o,y=q[1]+(rnd(k+seed+55)-.5)*2*jit*U;if(len){const p=cut(ps,Math.max(0,u-len)).at(-1);line([[p[0]+o,p[1]+y-q[1]],[x,y]],col,size*.7,{a:f})}else dot(x,y,size*U*(.7+.6*rnd(k+seed+99)),col,f)}};
const cell=(x,y,w,h,{a=1,u=1,col=COL.ice,fill=.28,r=16,lw=5}={})=>{if(a<.01)return;const k=lp(.75,1,u);c.save();c.translate(x+w/2,y+h/2);c.scale(k,k);c.globalAlpha*=a;c.beginPath();c.roundRect(-w/2,-h/2,w,h,r*U);c.fillStyle=rgba(col,fill);c.fill();c.shadowColor=rgba(col);c.shadowBlur=22*U;c.strokeStyle=rgba(lighter(col,.7));c.lineWidth=lw*U;c.stroke();c.restore()};

// ---- phông nền
const SKY={dusk:{sky:['#050f1c','#0d3047','#2f6f7f'],glow:'#f4a070',cloud:['#5e8ca0','#081626'],hill:['#1c5565','#0f3c4e'],ground:['#1f5262','#0e3042','#050f1b'],wet:1},
 day:{sky:['#2f7fd0','#7fbdee','#dff1fa'],glow:'#fff3d0',cloud:['#ffffff','#c4dcf0'],hill:['#8fc0b4','#5f9f86'],ground:['#86b878','#4c8a5c','#28563f']},
 dawn:{sky:['#1d1c44','#8a4a72','#ffb27a'],glow:'#ffe0a0',cloud:['#ffb79a','#4a2a5a'],hill:['#7a4468','#4a2c54'],ground:['#5e3a5c','#33233f','#150f22'],wet:1},
 space:{sky:['#03040c','#070b1e','#0d1430'],glow:'#5a5cff',star:1},
 lab:{sky:['#0c1420','#16263a','#22394f'],glow:'#7fc4ff',ground:['#33506a','#1b2d40','#0b1420'],wet:1},
 sea:{sky:['#0f86a8','#07527a','#04233f'],glow:'#a8f4ff',star:0,ground:['#0d4564','#06263f','#030f1e']},
 board:{sky:['#10151f','#0e131c','#0a0e15'],grid:'#8fb4ff'},
 paper:{sky:['#fbf6ea','#f6efdf','#efe5d0'],grid:'#6a5a3c',light:1}};
let light=false;
const backdrop=(name='dusk',o={})=>{const q={...(typeof name==='string'?SKY[name]:name),...o};light=!!q.light;const flat=!q.ground,hy=flat?H:C.hy,s=q.sky;
 c.fillStyle=vg(0,flat?H:Math.max(hy,60)+H*.12,[0,s[0]],[.55,s[1]],[1,s[2]]);c.fillRect(0,0,W,H);
 if(q.glow)blob(W/2-C.x*12*U,flat?H*.45:hy+90*U,Math.max(W,H)*(flat?.6:.42),q.glow,q.glowA??(flat?.16:.34),flat?.8:.42);
 if(q.star)for(let i=0;i<170;i++)dot((rnd(i)*W*1.1-C.x*3*(1+rnd(i+5))+W*4)%(W*1.1),rnd(i+300)*(flat?H:hy),U*(.7+2*rnd(i+600)**4),'#e8efff',.25+.6*rnd(i+900)*(.7+.3*Math.sin(t*(1+rnd(i))+i)));
 if(q.cloud)for(let i=0;i<9;i++)blob(rnd(i)*W*1.2-W*.1+Math.sin(t*.12+i)*40*U-C.x*14*U,(.03+rnd(i+20)*.16)*H*(hy/H+.25),(300+rnd(i+40)*220)*W/1080*(W>H?.75:1),q.cloud[i%2?0:1],(i%2?.13:.5)*(q.cloudA??1),.42);
 if(q.grid){const g=90*U;c.strokeStyle=rgba(q.grid,.07);c.lineWidth=1.5*U;c.beginPath();for(let x=(W/2)%g;x<W;x+=g){c.moveTo(x,0);c.lineTo(x,H)}for(let y=(H/2)%g;y<H;y+=g){c.moveTo(0,y);c.lineTo(W,y)}c.stroke()}
 if(flat)return;const gy=hy+FOC/(C.d+16)*C.y;
 if(q.hill)for(let k=0;k<2;k++){c.beginPath();c.moveTo(0,gy+4);for(let x=0;x<=W+20;x+=20){const v=x/U*.004+k*3+C.x*(.05+k*.05);c.lineTo(x,gy-(70-k*34)*U*(1+.5*Math.sin(v*1.7)+.35*Math.sin(v*3.9+k)))}c.lineTo(W,gy+4);c.fillStyle=q.hill[k];c.fill()}
 c.fillStyle=vg(gy,H,[0,q.ground[0]],[.25,q.ground[1]],[1,q.ground[2]]);c.fillRect(0,gy,W,H-gy);if(q.glow)blob(W/2,gy+60*U,W*.76,q.glow,.16,.28)};
const ripples=(col='#050f1b',a=.22)=>{c.fillStyle=rgba(col,a);for(let k=0;k<16;k++)c.fillRect(0,C.gy+(14+k*k*2.4+Math.sin(t*2+k)*2)*U,W,(2+k*.35)*U)};
const vignette=(a=.62)=>{const r=Math.hypot(W,H)/2,v=c.createRadialGradient(W/2,H/2,r*.56,W/2,H/2,r*1.13);v.addColorStop(0,'rgba(2,8,16,0)');v.addColorStop(1,`rgba(2,8,16,${a})`);c.fillStyle=v;c.fillRect(0,0,W,H)};
const rain=(a=1,{n=130,len=46,w=1.6,al=.26,sp=1.15,seed=1,col='#bee4f0'}={})=>{if(a<.01)return;c.strokeStyle=rgba(col,al*a);c.lineWidth=w*U;c.beginPath();for(let i=0;i<n;i++){const x=rnd(i+seed)*W*1.17-W*.08,y=((rnd(i+seed+500)+t*sp*(.8+.4*rnd(i+seed+900)))%1)*H*1.12-H*.08;c.moveTo(x,y);c.lineTo(x-len*.1*U,y+len*U)}c.stroke()};
const dust=(n=40,col='#ffffff',a=.4,{vx=.01,vy=-.02,size=3,seed=0}={})=>{for(let k=0;k<n;k++){const f=(v,s)=>(((rnd(k+s+seed)+t*v*(.5+rnd(k+s+9)))%1)+1)%1;dot((f(vx,11)*1.1-.05)*W+Math.sin(t*.6+k)*14*U,(f(vy,47)*1.1-.05)*H,size*U*(.4+rnd(k+71)),col,a*(.4+.6*rnd(k+91)))}};
const shaft=(ps,col='#ffe2aa',a=.2)=>{if(a<.005)return;const y=ps.map(p=>p[1]),y0=Math.min(...y),y1=Math.max(...y);c.save();c.globalCompositeOperation='lighter';poly(ps,vg(y0,y1,[0,rgba(col,0)],[.35,rgba(col,a*.65)],[1,rgba(col,a)]));c.restore()};

// ---- khối có ánh sáng và chất liệu (toạ độ thế giới)
// mỗi khối tự ghi lại chỗ của nó để `check` dò vật lồng vào nhau và vật không bao giờ vào khung
const solids=[],arrows=[];const solid=(kind,x0,x1,y0,y1,z0,z1,a)=>{if(!window.CHECK)return;const ps=[P(x0,y0,z1),P(x1,y1,z1)];solids.push({kind,w:[x0,x1,y0,y1,z0,z1],a:a*c.globalAlpha,s:[Math.min(ps[0][0],ps[1][0])*K,Math.min(ps[0][1],ps[1][1])*K,Math.max(ps[0][0],ps[1][0])*K,Math.max(ps[0][1],ps[1][1])*K]})};
const MAT={brick:{top:['#e9a176','#ffd0a0'],front:['#e58a5b','#c9653f','#8c3d2c'],side:['#8f4030','#4c2021'],unit:1},stone:{col:'#8d9aa8'},wood:{col:'#c08a52'},metal:{col:'#9fb2c6'},soil:{col:'#7a5236'},ice:{col:'#a8dcf2'},plain:{col:'#5f8fd0'}};
const TEX={brick(x0,x1,y,h,X,Y,sd,k3){k3/=3;const u=x1-x0,j=rgba('#3c1414',.34);for(let r=0;r<h/k3;r++){const y0=Y(y+r*k3),y1=Y(y+(r+1)*k3),off=r%2?.25:0;for(let k=-1;k<Math.ceil(u*2)+1;k++){const a=X(x0+k*.5+off),b=X(x0+(k+1)*.5+off),v=rnd(sd*91+r*13+k*7);c.fillStyle=v>.5?rgba('#ffcea0',(v-.5)*.24):rgba('#461412',(.5-v)*.34);c.fillRect(a+2*U,y1+2*U,b-a-4*U,y0-y1-4*U);c.fillStyle=j;c.fillRect(b-1.5*U,y1,3*U,y0-y1)}c.fillStyle=j;c.fillRect(X(x0),y1-1.5*U,X(x1)-X(x0),3*U)}},
 stone(x0,x1,y,h,X,Y,sd){for(let r=0;r<h*2;r++){const y0=Y(y+r/2),y1=Y(y+(r+1)/2);for(let k=-1;k<(x1-x0)/.8+1;k++){const a=X(x0+k*.8+(r%2?.37:0)),b=X(x0+(k+1)*.8+(r%2?.37:0)),v=rnd(sd*17+r*31+k*5);c.beginPath();c.roundRect(a+3*U,y1+3*U,b-a-6*U,y0-y1-6*U,9*U);c.fillStyle=v>.5?rgba('#ffffff',(v-.5)*.24):rgba('#101828',(.5-v)*.36);c.fill()}}},
 wood(x0,x1,y,h,X,Y,sd){c.strokeStyle=rgba('#3a1c08',.3);c.lineWidth=2.2*U;for(let k=0;k<h*9;k++){const v=y+(k+.5)/9;c.beginPath();for(let i=0;i<=20;i++){const x=lp(x0,x1,i/20);c.lineTo(X(x),Y(v+.03*Math.sin(x*2.1+k*.7+sd)+.012*Math.sin(x*7+k)))}c.stroke()}},
 metal(x0,x1,y,h,X,Y){const a=X(x0),b=X(x1);c.fillStyle=hg(a,b,[0,'rgba(255,255,255,.05)'],[.22,'rgba(255,255,255,.55)'],[.34,'rgba(255,255,255,.08)'],[.7,'rgba(10,20,40,.22)'],[1,'rgba(255,255,255,.14)']);c.fillRect(a,Y(y+h),b-a,Y(y)-Y(y+h))},
 soil(x0,x1,y,h,X,Y,sd){for(let k=0;k<(x1-x0)*h*14;k++){const p=[X(lp(x0,x1,rnd(k+sd))),Y(y+h*rnd(k+sd+400))];dot(p[0],p[1],(2+7*rnd(k+sd+800)**2)*U,rnd(k+sd+60)>.5?'#ffdcae':'#1e0f08',.22)}},
 ice(x0,x1,y,h,X,Y,sd){c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2*U;for(let k=0;k<4*(x1-x0);k++){const x=lp(x0,x1,rnd(k+sd)),v=y+h*rnd(k+sd+9);c.beginPath();c.moveTo(X(x),Y(v));c.lineTo(X(x+.3*(rnd(k+3)-.3)),Y(v+.35));c.lineTo(X(x+.5*(rnd(k+7)-.3)),Y(v+.5));c.stroke()}}};
const box=(x0,x1,h,{y=0,z=0,dp=1.6,mat='plain',col,lit=1,a=1,seed,shadow=y===0,rim=1,unit=1,wet=0}={})=>{if(h<=0||a<.01)return;solid('khối '+mat,x0,x1,y,y+h,z-dp,z,a);const m=MAT[mat],k=col||m.col,top=!col&&m.top||[lighter(k,.3),lighter(k,.55)],fr=!col&&m.front||[lighter(k,.14),k,darker(k,.42)],sd=!col&&m.side||[darker(k,.36),darker(k,.68)];
 const Z=z-dp,p=P(x0,y,z),q=P(x1,y,z),e=P(x1,y+h,z),d=P(x0,y+h,z),A=P(x0,y,Z),B=P(x1,y,Z),E=P(x1,y+h,Z),G=P(x0,y+h,Z),sh=ps=>{if(lit<.995)poly(ps,rgba('#05111f',(1-lit)*.8))};
 c.save();c.globalAlpha*=a;if(shadow)blob((p[0]+q[0])/2,p[1]+6*U,(q[0]-p[0])*.95,'#02080f',.55,.16);
 const f=(ps,g)=>{poly(ps,vg(Math.min(ps[2][1],ps[3][1]),Math.max(ps[0][1],ps[1][1])+1,[0,g[0]],[1,g[1]]));sh(ps)};
 if(x1<C.x)f([q,B,E,e],sd);if(x0>C.x)f([p,A,G,d],sd);if(C.y>y+h)f([d,e,E,G],[top[0],top[1]]);else if(C.y<y)f([p,q,B,A],[sd[1],sd[0]]);if(wet&&C.y>y+h)poly([d,e,E,G],rgba('#1068a8',.86*wet));
 const F4=[p,q,e,d];poly(F4,vg(d[1],p[1],[0,fr[0]],[.5,fr[1]],[1,fr[2]]));c.save();poly(F4);c.clip();const X=x=>P(x,y,z)[0],Y=v=>P(x0,v,z)[1];TEX[mat]?.(x0,x1,y,h,X,Y,seed??Math.round(x0*7),unit);
 if(m.unit)for(let u=unit;u<h-.02;u+=unit){const v=Y(y+u);c.fillStyle=rgba('#300e10',.75);c.fillRect(d[0],v-3.5*U,e[0]-d[0],7*U);c.fillStyle=rgba('#ffd6aa',.4);c.fillRect(d[0],v+4*U,e[0]-d[0],2.5*U)}
 c.fillStyle=hg(d[0],e[0],[0,rgba('#ffe8c8',.24)],[.3,rgba('#ffe8c8',0)],[1,rgba('#14060e',.34)]);c.fillRect(d[0],d[1],e[0]-d[0],p[1]-d[1]);c.restore();sh(F4);if(rim)line([d,e],'#ffecce',3,{a:.85*lit*rim});c.restore()};
const reflect=(x0,x1,h,col='#c86442',a=.34)=>{const p=P(x0,0),q=P(x1,0),k=h*p[2]*.8;c.fillStyle=vg(p[1],p[1]+k,[0,rgba(col,a)],[1,rgba(col,0)]);c.fillRect(p[0],p[1],q[0]-p[0],k)};
const ball=(x,y,r,col,{z=0,lit=1,glow=0,a=1,rim=.35,shadow=0,lx=-.38,ly=-.42}={})=>{if(a<.01||r<=0)return;solid('quả cầu',x-r,x+r,y-r,y+r,z-r,z+r,a);const p=P(x,y,z),R=r*p[2];c.save();c.globalAlpha*=a;if(shadow){const g=P(x,0,z);blob(g[0],g[1]+4*U,R*1.3,'#02080f',.6*shadow,.2)}if(glow)blob(p[0],p[1],R*2.6,col,glow);
 const g=c.createRadialGradient(p[0]+lx*R,p[1]+ly*R,R*.04,p[0]+lx*R*.4,p[1]+ly*R*.4,R*1.25);g.addColorStop(0,rgba(lighter(col,.8*lit)));g.addColorStop(.28,rgba(lighter(col,.12)));g.addColorStop(.62,rgba(darker(col,.25+(1-lit)*.4)));g.addColorStop(1,rgba(darker(col,.78)));
 c.beginPath();c.arc(p[0],p[1],R,0,7);c.fillStyle=g;c.fill();if(rim){c.clip();const q=c.createRadialGradient(p[0]+lx*R*.5,p[1]+ly*R*.5,R*.9,p[0]+lx*R*.5,p[1]+ly*R*.5,R*1.34);q.addColorStop(0,rgba(lighter(col,.6),0));q.addColorStop(1,rgba(lighter(col,.6),rim));c.fillStyle=q;c.fillRect(p[0]-R,p[1]-R,2*R,2*R)}c.restore();return p};
const cyl=(x,r,h,col,{y=0,z=0,a=1,lit=1,glass=0,shadow=y===0}={})=>{if(h<=0||a<.01)return;solid('khối trụ',x-r,x+r,y,y+h,z-r,z+r,a);col=mix(col,'#05111f',(1-lit)*.7);const p=P(x,y,z),q=P(x,y+h,z),R=r*p[2],k=v=>cl((C.y-v)/C.d,-.5,.5),kb=k(y),kt=k(y+h);c.save();c.globalAlpha*=a;if(shadow)blob(p[0],p[1]+4*U,R*1.8,'#02080f',.5,.2);
 const g=glass?hg(p[0]-R,p[0]+R,[0,rgba(col,.55)],[.14,rgba('#ffffff',.4)],[.24,rgba(col,.12)],[.8,rgba(col,.12)],[1,rgba(col,.5)]):hg(p[0]-R,p[0]+R,[0,rgba(darker(col,.45))],[.25,rgba(lighter(col,.35))],[.5,rgba(col)],[1,rgba(darker(col,.62))]);
 c.beginPath();c.ellipse(p[0],p[1],R,R*Math.abs(kb),0,0,Math.PI);c.lineTo(q[0]-R,q[1]);c.ellipse(q[0],q[1],R,R*Math.abs(kt),0,Math.PI,0,glass||kt<0?true:false);c.closePath();c.fillStyle=g;c.fill();
 if(kt>0){c.beginPath();c.ellipse(q[0],q[1],R,R*kt,0,0,7);c.fillStyle=glass?rgba(col,.16):rgba(lighter(col,.42));c.fill()}if(glass||kt>0){c.strokeStyle=rgba('#ffffff',glass?.65:.5);c.lineWidth=3*U;c.beginPath();c.ellipse(q[0],q[1],R,R*Math.abs(kt),0,0,7);c.stroke()}
 c.restore();return q};
// nước trong khoảng x0..x1, mặt nước ở độ cao lev; bed: đáy từ trái sang phải [[x,y],...]
const water=(x0,x1,lev,{bed,dp=1.6,rough=1,col='#2092d8',seed=0,back=1}={})=>{bed=bed||[[x0,0],[x1,0]];if(lev<=Math.min(...bed.map(b=>b[1]))+.015)return;const wv=(x,k)=>(.013*Math.sin(3.1*x+2.3*t+k)+.009*Math.sin(7.3*x-3.4*t+k*2))*rough,fr=[],bk=[],n=Math.max(8,Math.ceil((x1-x0)*8)),L=x1-x0;
 for(let i=0;i<=n;i++){const x=lp(x0,x1,i/n);fr.push(P(x,lev+wv(x,0)));bk.push(P(x,lev+wv(x,2),-dp))}
 const ps=[...fr,...[...bed].reverse().map(b=>P(b[0],b[1]))],yt=P(0,lev)[1],yb=P(0,Math.min(...bed.map(b=>b[1])))[1],hi=mix(col,'#8cffff',.5),lo=mix(col,'#04184e',.55);
 poly(ps,vg(yt,yb,[0,rgba(hi,.8)],[.35,rgba(col,.86)],[1,rgba(lo,.92)]));c.save();c.clip();c.globalCompositeOperation='lighter';
 for(let k=0;k<Math.ceil(L*2.4);k++){const x=x0+((rnd(k+seed)*L+t*.12*(k%2?1:-1))%L+L)%L,u=P(x,lev),v=P(x-.5,Math.min(...bed.map(b=>b[1])));poly([u,[u[0]+34*U,u[1]],[v[0]+90*U,v[1]],v],vg(yt,yb,[0,rgba(COL.ice,.2)],[1,rgba(COL.ice,0)]))}
 for(let k=0;k<Math.ceil(L*5);k++){const u=(rnd(k+70)+t*.16*(.6+rnd(k)))%1,b=P(x0+rnd(k+33)*L+.03*Math.sin(t*3+k),u*lev);ring(b[0],b[1],(2+rnd(k+5)*4)*U,'#e1faff',.38*(1-u*.4),1.6)}c.restore();
 if(C.y>lev){const top=[...fr,...bk.reverse()];poly(top,vg(top.at(-1)[1],fr[0][1]+8*U,[0,rgba(mix(col,'#a0e4ee',.55),.93)],[1,'rgba(186,242,255,.95)']));c.save();c.clip();for(let k=0;k<L*4;k++){const z=-rnd(k+seed)*dp,x=x0+((rnd(k+12)+t*.05)%1)*L;line([P(x,lev,z),P(x+.22+rnd(k)*.2,lev,z)],'#ffffff',2,{a:.35+.3*Math.sin(t*3+k)})}c.restore()}
 line(fr,'#ecfdff',4,{a:.95})};

// ---- chữ, số, công thức. size tính theo khung có cạnh ngắn 1080. Hỗ trợ x^2, x_{12}
const FONT=f=>{if(f&&!FM.fonts?.[f])throw Error(`Chưa có phông "${f}". Có: ${Object.keys(FM.fonts||{}).join(', ')||'chưa có phông nào'}. Tải bằng lệnh: font <phim> "${f}"`);const q=FM.font&&(FM.fonts?.[FM.font]?`"${FM.font}",`:'Rieng,');return(f?`"${f}",`:'')+(q||'')+'Manrope,"Segoe UI","Noto Sans",system-ui,sans-serif'};
const runs=(s,z)=>{const r=[],re=/([\^_])(\{[^}]*\}|.)/gu;let i=0,m;while(m=re.exec(s)){if(m.index>i)r.push([s.slice(i,m.index),z,0]);r.push([m[2].replace(/^\{|\}$/g,''),z*.62,m[1]==='^'?-.36*z:.22*z]);i=re.lastIndex}if(i<s.length)r.push([s.slice(i),z,0]);return r};
const setF=(z,w,f)=>{c.font=`${w} ${z}px ${FONT(f)}`},parts=(s,z,w,raw,f)=>(raw?[[String(s),z,0]]:runs(String(s),z)).map(r=>{setF(r[1],w,f);return[...r,c.measureText(r[0]).width]});
const width=(s,size,w=800,font)=>parts(s,size*U,w,0,font).reduce((a,r)=>a+r[3],0);
const txt=(s,x,y,size,col='#ffffff',{a=1,glow=0,w=800,align='center',raw=0,halo,font}={})=>{if(window.COVER)return 0;a*=c.globalAlpha;if(a<.01||size<=0)return 0;const ps=parts(s,size*U,w,raw,font),L=ps.reduce((q,r)=>q+r[3],0);let q=align==='center'?x-L/2:align==='right'?x-L:x;
 c.save();c.globalAlpha=cl(a);c.textAlign='left';c.textBaseline='middle';c.shadowColor=glow?rgba(col,.8):halo?rgba(halo,.9):light?'rgba(255,252,244,.9)':'rgba(3,12,22,.85)';c.shadowBlur=(glow||(halo===0||(FM.ui&&!halo)?0:22))*U;c.fillStyle=rgba(col);for(const r of ps){setF(r[1],w,font);c.fillText(r[0],q,y+r[2]);q+=r[3]}c.restore();return L};
const wrap=(s,x,y,size,col,maxW,o={})=>{// chữ Trung, Nhật ngắt được ở mọi chữ; Thái, Lào, Khmer, Miến không có dấu cách nên phải tách từ
 const w=o.w||800,cjk=/[\u3040-\u30ff\u4e00-\u9fff]/.test(s),sea=/[\u0e00-\u0eff\u1000-\u109f\u1780-\u17ff]/.test(s),split=max=>{const L=[];let q='';for(const k of cjk?[...s]:sea?[...new Intl.Segmenter(undefined,{granularity:'word'}).segment(s)].map(x=>x.segment):s.split(/\s+/)){const n=q?q+(cjk||sea?'':' ')+k:k;if(q&&width(n,size,w,o.font)>max){L.push(q);q=k}else q=n}if(q)L.push(q);return L};
 let L=split(maxW);if(o.even!==0&&L.length>1&&L.length<5)for(let k=.95;k>.5;k-=.05){const m=split(maxW*k);if(m.length>L.length)break;L=m} // các dòng dài gần bằng nhau, không rớt một chữ xuống dòng cuối
 const h=size*1.28*U;L.forEach((r,i)=>txt(r,x,y+(i-(L.length-1)/2)*h,size,col,{...o,raw:1}));return L.length*h};
// lời đọc hiện tại thành phụ đề, hữu ích khi phim không có giọng
const caption=(y=H*(H>W*1.2?.84:.9),size=44,col='#ffffff',o={})=>{window.CAPTIONED=true;for(const l of FM.lines){if(!(l.show||l.text))continue;const[a,b]=T[l.id],k=seg(a-.1,a+.2)*(1-seg(b+.15,b+.4));if(k>.01){window.INCAPTION=true;wrap(l.show||l.text.replace(/\s*\[[^\]]*\]/g,''),W/2,y,size,col,W*.84,{w:700,...o,a:k*(o.a??1)});window.INCAPTION=false}}};
// hàng công thức: mỗi phần {s,col,at,from:[x,y],dur}; có from thì bay từ vật nó đại diện vào đúng chỗ
const eq=(ps,x,y,size,{gap=.22,a=1,glow=16,w=800,lift=150,font}={})=>{const L=ps.map(p=>width(p.s,size,w,font)),g=gap*size*U;let q=x-(L.reduce((m,n)=>m+n,0)+g*(ps.length-1))/2;return ps.map((p,i)=>{const X=q+L[i]/2;q+=L[i]+g;const t0=at(p.at??0),d=p.dur??.85,u=seg(t0,t0+d),k=p.from?fly(p.from,[X,y],u,lift):[X,y];txt(p.s,k[0],k[1],size*(p.from?lp(.8,1,u):lp(.7,1,pop(t0,.35))),p.col||'#ffffff',{a:a*seg(t0,t0+.3),glow:p.col?glow:0,w,font});return[X,y]})};
const axes=(x,y,w,h,[a0,a1],[b0,b1],{u=1,col=light?'#4a4436':'#c8d8ea',xl='',yl='',tx=[],ty=[],size=34}={})=>{const m=(p,q)=>[x+(p-a0)/(a1-a0)*w,y-(q-b0)/(b1-b0)*h];arrow([x,y],[x+w*1.04,y],col,4,{u});arrow([x,y],[x,y-h*1.06],col,4,{u});for(const p of tx){const q=m(p,b0);line([[q[0],y],[q[0],y+12*U]],col,3,{a:u});txt(p,q[0],y+40*U,size,col,{a:u,w:600})}for(const p of ty){const q=m(a0,p);line([[x-12*U,q[1]],[x,q[1]]],col,3,{a:u});txt(p,x-22*U,q[1],size,col,{a:u,w:600,align:'right'})}if(xl)txt(xl,x+w,y+(tx.length?88:46)*U,size,col,{a:u,align:'right'});if(yl)txt(yl,x,y-h*1.06-34*U,size,col,{a:u,align:'center'});return m};
const plot=(m,f,a,b,col,{u=1,w=7,glow=14,fill=0,n=120}={})=>{if(u<=0)return m(a,f(a));const q=lp(a,b,u),ps=Array.from({length:n+1},(_,i)=>{const x=lp(a,q,i/n);return m(x,f(x))});if(fill){const z=m(a,0)[1];poly([...ps,[ps.at(-1)[0],z],[ps[0][0],z]],rgba(col,fill))}line(ps,col,w,{glow});return ps.at(-1)};

// ---- âm thanh khai báo ngay trong film.js, cùng mốc với hình
const cues=[];const snd=(s,a,o={})=>{cues.push({s,...o,at:at(a),...(o.to!==undefined?{to:at(o.to)}:{}),...(o.env?{env:o.env.map(([x,v])=>[at(x),v])}:{})})};
// nhạc nền theo không khí phim, hoặc một tệp nhạc; nhạc cụ thật chơi vài nốt khớp với hình: play('harp','C5 E5 G5','mo$')
const music=(mood,o={})=>{const{from=0,...q}=o;snd('@music',from,{to:'end',...q,mood});const s=cues.at(-1);s.to=Math.min(s.to,D);const file=/\.\w{2,4}$/.test(mood),heard=file&&window.SONGS?.[mood],skip=o.skip||0;if(heard)tunes.push({a:s.at,z:s.to,skip,q:heard});if(heard&&!o.bpm){let l=heard.beats,truoc=tunes.find(q=>q.q===heard&&q.a<s.at&&Math.abs(q.z-s.at)<.3),ke=x=>l.findIndex(y=>y>=x-.01),j=ke(skip),noi=truoc&&j>=0&&(j-ke(s.at-truoc.a+truoc.skip))%4===0,i=noi?j:l.findIndex((x,k)=>k%4===0&&x>=skip-.05);songs.push({a:s.at,z:s.to,ts:(i<0?[]:l.slice(i)).map(x=>s.at+Math.max(0,x-skip)).filter(x=>x<=s.to)});songs.sort((p,q)=>p.a-q.a);beats=songs.flatMap((p,i)=>p.ts.filter(x=>x<(songs[i+1]?.a??Infinity)-.01));return}const bpm=o.bpm||window.MOOD_BPM[mood];if(!bpm||!(s.to>s.at))return;
 if(file)songs.push({a:s.at,z:s.to,ts:Array.from({length:Math.max(0,Math.floor((s.to-s.at-(o.first||0))*bpm/60)+1)},(_,i)=>s.at+(o.first||0)+i*60/bpm)});
 else{const g=window.musicGrid({from:s.at,to:s.to,speech:window.SPEECH,bpm,ring:o.ring});songs.push({a:s.at,z:s.to,ts:Array.from({length:g.bars*4+1},(_,i)=>s.at+i*g.beat)})}
 songs.sort((p,q)=>p.a-q.a);beats=songs.flatMap((p,i)=>p.ts.filter(x=>x<(songs[i+1]?.a??Infinity)-.01))};
// phách của nhạc: beatAt(n) là giây của phách thứ n (đếm từ 0), beatNow() là đang ở phách nào (có phần lẻ), pulse(4) nhấn 1 rồi tắt ở đầu mỗi 4 phách
const songs=[];let beats=[];const needBeats=()=>{if(!beats.length)throw Error('Chưa biết nhịp: gọi music(tên) ở ngoài film() trước; nhạc riêng thì thêm nhịp, ví dụ music("nhac.mp3",{bpm:120,first:.2})')};
const beatAt=n=>{needBeats();const L=beats.length-1;if(n<=0)return beats[0];if(n>=L)return beats[L];const i=Math.floor(n);return lp(beats[i],beats[i+1],n-i)};
const beatNow=()=>{needBeats();let a=0,b=beats.length-1;if(t<beats[0])return -1;if(t>=beats[b])return b;while(b-a>1){const m=(a+b)>>1;beats[m]<=t+1e-6?a=m:b=m}return a+cl((t-beats[a])/(beats[b]-beats[a]))};
const pulse=(every=1,k=9)=>{const n=beatNow(),i=Math.floor(Math.floor(n+1e-6)/every)*every,q=beats[i+every],up=q===undefined?0:cl(1-(q-t)/.07);return Math.max(n<0?0:kick(beats[i],k),up*up)}; // dâng lên trong 0,07 giây trước phách để không giật
// bài nhạc đã nghe (tệp riêng): độ to từng dải, tiếng trống thật, đoạn nhạc. s là giây của phim, mặc định khung đang vẽ
const tunes=[];const tune=s=>{if(!tunes.length)throw Error('level, hit, spec, part cần một tệp nhạc: gọi music("bai.mp3") ở ngoài film() trước');return tunes.findLast(q=>s>=q.a-1e-6)||tunes[0]},inSong=(q,s)=>s-q.a+q.skip,bandOf=(o,k)=>{if(!(k in o))throw Error('không có "'+k+'"; có: '+Object.keys(o).join(' '));return o[k]};
const curveAt=(l,x)=>{if(x<0||x>=l.length-1)return 0;const i=Math.floor(x);return lp(l[i],l[i+1],x-i)};
const level=(k='all',s=t)=>{const q=tune(s);return s>q.z?0:curveAt(bandOf(q.q.curves,k),inSong(q,s)*50)/99};
const spec=(i,s=t)=>{const q=tune(s);if(s>q.z)return 0;q.sp??=q.q.spec.map(x=>Array.from(x,c=>'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'.indexOf(c)/63));const n=q.sp.length,x=cl(i,0,n-1),a=Math.floor(x),b=Math.min(n-1,a+1),y=inSong(q,s)*25;return lp(curveAt(q.sp[a],y),curveAt(q.sp[b],y),x-a)};
// dạng sóng thật của bài nhạc quanh giây s: n số từ -1 tới 1, dài dur giây. Luôn bắt đầu ở chỗ sóng đi lên qua 0 để hình không trôi loạn giữa các khung. soft: vuốt bớt gai qua chừng ấy điểm mỗi bên; fit 0..1: đưa cỡ sóng về cùng một mức
const scope=(n=256,{dur=.03,s=t,soft=0,fit=0}={})=>{const q=tune(s);if(!q.q.song)throw Error('scope() cần gọi thẳng trong film.js để máy nạp dạng sóng của bài');if(s>q.z||s<q.a)return new Array(n).fill(0);const R=8000,w=q.sw??=Int8Array.from(atob(q.q.song),k=>k.charCodeAt(0)),x=i=>(w[i]||0)/127,p=Math.round((inSong(q,s)-dur/2)*R);let b=p,m=-1;for(let k=p-100;k<=p+100;k++)if(x(k-1)<0&&x(k)>=0){let v=0;for(let j=0;j<16;j++)v+=x(k+j);if(v>m){m=v;b=k}}let o=Array.from({length:n},(_,i)=>{const y=b+i/Math.max(1,n-1)*dur*R,k=Math.floor(y);return lp(x(k),x(k+1),y-k)});if(soft){const g=Array.from({length:2*soft+1},(_,j)=>Math.exp(-2*((j-soft)/soft)**2)),z=g.reduce((p,q)=>p+q,0);o=o.map((_,i)=>g.reduce((p,q,j)=>p+q*o[cl(i+j-soft,0,n-1)],0)/z)}if(fit){const m=Math.max(.02,...o.map(Math.abs));o=o.map(v=>lp(v,v/m,fit))}return o};
const hits=(k='bass',from=0,to=D)=>tunes.flatMap(q=>bandOf(q.q.hits,k).map(([x,v])=>[x-q.skip+q.a,v]).filter(([x])=>x>=q.a&&x<=q.z)).filter(([x])=>x>=from&&x<=to);
const hitMemo={};const hit=(k='bass',fall=9,s=t)=>{tune(s);const l=hitMemo[k]??=hits(k);let a=0,b=l.length;while(a<b){const m=(a+b)>>1;l[m][0]<=s+1e-6?a=m+1:b=m}const p=l[a-1],q=l[a],up=q?cl(1-(q[0]-s)/.05):0;return Math.max(p?p[1]*Math.exp(-fall*(s-p[0])):0,up*up*(q?.[1]||0))};
// từng nốt nghe được: {t,k,v,d} là giây của phim, phím đàn (60 là đô giữa), mạnh 0..1, ngân bao lâu
const notes=(from=0,to=D,{low=0,high=127,min=0}={})=>{tune(0);return tunes.flatMap(q=>(q.q.notes||[]).map(([x,k,v,d])=>({t:x-q.skip+q.a,k,v,d})).filter(n=>n.t>=q.a&&n.t<=q.z)).filter(n=>n.t>=from&&n.t<=to&&n.k>=low&&n.k<=high&&n.v>=min)};
// lời hát đã dò bằng lệnh lyrics: từng câu {text,t,e,words:[{w,t,e}]}, là giây của phim; câu bị cắt dở ở đầu hay cuối đoạn nhạc thì bỏ
let loi=null;const sung=()=>{if(loi)return loi;tune(0);if(!tunes.some(q=>q.q.lyrics))throw Error('chưa có lời của bài này: chạy lyrics <phim> bai.mp3 loi.txt trước');return loi=tunes.flatMap(q=>(q.q.lyrics?.lines||[]).map(l=>{const d=q.a-q.skip+(q.q.lyrics.shift||0),w=l.words.map(([w,a,b])=>({w,t:a+d,e:b+d}));return{text:l.text,t:w[0].t,e:w.at(-1).e,words:w}}).filter(l=>l.t>=q.a-.05&&l.words.at(-1).t<q.z-.05)).sort((a,b)=>a.t-b.t)};
// word(w,()=>{...}): mọi nét vẽ bên trong là một chữ của lời hát (w lấy từ sung()), kể cả khi ghép từ từng chữ cái; để check biết chữ có hiện đúng lúc không
const said=new Set();let useWord=false;const sungWords=()=>useWord?sung().flatMap(l=>l.words):[],word=(w,f)=>{useWord=true;said.add(w);if(window.SKIPWORD===w)return;const p=window.INWORD;window.INWORD=w;try{return f()}finally{window.INWORD=p}};
// follow('tên',[giây,...]): khai những tiếng mà hình của phim này bám theo, để motion đo. Không khai thì đo nốt nhạc, hoặc tiếng trống mạnh
const bam={};const follow=(ten,l)=>{bam[ten]=[...new Set(l.map(x=>Array.isArray(x)?x[0]:x.t??x))].sort((a,b)=>a-b)};
const songEvents=()=>{if(!tunes.length)return null;const o={parts:songParts(),loai:{}};if(Object.keys(bam).length){o.loai=bam;o.khai=true;return o}const n=notes(0,D,{min:.03});if(n.length){const g=[];for(const q of n){const p=g.at(-1);if(p&&q.t-p.t<.045)p.k=Math.max(p.k,q.k);else g.push({t:q.t,k:q.k})}const cao=g.map(q=>{const l=g.filter(p=>Math.abs(p.t-q.t)<4).map(p=>p.k).sort((a,b)=>a-b);return q.k>=l[l.length>>1]});o.loai['nốt cao']=g.filter((_,i)=>cao[i]).map(q=>q.t);o.loai['nốt trầm']=g.filter((_,i)=>!cao[i]).map(q=>q.t)}else for(const[k,v]of[['bass','trống trầm'],['snare','tiếng vỗ']])o.loai[v]=hits(k).filter(h=>h[1]>.8).map(h=>h[0]);return o};
const songParts=()=>tunes.flatMap(q=>q.q.parts.map(p=>({...p,from:Math.max(q.a,p.from-q.skip+q.a),to:Math.min(q.z,p.to-q.skip+q.a)})).filter(p=>p.to-p.from>.05)),part=(s=t)=>{tune(s);const l=songParts(),i=Math.max(0,l.findLastIndex(p=>s>=p.from-1e-6)),p=l[i];return{...p,i,u:cl((s-p.from)/(p.to-p.from))}};
const play=(inst,notes,a,o={})=>snd('@play',a,{...o,inst,notes:String(notes)});
// khai báo khung của một vật để `check` dò hai vật đè nhau
const marks=[];const mark=(name,x,y,w,h)=>marks.push({name,x:x*K,y:y*K,w:w*K,h:h*K});
let fn=()=>{};const film=f=>{fn=f};
// ảnh bìa: lấy một khung của phim rồi vẽ thêm chữ lên; không gọi cover() thì dùng kiểu chữ có sẵn
let cf=null;const cover=f=>{cf=f};
const jpgCover=(q,text)=>{window.COVER=!FM.cover?.keepText;try{draw(q)}finally{window.COVER=false}drawing=true;try{if(cf)cf(text);else{const tall=H>W,y=tall?H*.3:H*.5,z=tall?118:128,w=W*(tall?.84:.8);c.fillStyle=vg(y-H*.34,y+H*.34,[0,'rgba(6,8,18,0)'],[.5,'rgba(6,8,18,.62)'],[1,'rgba(6,8,18,0)']);c.fillRect(0,0,W,H);wrap(text,W/2,y,z,'#ffffff',w,{glow:0})}}finally{drawing=false}return cv.toDataURL('image/jpeg',.92).slice(23)};
// cảnh 3D: xem references/cach-lam/3d.md. Gọi ngoài film(); phim chờ nạp xong mới vẽ
const seen3=[];const setup3d=f=>{window.HH.ready=(async()=>{const m=await import('/s/engine/ba-chieu.js');await f(await m.make({c,cv,W,H,U,K,at,cl,lp,smooth,seen3,time:()=>t,glide,free:f=>{const d=drawing;drawing=false;try{return f()}finally{drawing=d}}}))})()};
// chạy f như thể phim đang ở giây s: seg, win, act, sway bên trong đều tính theo s
const atTime=(s,f)=>{const q=t;t=s;try{return f()}finally{t=q}};
const draw=q=>{t=cl(q,0,D);marks.length=solids.length=arrows.length=seen3.length=0;said.clear();c.reset();c.setTransform(K,0,0,K,0,0);c.lineCap='round';c.lineJoin='round';setC(0,3,10,.72);light=false;drawing=true;try{fn(t)}finally{drawing=false}};
const jpg=(q,k=.95)=>{draw(q);return cv.toDataURL('image/jpeg',k).slice(23)};
return{c,cv,W,H,U,K,D,T,COL,img:window.IMG||{},film,cover,draw,jpg,jpgCover,cues,marks,solids,arrows,seen3,bad,FM,atTime,setup3d,noise,fbm,sheet,shader,sway,grain,get t(){return t},get C(){return C},
 at,cl,lp,io,lin,out,smooth,back:u=>back(cl(u)),act,bend,steps,blink,talk,seg,win,pop,kick,spring,press,pointer,piece,clip,glide,rnd,fly,rgba,mix,lighter,darker,vg,hg,cam,P,order,poly,line,cut,arrow,bez,wave,blob,dot,ring,flow,cell,
 backdrop,ripples,vignette,rain,dust,shaft,box,reflect,ball,cyl,water,width,txt,wrap,caption,eq,axes,plot,snd,music,play,mark,beatAt,beatNow,pulse,level,spec,scope,hit,hits,notes,part,parts:songParts,sung,word,said,sungWords,follow,songEvents,get beats(){return beats}};
})();
