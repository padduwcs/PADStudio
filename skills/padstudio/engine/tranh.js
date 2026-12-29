// Vẽ như tranh sách: hình, nét tay và năm chất liệu. Chỉ nạp khi film.json có "libs":["paint"].
// Mọi hàm nhận canvas (hoặc hàm vẽ) rồi trả canvas cỡ phim. Cùng đầu vào thì ra đúng cùng một hình, nên không nháy giữa các khung.
window.paint=(()=>{const{W,H,U,rnd,noise,shader}=HH;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lp=(a,b,u)=>a+(b-a)*u;
const layer=ve=>{const k=document.createElement('canvas');k.width=W;k.height=H;const x=k.getContext('2d');x.lineCap=x.lineJoin='round';ve?.(x);return k};
const lay=v=>typeof v==='function'?layer(v):v,copy=k=>layer(x=>x.drawImage(k,0,0,W,H)),blur=(k,r)=>layer(x=>{x.filter=`blur(${r}px)`;x.drawImage(k,0,0)});
const once=f=>{let v;return a=>v??=f(a)};

// ---- hình. Điểm [x,y] thì cong, [x,y,1] là góc nhọn
const seg=(P,kin,i)=>{const n=P.length,g=j=>kin?P[(j+n)%n]:P[cl(j,0,n-1)],a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),k=1/6;
 return[b,b[2]?b:[b[0]+(c[0]-a[0])*k,b[1]+(c[1]-a[1])*k],c[2]?c:[c[0]-(d[0]-b[0])*k,c[1]-(d[1]-b[1])*k],c]};
const shape=(P,kin=true)=>{const p=new Path2D();p.moveTo(P[0][0],P[0][1]);for(let i=0;i<(kin?P.length:P.length-1);i++){const[,u,v,c]=seg(P,kin,i);p.bezierCurveTo(u[0],u[1],v[0],v[1],c[0],c[1])}if(kin)p.closePath();return p};
// điểm cách đều dọc đường: [x,y,góc,0..1]
const along=(P,buoc=4,kin=false)=>{const n=kin?P.length:P.length-1,o=[];for(let i=0;i<n;i++){const q=seg(P,kin,i);for(let j=0;j<24;j++){const u=j/24,v=1-u;o.push([0,1].map(k=>v*v*v*q[0][k]+3*v*v*u*q[1][k]+3*v*u*u*q[2][k]+u*u*u*q[3][k]))}}
 o.push((kin?P[0]:P[P.length-1]).slice(0,2));const L=[0];for(let i=1;i<o.length;i++)L[i]=L[i-1]+Math.hypot(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]);
 const T=L[L.length-1],m=Math.max(2,Math.round(T/buoc)),r=[];let j=0;for(let i=0;i<=m;i++){const d=T*i/m;while(j<L.length-2&&L[j+1]<d)j++;const u=(d-L[j])/Math.max(1e-6,L[j+1]-L[j]),a=o[j],b=o[j+1];r.push([lp(a[0],b[0],u),lp(a[1],b[1],u),Math.atan2(b[1]-a[1],b[0]-a[0]),i/m])}r.dai=T;return r};
// ống thuôn (tay, chân, cổ, cành): R là bề dày ở các mốc cách đều
const tube=(P,R)=>{const q=along(P,3),A=[],B=[];for(const[x,y,g,u]of q){const f=u*(R.length-1),i=Math.min(R.length-2,Math.floor(f)),v=f-i,r=lp(R[i],R[i+1],v*v*(3-2*v))/2;A.push([x-Math.sin(g)*r,y+Math.cos(g)*r]);B.push([x+Math.sin(g)*r,y-Math.cos(g)*r])}
 const p=new Path2D(),z=q[q.length-1],a=q[0];A.forEach((k,i)=>i?p.lineTo(...k):p.moveTo(...k));p.arc(z[0],z[1],R[R.length-1]/2,z[2]+Math.PI/2,z[2]-Math.PI/2,true);B.reverse().forEach(k=>p.lineTo(...k));p.arc(a[0],a[1],R[0]/2,a[2]-Math.PI/2,a[2]-Math.PI*1.5,true);p.closePath();return p};

