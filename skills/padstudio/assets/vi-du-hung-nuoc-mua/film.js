const H=[3,0,2,0,4,0,1],Q=1.35,TH=1,idx=[...H.keys()],others=[0,1,3,4];           // Q: chiều cao một viên gạch
const fillEnd=at('ask$-.2'),top=at('rise@.62'),e0=at('minus+.2'),mTwo=at('minus@.18'),mOne=at('minus@.6');
// từng cột được đếm: [cột, số ô nước]; giờ của mỗi cột nằm đều giữa hai câu
const COUNT=[[1,3],[2,1],[3,3],[5,1]].map(([i,n],k)=>({i,n,t:lp(at('each+.9'),at('total-.35'),k/3)}));

// ---- âm thanh dùng chung mốc với hình
snd('rain',0,{env:[[0,0],[.5,1],['one',1],['one+1.5',.4],['each',.4],['total$',.06],['end',0]]});snd('pad',0,{in:3,out:1.6});
snd('flow','ask@.45',{to:'ask$+.2'});snd('flow','rise',{to:'rise@.62+.2'});snd('flow','rise@.62',{to:'rise$+.55',g:1.9,lo:500,hi:5000});
[['left+.5',523],['right+.5',698],['level@.5',523],['minus@.18',392],['minus@.6',659]].forEach(([a,f])=>snd('pluck',a,{f}));
{const N=[523,587,659,784,880,1047,1175,1319];let q=0;for(const{n,t}of COUNT)for(let y=0;y<n;y++){snd('pluck',t+y*.13,{f:N[q],g:.7});snd('drop',t+y*.13,{f:500+60*q++})}}
snd('chord','total+.45');

