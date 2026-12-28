// Nhìn chuyển động: vẽ mọi khung ở cỡ nhỏ, tìm chỗ một vùng đổi vọt trong đúng một khung (nhảy, hiện hay biến mất) hoặc chớp qua chớp lại.
// Máy chỉ chỉ ra chỗ đáng ngờ; cố ý hay lỗi là do người xem dải ảnh quyết.
window.motionScan=(n0,n1,fps)=>{
const{c,cv,W,H,draw}=HH,S=Math.min(W,H),B=8,w=Math.round(W/S*9)*B,h=Math.round(H/S*9)*B,bx=w/B,by=h/B,nb=bx*by,R=8;
const s=document.createElement('canvas');s.width=w;s.height=h;const x=s.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';
// chữ đổi câu trong một khung là chuyện thường: không vẽ chữ, và bỏ qua các ô quanh dòng chữ vừa hiện, vừa đổi hay vừa mất (nền của nó đổi theo)
let words=[];const kx=w/cv.width,ky=h/cv.height;c.strokeText=()=>{};
c.fillText=(q,X,Y)=>{if(c.globalAlpha<.1||!String(q).trim())return;const m=c.getTransform(),e=c.measureText(q),z=parseFloat(c.font.match(/([\d.]+)px/)[1]),P=[[X-e.actualBoundingBoxLeft-z,Y-e.actualBoundingBoxAscent-z],[X+e.actualBoundingBoxRight+z,Y+e.actualBoundingBoxDescent+z]].map(([a,b])=>[(m.a*a+m.c*b+m.e)*kx/B,(m.b*a+m.d*b+m.f)*ky/B]);
 words.push({s:String(q),b:[Math.min(P[0][0],P[1][0]),Math.min(P[0][1],P[1][1]),Math.max(P[0][0],P[1][0]),Math.max(P[0][1],P[1][1])]})};
const newWords=(p,q)=>{const has=(l,e)=>l.some(o=>o.s===e.s&&Math.abs(o.b[0]-e.b[0])<2&&Math.abs(o.b[1]-e.b[1])<2);return[...p.filter(e=>!has(q,e)),...q.filter(e=>!has(p,e))]};
const T=[],grab=n=>{words=[];draw(n/fps);T[n-n0]=words;x.drawImage(cv,0,0,w,h);const d=x.getImageData(0,0,w,h).data,g=new Uint8Array(w*h);for(let i=0;i<g.length;i++)g[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11;return g};
const diff=(a,b)=>{const o=new Float32Array(nb);for(let j=0;j<h;j++)for(let i=0;i<w;i++)o[(j>>3)*bx+(i>>3)]+=Math.abs(a[j*w+i]-b[j*w+i])/64;return o};
// ô k của khung a có nằm đâu đó gần chỗ cũ trong khung b không: còn lệch bao nhiêu sau khi đã dời tới chỗ khớp nhất
const lost=(a,b,k)=>{const X=k%bx*B,Y=(k/bx|0)*B;let m=1e9;for(let v=-R;v<=R;v++)for(let u=-R;u<=R;u++){if(X+u<0||Y+v<0||X+u+B>w||Y+v+B>h)continue;let q=0;for(let j=0;j<B&&q<m;j++)for(let i=0;i<B;i++)q+=Math.abs(a[(Y+j)*w+X+i]-b[(Y+v+j)*w+X+u+i]);if(q<m)m=q}return m/64};
const around=(d,k)=>{const X=k%bx,Y=k/bx|0;let m=0;for(let j=Math.max(0,Y-1);j<=Math.min(by-1,Y+1);j++)for(let i=Math.max(0,X-1);i<=Math.min(bx-1,X+1);i++)m=Math.max(m,d[j*bx+i]);return m};
const box=l=>{const X=l.map(k=>k%bx),Y=l.map(k=>k/bx|0);return[Math.min(...X)/bx,Math.min(...Y)/by,(Math.max(...X)+1)/bx,(Math.max(...Y)+1)/by]};
const all=[];const F=[],D=[],E=[],jump=[],cut=[],run=new Uint16Array(nb),flick=[];// D[i]: khung i-1 so với i; E[i]: khung i-2 so với i
for(let n=n0;n<n1;n++){const i=n-n0;F[i]=grab(n);D[i]=i?diff(F[i-1],F[i]):new Float32Array(nb);E[i]=i>1?diff(F[i-2],F[i]):null;{let q=0;for(const v of D[i])q+=v;all[i]=+(q/nb).toFixed(3)}
 if(i>1){const l=[];for(let k=0;k<nb;k++){const a=D[i][k],b=D[i-1][k];if(a>14&&b>14&&E[i][k]<Math.min(a,b)*.25&&lost(F[i],F[i-1],k)>10){if(++run[k]>=3)l.push(k)}else run[k]=0}if(l.length)flick.push({n,k:l.length,score:l.length*D[i][l[0]],box:box(l)})}
 const m=i-2;if(m>2){const l=[],nw=newWords(T[m-1],T[m]);let sc=0;for(let k=0;k<nb;k++){const v=D[m][k],X=k%bx+.5,Y=(k/bx|0)+.5;if(v<12||nw.some(({b})=>X>b[0]&&X<b[2]&&Y>b[1]&&Y<b[3])||v<4*Math.max(around(D[m-2],k),around(D[m-1],k),around(D[m+1],k),around(D[m+2],k))+3)continue;const q=Math.max(lost(F[m],F[m-1],k),lost(F[m-1],F[m],k));if(q>10){l.push(k);sc+=q}}
  if(l.length>nb*.35)cut.push(n0+m);else if(l.length)jump.push({n:n0+m,k:l.length,score:sc,box:box(l)})}
 if(i>5)F[i-5]=D[i-5]=E[i-5]=T[i-5]=null}
delete c.fillText;delete c.strokeText;return{jump,flick,cut,all}};
// dải ảnh: mỗi hàng một chỗ, các khung từ trái sang phải; box là vùng đáng ngờ
window.motionStrip=(rows,cols)=>{const{cv,W,H,draw}=HH,n=rows[0].ts.length,w=Math.floor(1536/cols/n)-2,h=Math.round(w*H/W),g=14,s=document.createElement('canvas'),rw=n*(w+2)+g;s.width=cols*rw-g;s.height=Math.ceil(rows.length/cols)*(h+g)-g;const x=s.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,s.width,s.height);x.imageSmoothingQuality='high';
rows.forEach((r,j)=>r.ts.forEach((t,i)=>{const X=(j%cols)*rw+i*(w+2),Y=(j/cols|0)*(h+g);draw(t);x.drawImage(cv,X,Y,w,h);if(r.box&&i===r.hit){const b=r.box;x.strokeStyle='#ff2020';x.lineWidth=2;x.strokeRect(X+b[0]*w-1,Y+b[1]*h-1,(b[2]-b[0])*w+2,(b[3]-b[1])*h+2)}x.font='700 13px Manrope';x.fillStyle='rgba(0,0,0,.65)';x.fillRect(X,Y,44,18);x.fillStyle='#fff';x.fillText(t.toFixed(2),X+5,Y+13)}));return s.toDataURL('image/jpeg',.88).slice(23)};