// ---- nét bút: to nhỏ theo lực tay, hơi run, có thể đứt quãng
const line=(x,P,{w=5*U,col='#2a2018',a=1,seed=1,shake=1,gap=0,ends=[.25,.15],closed=false}={})=>{const q=along(P,2.2*U,closed),T=q.dai/U;let A=[],B=[];x.save();x.fillStyle=col;x.globalAlpha*=a;
 const xa=()=>{if(A.length>1){x.beginPath();A.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));B.reverse().forEach(p=>x.lineTo(...p));x.closePath();x.fill()}A=[];B=[]};
 for(const[X,Y,g,u]of q){const d=u*T,ho=gap?cl((noise(d*.0085,seed,11)-gap+.1)*7):1;if(ho<=.02){xa();continue}
  const e=((noise(d*.013,seed,3)-.5)*4.4+(noise(d*.06,seed,5)-.5))*shake*U,luc=closed?1:Math.min(1,ends[0]+(1-ends[0])*cl(d/60),ends[1]+(1-ends[1])*cl((T-d)/80)),r=w*.5*luc*(.62+.76*noise(d*.02,seed,7))*(.8+.4*noise(d*.33,seed,9))*(gap?.15+.85*ho:1),m=-Math.sin(g),n=Math.cos(g);
  A.push([X+m*(e+r),Y+n*(e+r)]);B.push([X+m*(e-r),Y+n*(e-r)])}xa();x.restore()};
// vệt cọ khô: nhiều sợi lông, sợi hết màu trước, sợi hết sau
const brush=(x,P,{w=40*U,col='#000000',a=.8,seed=1,dry=.4}={})=>{const q=along(P,Math.max(3,w*.12)),N=Math.max(5,Math.round(w/3.2/U));x.save();x.lineCap='round';x.strokeStyle=col;
 for(let i=0;i<N;i++){const v=(i+.5)/N*2-1+(rnd(seed+i*3.1)-.5)*.12,k=seed*7.3+i*1.7,het=1-dry*rnd(k)*(.4+.6*Math.abs(v)),bat=.05*rnd(k+5);x.globalAlpha=a*(.5+.5*rnd(k+2));x.lineWidth=w/N*(1.1+1.3*rnd(k+6));x.beginPath();let on=false;
  q.forEach(([X,Y,g,u],j)=>{if(u<bat||u>het||dry&&noise(j*.35,k)<dry*.5*u){on=false;return}const e=w*.5*v*Math.min(1,.86+u*2);x[on?'lineTo':'moveTo'](X-Math.sin(g)*e,Y+Math.cos(g)*e);on=true});x.stroke()}x.restore()};

