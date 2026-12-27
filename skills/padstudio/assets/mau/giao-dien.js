// Luật hình, thao tác chính, đường đi của tay: chốt ở đây trước. Đọc references/chuyen-mon/giao-dien.md
const NEN='#e9eef5',THE='#ffffff',INK='#16233a',NHAN='#2f5bea';
// tay: hai mốc liền nhau cùng chỗ là đứng yên
const BAM=at('chon')+.5,TAY=[[0,W*.8,H*.95],['keo-.13',W*.36,H*.62],['keo',W*.36,H*.62],['keo$',W*.6,H*.62],[BAM-.13,W*.6,H*.36],[BAM+.2,W*.6,H*.36],['end',W*.74,H*.86]];
const MAY=act({x:W/2,y:H/2,z:1},[['keo-.6',1,{y:H*.55,z:1.2},.05],['ket',1.1,{y:H/2,z:1},0]]);
const muc=s=>cl((glide(TAY,Math.min(s,at('keo$')))[0]-W*.36)/(W*.24));        // 0..1, lấy từ chính tay đang kéo
music('em',{g:.6,ring:1});snd('drop',BAM,{f:523,g:.5});
for(let s=at('keo'),cu=0;s<at('keo$');s+=1/60){const n=Math.floor(muc(s)*8);if(n!==cu){snd('tick',s,{g:.3});cu=n}}   // mỗi nấc một tiếng
film(t=>{
 const m=MAY(),[x,y]=glide(TAY),u=muc(t),mo=spring(BAM+.05,.65,.12),nhan=press('keo','keo$')+press(BAM);
 const vx=W/2/m.z,vy=H/2/m.z;                                                 // kẹp máy quay để không lộ ra ngoài trang
 c.fillStyle=NEN;c.fillRect(0,0,W,H);c.save();c.translate(W/2,H/2);c.scale(m.z,m.z);c.translate(-cl(m.x,vx,W-vx),-cl(m.y,vy,H-vy));
 const w=lp(W*.56,W*.72,mo),h=lp(H*.42,H*.6,mo),vao=spring(.1,.6,.14),X=W/2-w/2,Y=H*.5-h/2+(1-vao)*H*.7;
 c.save();c.shadowColor='rgba(22,35,58,.18)';c.shadowBlur=40*U;c.shadowOffsetY=14*U;c.fillStyle=THE;c.beginPath();c.roundRect(X,Y,w,h,40*U);c.fill();c.restore();
 txt(Math.round(u*100)+'%',W/2,Y+h*.34,150,mix(INK,NHAN,spring(BAM,.3)));
 line([[W*.36,H*.62+(1-vao)*H*.7],[W*.6,H*.62+(1-vao)*H*.7]],'#c9d3e3',12,{a:1-cl(mo*2)});line([[W*.36,H*.62+(1-vao)*H*.7],[lp(W*.36,W*.6,u)+.1,H*.62+(1-vao)*H*.7]],NHAN,12,{a:1-cl(mo*2)});
 dot(lp(W*.36,W*.6,u),H*.62+(1-vao)*H*.7,24+5*press('keo','keo$'),NHAN,1-cl(mo*2));
 pointer(x,y,{nhan,touch:H>W,size:1/Math.sqrt(m.z)});c.restore()});
