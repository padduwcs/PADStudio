// Tự tổng hợp mọi tiếng động nên không vướng bản quyền. Gọi từ film.js bằng snd(tên, mốc, {...}).
import fs from 'node:fs';
export const SR=48000;const TAU=2*Math.PI;
const noise=(n,seed)=>{const a=new Float32Array(n);let s=seed*2654435761>>>0||1;for(let i=0;i<n;i++){s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;a[i]=s/2147483648-1}return a};
const biq=(x,type,f)=>{const w=TAU*Math.min(f,SR*.45)/SR,cs=Math.cos(w),al=Math.sin(w)/1.4142,k=type==='lo'?[(1-cs)/2,1-cs]:[(1+cs)/2,-(1+cs)],a0=1+al,b0=k[0]/a0,b1=k[1]/a0,a1=-2*cs/a0,a2=(1-al)/a0;let x1=0,x2=0,y1=0,y2=0;const y=new Float32Array(x.length);for(let i=0;i<x.length;i++){const v=b0*x[i]+b1*x1+b0*x2-a1*y1-a2*y2;x2=x1;x1=x[i];y2=y1;y1=v;y[i]=v}return y};
const band=(x,lo,hi)=>biq(biq(x,'hi',lo),'lo',hi);
const gen=(d,f)=>{const n=Math.ceil(d*SR),a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=f(i/SR);return a};
const HIT={
 pluck:({f=523.25,d=.9})=>gen(d,u=>(Math.sin(TAU*f*u)+.35*Math.sin(2*TAU*f*u)+.12*Math.sin(3*TAU*f*u))*Math.exp(-u*6/d*.9)*Math.min(1,u*400)*Math.min(1,(d-u)*50)),
 bell:({f=880,d=1.8})=>gen(d,u=>(Math.sin(TAU*f*u)+.5*Math.sin(TAU*f*2.76*u)*Math.exp(-u*4)+.25*Math.sin(TAU*f*5.4*u)*Math.exp(-u*9))*Math.exp(-u*3)*Math.min(1,u*600)*Math.min(1,(d-u)*50)),
 drop:({f=560,d=.16})=>gen(d,u=>Math.sin(TAU*(f*u+f*3*u*u))*Math.exp(-u*26)*Math.min(1,u*900)),
 tick:({f=2200})=>gen(.05,u=>Math.sin(TAU*f*u)*Math.exp(-u*120)),
 thud:({f=70,d=.5})=>{const z=biq(noise(Math.ceil(d*SR),5),'lo',500);return gen(d,u=>(Math.sin(TAU*(f*u+f*.12*(1-Math.exp(-u*18))))+.5*(z[u*SR|0]||0)*Math.exp(-u*30))*Math.exp(-u*9)*Math.min(1,u*500))},
 whoosh:({d=.7,lo=300,hi=3500})=>{const n=Math.ceil(d*SR),a=band(noise(n,9),lo,hi);for(let i=0;i<n;i++)a[i]*=Math.sin(Math.PI*i/n)**2*2;return a},
 chord:({notes=[261.63,329.63,392,523.25],d=2.4})=>gen(d,u=>notes.reduce((s,f)=>s+Math.sin(TAU*f*u)+.35*Math.sin(2*TAU*f*u),0)/2*Math.exp(-u*2.3)*Math.min(1,u*300)*Math.min(1,(d-u)*20))};