// ---- chất liệu. Vân tính theo cạnh ngắn của khung, nên khổ nào cũng ra cùng độ thô
const DAU=`uniform sampler2D lo;const vec2 S=vec2(${W}.,${H}.);const float U=${U.toFixed(5)};
vec4 tx(sampler2D s,vec2 p){vec2 q=p-.5;ivec2 i=ivec2(floor(q));vec2 f=fract(q);ivec2 M=ivec2(S)-1;vec4 r=vec4(0);for(int k=0;k<4;k++){ivec2 o=ivec2(k&1,k>>1);vec4 t=texelFetch(s,clamp(i+o,ivec2(0),M),0);t.rgb*=t.a;r+=t*(o.x==1?f.x:1.-f.x)*(o.y==1?f.y:1.-f.y);}return r;}
float giay(vec2 p){return .55*noise(p*.42)+.3*noise(p*.9+40.)+.15*noise(p*.17+9.);}
`;
const G_=once(()=>shader(DAU+`uniform float me,van,huong,k;
vec4 draw(vec2 P){vec2 p=P/U,d=vec2(fbm(p*.045+k)-.5,fbm(p*.045+k+50.)-.5)*me*2.2+vec2(noise(p*.5+k)-.5,noise(p*.5+k+9.)-.5)*me*.9;
 vec4 c=tx(lo,P+d*U);if(c.a<.004)return vec4(0);vec3 m=c.rgb/c.a;float s=sin(huong),q=cos(huong);vec2 r=vec2(p.x*q+p.y*s,-p.x*s+p.y*q);r.y+=8.*fbm(p*.006+k);
 float v=(fbm(vec2(r.x*.008,r.y*.11)+k)-.48)*.8+(noise(vec2(r.x*.02,r.y*.5)+k)-.5)*.2+(fbm(p*.008+k*2.)-.48)*1.3;m*=1.+v*van;m+=vec3(.02,.008,-.015)*v*van*3.;
 return vec4(m,c.a>.97?1.:smoothstep(-.02,.3,c.a-giay(p+k)*.92+.06));}`));
const gouache=(v,{rough=2,streak=.22,dir=0,seed=1}={})=>copy(G_()({lo:lay(v),me:rough,van:streak,huong:dir,k:seed}));

const N_=once(()=>shader(DAU+`uniform sampler2D m1,m2;uniform float me,vien,loang,hat,dam,k;
vec4 draw(vec2 P){vec2 p=P/U,w=vec2(fbm(p*.011+k)-.48,fbm(p*.011+k+31.)-.48)*me*5.+vec2(fbm(p*.06+k)-.48,fbm(p*.06+k+77.)-.48)*me*1.6,q=P+w*U;vec4 a=tx(lo,q),b=tx(m1,q),c=tx(m2,q);
 vec2 z=mat2(.8,-.6,.6,.8)*p+260.*vec2(fbm(p*.004+k*2.)-.48,fbm(p.yx*.004+k*4.)-.48);float uot=smoothstep(.36,.7,fbm(z*.0035+k*3.)+loang-.5),g=mix(a.a,c.a,uot);if(max(g,c.a)<.004)return vec4(0);
 vec3 mau=c.rgb/max(c.a,.001);if(a.a>.05)mau=mix(a.rgb/a.a,mau,.35+.5*uot);float canh=clamp(a.a-b.a,0.,1.)*(1.-uot),day=.62+1.125*(fbm(p*.0042+k)-.45)+.5*(fbm(p*.016+k*5.)-.45),vet=smoothstep(.03,.0,abs(fbm(p*.005+k*7.)-.5))*.08*smoothstep(.4,.9,b.a);
 vec3 r=pow(max(mau,.012),vec3(max(g*(clamp(day,.18,1.35)+vien*canh*1.9+vet+hat*(giay(p)-.5)*.75),0.)*dam));float o=1.-min(r.r,min(r.g,r.b));return o<.004?vec4(0):vec4((r-1.+o)/o,o);}`));
// trả lớp màu trong suốt: dán thường hay multiply lên giấy đều ra một kết quả. Có paper: phần có hình thành đục, trong lòng hình là giấy ấy đã tô màu, để đặt nhân vật lên nền đã vẽ
const wash=(v,{rough=2.4,edge=.8,wet=.45,grain=.35,strength=1,spread=26,seed=1,paper:giay}={})=>{const l=lay(v),mau=copy(N_()({lo:l,m1:blur(l,7*U),m2:blur(l,spread*U),me:rough,vien:edge,loang:wet,hat:grain,dam:strength,k:seed}));if(!giay)return mau;
 return layer(x=>{x.filter=`blur(${2*U}px)`;for(let i=0;i<3;i++)x.drawImage(l,0,0);x.filter='none';x.globalCompositeOperation='source-in';x.drawImage(layer(k=>{k.drawImage(giay,0,0);k.globalCompositeOperation='multiply';k.drawImage(mau,0,0)}),0,0)})};
