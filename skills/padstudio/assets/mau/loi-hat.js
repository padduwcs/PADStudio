// Trước tiên: lyrics <phim> bai.mp3 loi.txt, rồi thay dòng dưới bằng bài của bạn và ghi độ dài đoạn vào film.json.
music('bai.mp3');
const L=sung();                    // từng câu {text,t,e,words:[{w,t,e}]}, giây của phim
// Xếp chỗ cho cả câu trước, chữ chỉ hiện khi tới lượt. Phim thật: mỗi hàng tự to cho vừa khung, chữ làm bằng chất liệu của cảnh.
const XEP=L.map(l=>{let x=0,y=0;return l.words.map(w=>{const b=width(w.w,110);if(x+b>W*.8){x=0;y+=150}const o={w,x,y};x+=b+34;return o})});
follow('trống',hits('bass').filter(q=>q[1]>.75));   // trống lái cảnh, không lái chữ

film(t=>{
 c.fillStyle='#101820';c.fillRect(0,0,W,H);
 dot(W/2,H*.78,U*(60+26*hit('bass')),COL.amber);
 L.forEach((l,k)=>{
  if(t<l.t||t>(L[k+1]?.t??1e9)-.05)return;        // câu cũ đi trước khi câu mới vào
  for(const{w,x,y}of XEP[k])if(t>=w.t)word(w,()=>txt(w.w,W*.1+x,H*.28+y-18*kick(w.t,14),110,'#ffffff',{align:'left'}));
 });
});