const VOL={pluck:.1,bell:.06,drop:.06,tick:.05,thud:.3,whoosh:.12,chord:.11,flow:.12,rain:1,wind:1,pad:1,hum:1,file:.25};
// tiếng nền kéo dài: n mẫu, seed khác nhau cho hai tai
const BED={rain:(n,s)=>{const a=band(noise(n,s),500,7000),b=band(noise(n,s+1),120,500);return a.map((v,i)=>v*.05+b[i]*.05)},
 wind:(n,s)=>{const a=band(noise(n,s),120,700);return a.map((v,i)=>{const u=i/SR;return v*.09*(.55+.3*Math.sin(TAU*.11*u+s)+.15*Math.sin(TAU*.27*u))})},
 flow:(n,s,{lo=250,hi=1500})=>{const a=band(noise(n,s),lo,hi);return a.map((v,i)=>{const u=i/SR;return v*(1+.5*Math.sin(TAU*5.3*u+3*Math.sin(TAU*.9*u)))})},
 hum:(n,s,{f=60})=>Float32Array.from({length:n},(_,i)=>{const u=i/SR;return .03*(Math.sin(TAU*f*u)+.5*Math.sin(TAU*2*f*u+.3)+.25*Math.sin(TAU*3*f*u))}),
 pad:(n,s,{notes=[130.81,196,261.63,329.63]})=>{const a=new Float32Array(n);notes.forEach((f,k)=>{for(let i=0;i<n;i++){const u=i/SR;a[i]+=.008*Math.sin(TAU*f*u+.6*Math.sin(TAU*.13*u+k+s*.2))}});return a}};
export const SOUNDS=Object.keys(VOL);
export function mixAudio({D,cues,parts,out,load}){if(!cues.length&&!parts.length)return false;
 const n=Math.ceil(D*SR),L=new Float32Array(n),R=new Float32Array(n);let seed=7;
 for(const q of cues){const g=(q.g??1)*VOL[q.s],p=q.pan||0,gl=Math.min(1,1-p),gr=Math.min(1,1+p),i0=Math.max(0,Math.round(q.at*SR));seed+=10;
  if(VOL[q.s]===undefined)throw Error(`Không có tiếng "${q.s}". Có: ${Object.keys(VOL).join(', ')}`);
  if(HIT[q.s]){const a=HIT[q.s](q);for(let i=0;i<a.length&&i0+i<n;i++){L[i0+i]+=a[i]*g*gl;R[i0+i]+=a[i]*g*gr}continue}
  const i1=Math.min(n,Math.round((q.to??D)*SR)),m=i1-i0;if(m<=0)continue;let a,b;if(q.s==='file'){a=b=load(q.src)}else{a=BED[q.s](m,seed,q);b=BED[q.s](m,seed+3,q)}
  const e=q.env?.sort((x,y)=>x[0]-y[0]);let k=0;const fi=q.in??.4,fo=q.out??.5;
  for(let i=0;i<m&&i<a.length;i++){const u=i/SR;let v=Math.min(1,u/fi,(m/SR-u)/fo);if(e){const x=q.at+u;while(k<e.length-1&&x>e[k+1][0])k++;const s=e[k],z=e[Math.min(k+1,e.length-1)];v*=x<=s[0]?s[1]:x>=z[0]?z[1]:s[1]+(z[1]-s[1])*(x-s[0])/(z[0]-s[0])}L[i0+i]+=a[i]*g*v*gl;R[i0+i]+=b[i]*g*v*gr}}
 if(parts.length){const v=new Float32Array(n);let e=0,c=0;for(const[at,a]of parts){const i0=Math.round(at*SR);for(let i=0;i<a.length&&i0+i<n;i++)v[i0+i]+=a[i]}for(const x of v)if(Math.abs(x)>.02){e+=x*x;c++}const k=.13/Math.sqrt(e/Math.max(1,c)||1);
  let q=0;const up=1/(SR*.08),dn=1/(SR*.35);for(let i=0;i<n;i++){const x=v[i]*k,on=Math.abs(x)>.012?1:0;q+=on?(1-q)*up*6:-q*dn;const d=1-.45*q;L[i]=L[i]*d+x;R[i]=R[i]*d+x}}
 const b=Buffer.alloc(44+n*4);b.write('RIFF',0);b.writeUInt32LE(36+n*4,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(2,22);b.writeUInt32LE(SR,24);b.writeUInt32LE(SR*4,28);b.writeUInt16LE(4,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*4,40);
 for(let i=0;i<n;i++){b.writeInt16LE(Math.tanh(L[i]*1.15)*.9*32767|0,44+i*4);b.writeInt16LE(Math.tanh(R[i]*1.15)*.9*32767|0,46+i*4)}fs.writeFileSync(out,b);return true}