// viền mực cho nhiều hình chồng nhau, xếp từ sau ra trước: hình trước che nét của hình sau.
// Mỗi phần là Path2D hoặc {p,w,col,inside}; p là mảng thì cả nhóm chung một đường viền; inside(x) vẽ nét trong lòng hình; w:0 thì không viền
const outline=(L,{w=5*U,col='#2a2018',rough=.9,seed=1}={})=>gouache(x=>{for(const e of L){const h=e instanceof Path2D?{p:e}:e,P=[h.p].flat(),b=h.w??w;x.lineWidth=b*2;x.strokeStyle=h.col??col;if(b)P.forEach(p=>x.stroke(p));x.globalCompositeOperation='destination-out';P.forEach(p=>x.fill(p));x.globalCompositeOperation='source-over';
 if(h.inside)for(const p of P){x.save();x.clip(p);h.inside(x);x.restore()}}},{rough,streak:.4,seed});

const I_=once(()=>shader(DAU+`uniform sampler2D b1,b2,b3;uniform vec3 m1,m2,m3,nen;uniform vec2 l1,l2,l3;uniform float hat,k;
float ban(sampler2D s,vec2 P,float n){vec2 p=P/U;float d=tx(s,P+vec2(noise(p*.35+n)-.5,noise(p*.35+n+60.)-.5)*1.6*U).a,h=hash(floor(p/1.6)+n*17.)*.62+noise(p*.55+n*31.)*.38,r=smoothstep(h-.1,h+.1,d*1.06-.015);
 return clamp(r*(1.-hat*smoothstep(.62,.9,noise(p*.8+n*9.)*.6+fbm(p*.012+n*5.)*.65))*(.9+.1*fbm(p*.004+n*3.+k)),0.,1.);}
vec4 draw(vec2 p){vec3 c=nen*(.965+.05*giay(p/U));c*=mix(vec3(1),m1,ban(b1,p-l1*U,1.));c*=mix(vec3(1),m2,ban(b2,p-l2*U,2.));c*=mix(vec3(1),m3,ban(b3,p-l3*U,3.));return vec4(c,1);}`));
const riso=(ban,{inks=['#ff5a47','#1f5fa8','#ffc93d'],shift=[[0,0],[3,-2],[-3,2.5]],paper='#f6f0e2',grain=.5,seed=1}={})=>{if(ban.length>3)throw Error('paint.riso: tối đa ba bản mực');const B=[0,1,2].map(i=>lay(ban[i]??(()=>{}))),m=i=>inks[i]??'#ffffff',l=i=>shift[i]??[0,0];
 return copy(I_()({lo:B[0],b1:B[0],b2:B[1],b3:B[2],m1:m(0),m2:m(1),m3:m(2),nen:paper,l1:l(0),l2:l(1),l3:l(2),hat:grain,k:seed}))};

const P_=once(()=>shader(`uniform vec3 mau;uniform float tho;float giay(vec2 p){return .55*noise(p*.42)+.3*noise(p*.9+40.)+.15*noise(p*.17+9.);}
vec4 draw(vec2 P){vec2 p=P/${U.toFixed(5)};return vec4(mau*(1.+(giay(p)-giay(p+1.2))*tho*1.6+(fbm(p*.003)-.5)*.045),1);}`));
const paper=(col='#f7f1e4',rough=.12)=>copy(P_()({mau:col,tho:rough}));