film(t=>{
 cam([[0,3.1,3.6,7.4,.74],['ask@.42',3.5,7,10.7,.693],['ask$',3.5,7.2,10.4,.693],['one+1.3',2.25,6.2,8.1,.729],['rise$',1.9,6.6,8.3,.729],['left+.9',2.3,7,9,.714],['level$',2.5,7,8.8,.714],['minus+1.2',2.5,6.6,7.5,.708],['minus$',2.5,6.6,7.3,.708],['each+1.2',3.5,7,10.7,.677],['end',3.5,7.6,10.2,.677]]);
 // trạng thái: mực nước hai vũng, độ sáng từng cột
 const keep=1-seg('one-.1','one+1'),r=cl((t-at('rise'))/(top-at('rise')));
 const a=Math.max(3*seg('ask@.45',fillEnd)*keep,t>at('rise')?3*(r*r*(3-2*r)*.35+r*.65):0),b=Math.max(seg('ask@.55',fillEnd)*keep,seg('each','each+1.4'));
 const spill=win(top,'rise$+.2',.35),focus=win('one','each-.1',.9),fade=1-seg('each-.1','each+.5'),wet=lp(1,.38,seg('one','one+1.5'))*(1-seg('each','total$'));
 const lvl=seg('level+.1','level+1'),lit=H.map((_,i)=>1-.72*focus*(i===2?0:1)),open=seg('rise','rise+.6')*focus,dim=seg('minus','minus+.8')*focus;
 for(const i of others)lit[i]=Math.max(lit[i],lp(lit[i],.62,open));
 lit[0]=Math.max(lit[0],seg('left+.35','left+.95')*focus);lit[4]=Math.max(lit[4],seg('right+.35','right+.95')*focus*(1-.45*lvl));for(const i of others)lit[i]=lp(lit[i],.35,dim);
 const h=i=>H[i]*Q*lp(.32,1,HH.back((t-.15-i*.11)/1.25)),pools=[[1,3,a],[5,5,b]];
 // các khoảng nối liền nhau trong một vũng, vì tường thấp chia nước khi mực còn thấp
 const spans=([p,q,l])=>{const s=[];for(let i=p;i<=q;i++)if(l>H[i]+.015)s.at(-1)?.[1]===i?s.at(-1)[1]++:s.push([i,i+1]);return s.map(([x,y])=>[x,y,l*Q,idx.slice(x,y).flatMap(i=>[[i,H[i]*Q],[i+1,H[i]*Q]])])};

 backdrop('dusk');rain(wet);
 for(const i of idx)if(H[i])reflect(i,i+1,h(i),'#c86442',.34*lit[i]);for(const[x,y,l]of pools.flatMap(spans))for(let i=x;i<y;i++)if(!H[i])reflect(i,i+1,l,'#36aae0',.3);ripples();
 {const p=P(2.02,0),q=P(2.98,0);shaft([[p[0]+60,0],[q[0]-60,0],q,p],'#ffe2aa',.2*focus)}
 for(const[x,y,l]of pools.flatMap(spans)){c.globalAlpha=.6;poly([P(x,l,-1.6),P(y,l,-1.6),P(y,0,-1.6),P(x,0,-1.6)],'#0c4d7d');c.globalAlpha=1}
 for(const i of order(idx,i=>i+.5))box(i,i+1,h(i),{mat:'brick',unit:Q,lit:lit[i],seed:i,wet:i===2?cl((a-2)*3):0});
 for(const[x,y,l,bed]of pools.flatMap(spans))water(x,y,l,{bed,rough:1+spill*2,seed:x});
 // tràn qua bức tường thấp
 if(spill>.01){const y=3.07*Q;poly([P(-.04,y),P(1.02,y),P(1.02,y,-1.6),P(-.04,y,-1.6)],rgba('#aaecff',.8*spill));
  const A=[],B=[];for(let k=0;k<=14;k++){const u=k/14;A.push(P(-.02-.3*u,y*(1-u*u)));B.push(P(-.16-.42*u,y*(1-u*u)))}poly([...A,...B.reverse()],vg(A[0][1],A[14][1],[0,rgba(COL.ice,.85*spill)],[1,rgba('#3ca0dc',.35*spill)]));
  for(let k=0;k<34;k++){const u=(rnd(k)+t*(1.3+rnd(k+9)*.6))%1,q=u=>P(-.03-.3*u-.2*rnd(k+50)*(.4+u),y*(1-u*u));line([q(u),q(Math.min(1,u+.09))],'#f0fdff',2+rnd(k+3)*3,{a:.75*spill})}
  const g=P(-.42,0);for(let k=0;k<3;k++){const u=(t*1.1+k/3)%1;ring(g[0],g[1]+8,40+190*u,'#beeefa',.55*(1-u)*spill,3,.18)}}
 // giọt mưa chạm mặt
 for(let j=0;j<46&&wet>.01;j++){const d=.5+rnd(j)*.4,q=(t+rnd(j+60)*d)/d,n=Math.floor(q),u=q-n,x=-1+rnd(j*31+n*7)*9,k=Math.floor(x),in_=k>=0&&k<7,y=in_?Math.max(h(k),(k>0&&k<4?a:k===5?b:0)*Q):0,p=P(x,y,in_&&y?-1.6*rnd(j*3+n):.4);ring(p[0],p[1],3+26*u,'#d6f3fa',.75*(1-u)*wet,2,.27);if(u<.5)for(const m of[-1,1])dot(p[0]+m*30*u,p[1]-70*u*(1-u*1.6),2.4,'#e2f8ff',.8*(1-2*u)*wet)}

 // ---- lớp giảng giải: số luôn sinh ra từ vật nó đại diện
 const qm=win('ask@.62','ask$+.05');if(qm>.01){const p=P(2.5,3*Q);txt('?',p[0],p[1]-130-10*Math.sin(t*3),210*lp(.6,1,qm),'#ffffff',{a:qm,glow:30})}
 const scan=(id,x1,k,col)=>{const u=out(cl((t-at(id)-.05)/.55));if(u<=0)return;const p=P(2.5,3.32*Q,-.5),q=P(lp(2.5,x1,u),3.32*Q,-.5),v=(1-seg(id+'+.85',id+'+1.2'))*fade;line([p,q],col,6,{a:v,glow:26});blob(q[0],q[1],60,col,.8*v);line([P(k,H[k]*Q),P(k+1,H[k]*Q)],col,9,{a:seg(id+'+.45',id+'+.8')*fade*(k===4?1-.75*lvl:1),glow:26})};
 scan('left',.5,0,COL.amber);scan('right',4,4,COL.mint);if(lvl>.01)line([P(1,3*Q,.02),P(lp(1,4,lvl),3*Q,.02)],COL.amber,7,{a:fade,glow:26});
 const n4=P(4.5,4*Q,-.5),s3=P(lp(.5,1.5,lvl),3*Q,-.5),n3=[s3[0],s3[1]-72-60*Math.sin(Math.PI*lvl)];
 txt('4',n4[0],n4[1]-72,118*pop('right+.5'),COL.mint,{a:seg('right+.5','right+.85')*fade*(1-.72*lvl)*(1-seg(e0,e0+.6)),glow:16});
 if(t<e0)txt('3',n3[0],n3[1],118*pop('left+.5'),COL.amber,{a:seg('left+.5','left+.85')*fade,glow:16});
 else eq([{s:'3',col:COL.amber,at:e0-.3,from:n3},{s:'−',at:mTwo+.7},{s:'2',col:COL.coral,at:mTwo+.35,from:P(2.5,Q)},{s:'=',at:mOne+.3},{s:'1',col:COL.ice,at:mOne+.4,from:P(2.5,2.5*Q)}],W/2,1590,150,{a:fade});
 const tile=(i,y,o)=>{const m=.06,p=P(i+m,(y+1)*Q-m),q=P(i+1-m,y*Q+m);cell(p[0],p[1],q[0]-p[0],q[1]-p[1],o)};
 for(let k=0;k<2;k++)tile(2,k,{a:win(mTwo-.2,mOne-.1)*fade,col:'#ffaa78',fill:.05});tile(2,2,{a:seg(mOne,mOne+.35)*fade,u:pop(mOne,.45)});
 let cnt=0,last=-9;for(const{i,n,t:s}of COUNT)for(let y=0;y<n;y++){const v=s+y*.13;if(t>v+.05){cnt++;last=v+.05}tile(i,H[i]+y,{a:seg(v,v+.25)*(1-.55*seg('total$+.2','total$+1')),u:pop(v)})}
 if(cnt){const f=seg('total+.2','total+.75');txt(cnt,W/2,1590,lp(190,270,f)*(1+.22*kick(last)),f>.5?'#ffffff':COL.ice,{glow:lp(16,46,f)})}
 rain(wet,{n:26,seed:3000,len:130,w:3.4,al:.24,sp:1.7});vignette();
});
