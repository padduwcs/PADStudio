// Mọi hàm trong references/nen/engine.md dùng được ngay. film(t => ...) vẽ trọn một khung ở giây t, không nhớ gì từ khung trước.
snd('pad',0,{in:2,out:1.5});snd('pluck','ket',{f:659});

film(t=>{
 cam([[0,0,3,9,.7],['ket',.6,3.4,7.5,.7],['end',.6,3.4,7.2,.7]]);      // [mốc, x, độ cao mắt, khoảng cách, vị trí mặt đất]
 backdrop('dusk');
 ball(0,1.2,1.2,COL.coral,{shadow:1});ripples();
 const p=P(0,2.4);txt('?',p[0],p[1]-110,200*pop('mo@.6'),'#ffffff',{a:win('mo@.6','ket'),glow:30});
 vignette();
});