// ---- sơn: nhìn một bức phác rồi vẽ lại bằng hàng nghìn nhát cọ, to trước nhỏ sau, chỉ thêm nhát nhỏ ở chỗ còn sai.
// over: bức sơn nền đã vẽ; lúc đó v là lớp trong suốt của vật đang động, chỉ vẽ lại vùng có vật, phần còn lại giữ nguyên từng điểm ảnh
const O_=once(()=>shader(DAU+`uniform sampler2D cao;uniform float day;float h(vec2 p){return texelFetch(cao,clamp(ivec2(p),ivec2(0),ivec2(S)-1),0).r+.06*giay(p/U*1.4);}
vec4 draw(vec2 p){float d=(h(p)-h(p+1.6*U))*day;return vec4(tx(lo,p).rgb*(1.+d)+max(d,0.)*.05,1);}`));
const doc=ve=>{const k=document.createElement('canvas');k.width=W;k.height=H;const x=k.getContext('2d',{willReadFrequently:true});ve(x);return[k,x]};
const oil=(v,{sizes,detail=1,dir,vary=.05,thick=.34,ground='#6b5a48',seed=1,over}={})=>{const vat=lay(v),cu=over?.wet;if(over&&!cu)throw Error('paint.oil: over phải là hình do paint.oil trả về');
 const R=(sizes??(cu?[24,12,6,2.6]:[54,26,13,6])).map(r=>r*U),ref=cu?layer(x=>{x.drawImage(cu.ref,0,0);x.drawImage(vat,0,0)}):vat,[out,X]=doc(x=>{if(cu)return x.drawImage(cu.out,0,0);x.fillStyle=ground;x.fillRect(0,0,W,H)}),[hi,Z]=doc(x=>{if(cu)return x.drawImage(cu.hi,0,0);x.fillStyle='#808080';x.fillRect(0,0,W,H)});
 X.lineCap=X.lineJoin=Z.lineCap=Z.lineJoin='round';let bx=0,by=0,bw=W,bh=H,M;
 if(cu){M=doc(x=>{x.filter=`blur(${5*U}px)`;x.drawImage(vat,0,0)})[1].getImageData(0,0,W,H).data;let a=W,b=H,p=-1,q=-1;for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2)if(M[(y*W+x)*4+3]>8){a=Math.min(a,x);p=Math.max(p,x);b=Math.min(b,y);q=Math.max(q,y)}if(p<0)return over;const l=Math.ceil(R[0]*4);bx=Math.max(0,a-l);by=Math.max(0,b-l);bw=Math.min(W,p+l)-bx;bh=Math.min(H,q+l)-by}
 R.forEach((r,li)=>{const D=doc(x=>{x.filter=`blur(${Math.max(.6,r*.34)}px)`;x.drawImage(ref,0,0)})[1].getImageData(bx,by,bw,bh).data,O=X.getImageData(bx,by,bw,bh).data,o4=(x,y)=>((cl(y|0,by,by+bh-1)-by)*bw+cl(x|0,bx,bx+bw-1)-bx)*4,lum=(x,y)=>{const o=o4(x,y);return D[o]*.3+D[o+1]*.59+D[o+2]*.11};
  const g=Math.max(2,r*.62),V=[],T=[0,17,20,20][Math.min(li+(cu?1:0),3)]/detail;
  for(let iy=Math.floor(by/g);iy*g<by+bh+g;iy++)for(let ix=Math.floor(bx/g);ix*g<bx+bw+g;ix++){const k=seed+li*1e4+ix*1.37+iy*211.3,x=ix*g+(rnd(k)-.5)*g*1.5,y=iy*g+(rnd(k+1)-.5)*g*1.5;if(M&&M[(cl(y|0,0,H-1)*W+cl(x|0,0,W-1))*4+3]<9)continue;
   const o=o4(x,y);if((li||cu)&&Math.abs(D[o]-O[o])+Math.abs(D[o+1]-O[o+1])+Math.abs(D[o+2]-O[o+2])<T)continue;V.push([x,y,D[o],D[o+1],D[o+2],rnd(k+3),k])}
  V.sort((a,b)=>a[5]-b[5]);
  for(const[px,py,cr,cg,cb,,k]of V){let x=px,y=py,dx=0,dy=0;const P=[[x,y]],L=4+Math.floor(rnd(k+7)*5);
   for(let i=0;i<L;i++){const s=Math.max(2,r*.3),gx=lum(x+s,y)-lum(x-s,y),gy=lum(x,y+s)-lum(x,y-s),m=Math.hypot(gx,gy),h=dir?.(x,y);let ux,uy;
    if(m<=16&&h!=null){ux=Math.cos(h);uy=Math.sin(h)}else if(m>=.5){ux=-gy/m;uy=gx/m}else if(dx||dy){ux=dx;uy=dy}else{const q=noise(x*.003/U,y*.003/U,seed)*6.3;ux=Math.cos(q);uy=Math.sin(q)}
    if(dx*ux+dy*uy<0){ux=-ux;uy=-uy}const f=dx||dy?.6:1;ux=lp(dx,ux,f);uy=lp(dy,uy,f);const n=Math.hypot(ux,uy)||1;dx=ux/n;dy=uy/n;x+=dx*r*.62;y+=dy*r*.62;const o=o4(x,y);if(i>1&&Math.abs(D[o]-cr)+Math.abs(D[o+1]-cg)+Math.abs(D[o+2]-cb)>46)break;P.push([x,y])}
   const j=(rnd(k+11)-.5)*2*vary*255,wj=(rnd(k+12)-.5)*vary*110,N=r>8*U?Math.max(4,Math.round(r/3/U)):3;X.globalAlpha=li?.9:.96;
   for(let i=0;i<N;i++){const e=(i+.5)/N*2-1+(rnd(k+80+i)-.5)/N,t=(rnd(k+20+i)-.5)*vary*120,lui=(rnd(k+90+i)-.35)*r*.5*(.4+Math.abs(e)),ox=-dy*e*r*.5+dx*lui,oy=dx*e*r*.5+dy*lui,p=new Path2D(),n=P.length-(rnd(k+40+i)<.3&&P.length>2?1:0),l=96+rnd(k+60+i)*64|0;for(let q=0;q<n;q++)p[q?'lineTo':'moveTo'](P[q][0]+ox,P[q][1]+oy);
    X.strokeStyle=`rgb(${cr+j+wj+t|0},${cg+j+t|0},${cb+j-wj+t|0})`;X.lineWidth=r/N*(1.5+.9*rnd(k+100+i));X.stroke(p);Z.strokeStyle=`rgb(${l},${l},${l})`;Z.lineWidth=r/N*1.5;Z.stroke(p)}}});
 const anh=copy(O_()({lo:out,cao:blur(hi,1.1*U),day:thick}));if(!cu){anh.wet={out,hi,ref};return anh}
 // nhát cọ to tràn ra ngoài dáng vật thì cắt bỏ, không thì vệt lạc nhảy quanh vật ở mỗi hình
 const giu=layer(x=>{x.filter=`blur(${3*U}px)`;x.drawImage(vat,0,0);x.filter='none';for(let i=0;i<3;i++)x.drawImage(x.canvas,0,0);x.globalCompositeOperation='source-in';x.drawImage(anh,0,0)});
 return layer(x=>{x.drawImage(over,0,0);x.drawImage(giu,0,0)})};

// every(12,(s,k)=>canvas): vẽ lại 12 lần mỗi giây như hoạt hình vẽ tay, giữa hai lần thì giữ nguyên. Gọi ngoài film(), trong film() gọi hàm nhận về.
// Trong lúc vẽ, giờ của phim là s. HH.held báo cho lệnh motion biết hình được giữ, để không coi mỗi lần vẽ lại là một cú nhảy
const every=(n,f)=>{HH.held=Math.min(HH.held??n,n);let so=null,v;return(t=HH.t)=>{const k=Math.floor(t*n+1e-4);if(k!==so){v=HH.atTime(k/n,()=>f(k/n,k));so=k}return v}};
return{layer,shape,along,tube,line,brush,outline,gouache,wash,riso,oil,paper,every}})();
