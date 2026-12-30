# Tra cứu bộ máy vẽ

Mọi tên dưới đây dùng thẳng trong `film.js`. Riêng `t` chỉ có trong `film(t=>...)`; hàm viết bên ngoài thì truyền `t` vào hoặc dùng `HH.t`. Màu là `'#rrggbb'`. **Mốc** là số giây hoặc chuỗi: `'id'` đầu câu, `'id$'` cuối câu, `'id@.4'` 40% câu, `'end'` hết phim, cộng trừ giây `'id$-0.2'`, nối được nhiều lần.

Mục lục: Cách viết film.js · Thời gian · Máy quay và thế giới · Phông · Khối · Nét · Tranh và vân · Chữ và đồ thị · Tiếng · film.json · Phông chữ và thư viện ngoài · Tốc độ

## Cách viết film.js
```js
const nguon=[...];                         // dữ liệu tĩnh tính một lần
music('mo-mang');play('harp','E5 G5 C6','sang+.4');snd('vat/glass_01','nong');
film(t=>{
 cam([[0,0,3,9,.7],['sang',1,3.4,7,.7]]);  // 1 trạng thái và máy quay
 backdrop('dusk');                         // 2 xa trước, gần sau
 box(-1,1,2,{mat:'stone',lit:1-.6*win('sang','ket')});
 const p=P(0,2);txt('2',p[0],p[1]-80,120*pop('sang+.4'),COL.amber);  // 3 chữ gắn vào vật
 vignette();
});
```
- **Khung hình là hàm thuần của `t`.** Phim được vẽ song song và không theo thứ tự, nên biến nhớ từ khung trước (`x+=v`) sẽ nhấp nháy. Tính vị trí từ `t`, hạt dùng `rnd(k)`.
- **Bám mốc, không viết số giây cứng**: `seg('nong@.3','nong$')`. Sửa lời thì hình tự khớp lại.
- **Neo chữ bằng `P(...)`** để chữ đi theo vật khi máy quay di chuyển.
- **Các hàm có sẵn chỉ là điểm xuất phát.** `c` là canvas thường, vẽ gì cũng được. Thứ quan trọng nhất của phim nên được vẽ riêng theo bộ luật của phim, và mỗi phim có không gian riêng: `backdrop`, `box` để nguyên thì phim nào cũng giống nhau.
- Khổ dọc: chừa khoảng 12% dưới và 8% trên cho nút của ứng dụng. Chữ từ cỡ 40, số chính 120-270.

Vướng cách ghép mọi thứ lại thì xem một phim hoàn chỉnh 30 giây: [film.js](../../assets/vi-du-hung-nuoc-mua/film.js).

## Thời gian (đều tính tại khung đang vẽ)
| Hàm | Trả về |
|---|---|
| `at(mốc)` | số giây |
| `seg(a,b,ease=io)` | 0→1 giữa hai mốc. ease: `io lin out smooth` |
| `win(a,b,f=.4)` | hiện dần ở a, tắt dần sau b |
| `pop(a,d=.4)` | 0→1 nảy nhẹ, để nhân với cỡ |
| `kick(a,k=9)` | 1 rồi tắt nhanh, cho cú nhấn |
| `spring(a,d=.5,nảy=0)` | 0→1 kiểu lò xo từ mốc a, tự yên sau khoảng d giây. Nảy 0 là không vượt, .15 nhẹ, .3 rõ |
| `press(a,b=a)` | nút bị nhấn ở a, thả ở b: 0→1→0, bật quá một chút khi thả |
| `rnd(n)` | ngẫu nhiên cố định 0..1 theo n (thay Math.random) |
| `lp(a,b,u)` `cl(x,0,1)` | nội suy, chặn khoảng |
| `fly(p,q,u,lift=150)` | điểm trên cung bay từ p tới q |

**Chuyển động nối liền: `act`.** Máy quay hay một vật đổi trạng thái nhiều lần thì gom hết vào một bộ số, đừng viết công thức riêng cho từng đoạn: chỗ nối hai công thức là nơi hình bị giật.
```js
const hop=act({x:-260,y:0,sq:0},[                                  // trạng thái đầu
 [0,2.7,{x:520}],['nhay',.4,{sq:.3}],                              // [mốc, giây, {đích}, ease]
 ['nhay+.42',.36,{y:190,sq:0},out],['nhay+.78',.32,{y:0},u=>u*u]]);
film(t=>{const s=hop(),tre=hop(-.09);/* thân theo s; phần mềm đi sau thì theo tre */});
```
| Hàm | Việc |
|---|---|
| `act(đầu,động tác)` → `s(dt)` | động tác mới đi tiếp từ chỗ đang đứng nên luôn liền. `s(-.09)` là trạng thái 0,09 giây trước. Giá trị là số hoặc mảng số (lồng nhau cũng được). Giây 0 là đổi tức thì, dùng để cắt máy quay. Ease là một số thì thành lò xo với độ nảy đó: `['mo',.5,{y:0},.15]` |
| `bend(gốc,đích,l1,l2,phía)` | tay đòn hai khúc, trả `[gốc,khớp,đầu mút]` |
| `steps(quãngĐường,dàiBước,nhấc)` | chỗ hai bàn chân, chân trụ không trượt |
| `blink(k)` | chớp mắt: 0 mở, 1 nhắm |
| `talk('id',...)` | độ to 0..1 của giọng đọc câu đó, cho miệng hay sóng âm |

## Máy quay và thế giới
x sang phải, y lên cao, z về phía người xem, mặt đất y=0.
- `cam([[mốc,x,caoMắt,xa,đất],...])`: `đất` là vị trí mặt đất trên khung, 0 trên cùng, 1 dưới cùng. Một bộ duy nhất: `cam([x,cao,xa,đất])`. Mắt cao hơn vật thì thấy mặt trên.
- `P(x,y,z=0)` → `[sx,sy,tỉLệ]`: đổi thế giới ra màn hình. Bề ngang thấy được ≈ `W/P(0,0)[2]` (khổ dọc: xa×0,72; khổ ngang 16:9: xa×1,28).
- `W H` khổ hình, `U` = cạnh ngắn/1080: nhân `U` với mọi khoảng cách pixel. Đừng gọi `c.setTransform`; dùng save/translate/scale/restore.
- `order(ds,xf)` xếp vật từ xa tâm vào gần tâm trước khi vẽ `box`. Bản thân máy không tự xếp lớp: vẽ xa trước, gần sau.
- `glide([[mốc,a,b,...],...])` → `[a,b,...]`: lướt liền qua các mốc, không dừng ở mốc giữa, không vọt quá. Mốc phải xếp theo thứ tự thời gian; hai mốc liền nhau cùng giá trị là đứng yên. `glide(mốc,s)` hỏi ở giây `s` bất kỳ, dùng được ngoài `film()`. Dùng cho máy quay một cú liền, độ sáng, chỗ nét.

Cảnh vẽ phẳng thì không cần `cam`: tự làm máy quay bằng `const may=act({x:540,y:960,z:1},[...])`, rồi trong `film()` gọi `c.save();c.translate(W/2,H/2);c.scale(s.z,s.z);c.translate(-s.x,-s.y)`, vẽ cảnh, `c.restore()`. Rung khi va chạm: cộng `kick(mốc)*18*Math.sin(t*70)` vào `x`.

## Phông
- `backdrop(tên,{...ghi đè})`: có đất `dusk day dawn lab sea`; phẳng `space board paper`. Ghi đè được `sky:[3 màu] glow glowA cloud:[2] cloudA hill:[2] ground:[3] star:1 grid`. Bỏ `ground` thì thành phông phẳng. `day`, `paper` là nền sáng: chọn chữ đậm màu.
- `ripples()` mặt đất ướt · `reflect(x0,x1,cao,màu,a)` bóng phản chiếu · `vignette(.62)` tối góc, vẽ cuối
- `rain(a,{n,len,w,al,sp,seed})` · `dust(n,màu,a,{vx,vy,size})` bụi, tuyết, bọt · `shaft([4 điểm],màu,a)` tia sáng

## Khối (toạ độ thế giới)
- `box(x0,x1,cao,{mat,col,y,z,dp=1.6,lit=1,a,unit,rim,shadow})` mat: `brick stone wood metal soil ice plain`. `lit` 0..1 để làm chìm vật không nói tới.
- `ball(x,y,r,màu,{z,lit,glow,rim,shadow,a,lx,ly})` lx,ly: hướng sáng (-1..1) · `cyl(x,r,cao,màu,{y,z,glass,lit,a})` trụ, cốc
- `water(x0,x1,mặt,{bed:[[x,y],...],col,rough,dp})` bed: đáy từ trái sang phải

## Nét (toạ độ màn hình)
- `line(điểm[],màu,w=5,{u,a,glow,dash})` u: vẽ dần 0→1; màu có thể là mảng `[m1,m2,...]` để chuyển dần dọc nét · `arrow(p,q,màu,w,{u,a,glow})` · `poly(điểm[],fill,stroke,w)`
- `bez(p,giữa,q)` cung · `wave(p,q,biênĐộ,sốSóng,pha)` sóng: đều trả mảng điểm
- `flow(điểm[],n,màu,{sp,size,a,jit,len})` hạt chạy dọc đường: dòng điện, máu, nhiệt
- `dot(x,y,r,màu,a)` · `ring(x,y,r,màu,a,w,dẹt)` · `blob(x,y,r,màu,a,dẹt)` quầng sáng · `cell(x,y,w,h,{a,u,col,fill})` ô phát sáng
- Màu: `rgba(m,a) mix(m1,m2,u) lighter(m,u) darker(m,u)`, dải `vg(y0,y1,[0,m],[1,m])` `hg(...)`, bảng `COL.{amber mint ice rose coral violet white}`
- `pointer(x,y,{touch,nhan,a,size,col,edge})` con trỏ chuột, đầu mũi tên ở x,y; `touch:1` là ngón tay; `nhan` lấy từ `press`
- `piece('man.png',x,y,w,h,{r,hinh,a})` một mảnh của ảnh chụp giao diện, vẽ đúng chỗ của nó; `r` bo góc, `hinh:()=>...` tự vẽ đường viền
- `c` là canvas 2D thường, vẽ gì cũng được. Ảnh khai ở `images` là `img['a.png']`. Đoạn video khai ở `videos` thì `clip('a.mp4',s)` là khung hình của nó ở giây `s`, dùng như một ảnh: `c.drawImage(clip('a.mp4',t-at('sang')),0,0,W,H)`; hết đoạn thì giữ khung cuối, `clip('a.mp4')` trả `{D,fps,w,h}`. Tiếng của đoạn gọi riêng bằng `snd('file',...)`

## Tranh và vân
- `noise(x,y,k)` `fbm(x,y,k,n=5)` nhiễu mềm 0..1, `k` là số hạt giống · `sway(x,y,nhanh=1)` gió, khoảng -1..1
- `sheet(w,h,(u,v,i,j)=>[r,g,b,a])` tranh vẽ từng điểm ảnh, gọi ngoài `film()`, rồi `c.drawImage(tranh,x,y,rộng,cao)` · `grain(a=.12,cỡ=2)` hạt giấy, vẽ gần cuối
- `shader(...)` vẽ từng điểm ảnh ở mỗi khung (chất lỏng, khói): do-hoa.md · màu bột, màu nước, nét mực, in, sơn: chat-lieu.md

## Chữ và đồ thị
- `txt(s,x,y,cỡ,màu,{a,glow,w=800,align,raw,font,halo})` (chữ có bóng mềm cho dễ đọc, `halo:0` thì bỏ, phim `ui` thì mặc định không có) hiểu `x^2`, `H_{2}O`; muốn in nguyên dấu `^ _` thì `raw:1`. x,y là pixel; cỡ tự nhân U.
- `wrap(s,x,y,cỡ,màu,rộng)` tự xuống dòng, cả chữ Trung, Nhật, Thái · `width(s,cỡ,w,phông)` · `caption(y,cỡ=44)` phụ đề câu đang đọc (gọi sau `vignette()` để không bị tối)
- `eq([{s,col,at,from:[x,y],dur}],x,y,cỡ,{a})` hàng công thức; `from` cho từng phần bay ra từ vật nó đại diện
- `m=axes(x,y,w,h,[x0,x1],[y0,y1],{u,xl,yl,tx:[],ty:[]})` rồi `plot(m,x=>...,a,b,màu,{u,fill})` trả về đầu bút; x,y là góc dưới trái
- `mark(tên,x,y,w,h)` khai khung một vật tự vẽ để `check` báo khi hai vật đè nhau hoặc ra ngoài. `box ball cyl arrow` và vật 3D tự khai. Toạ độ là của màn hình, không tính `c.translate`, `c.scale` đang bật. Hai vật vốn chồng nhau (mèo sau bể kính) thì khai cùng một tên, hoặc chỉ khai vật chính

## Tiếng, gọi ngoài `film()`
- `music('mo-mang',{g,from,to,in,out,skip})` nhạc nền (`in`, `out`: vào dần, tắt dần mấy giây; `skip`: bỏ bao nhiêu giây đầu của tệp) · `play('harp','C5 E5 G5','mốc',{gap,d,g,pan})` nhạc cụ thật · `snd('nuoc/splash_03','mốc',{g,pan})` tiếng thật. Danh sách và cách chọn: am-thanh.md

Hỏi phách, tiếng trống, nốt trong bài nhạc: theo-nhac.md.

Tiếng tổng hợp, không cần tải: `snd(tên,mốc,{g=1,pan})`
- `f`, `notes` là Hz hoặc tên nốt (`'D5'`). Chạm: `pluck{f,d}` `bell{f}` `drop{f}` `tick` `thud{f}` `thunder{d,far}` `whoosh{d}` `chord{notes:[],d}`
- Kéo dài, thêm `{to:mốc,in,out,env:[[mốc,mức],...]}`: `rain wind flow{lo,hi} hum{f} pad{notes}`; tệp riêng: `snd('file',0,{src:'nen.wav',to:'end'})`, tự lặp cho đủ dài; bỏ `to` thì phát đúng một lần, vào ngay, hợp cho tiếng chạm; `rate` đổi nhanh chậm

`g` là hệ số nhân, 1 đã vừa tai. Nền tự hạ khi có giọng.

## film.json
`size` [rộng,cao] · `fps` 30 · `lead` .5 giây trước câu đầu · `tail` 2,8 giây sau câu cuối · `duration` ép độ dài · `font` phông cho cả phim: tên phông đã tải, hoặc một tệp trong thư mục phim · `fonts` {"Tên":"tep.ttf"} thêm phông của người dùng · `libs` ["d3-geo","rieng.js"] (xem dưới) · `images` ["a.png"] · `videos` ["a.mp4"] (để trong thư mục phim, mp4, webm, mov, có nền trong suốt cũng được) · `safe` false khi phim dọc không đăng lên ứng dụng có nút đè · `ui` true cho phim giao diện: `check` cho chữ phụ nhỏ hơn và bỏ qua chữ trượt ra ngoài khung nếu đã có lúc hiện trọn · `voice` (xem giong-doc.md; `speed` .9 đọc chậm lại) · `for` nơi đăng, `cover`, `post` (xem dang-bai.md) · `sources` ["điều đã kiểm: địa chỉ"] chép ra out/nguon.txt · `mix` {"voice":1,"music":1,"sfx":1} âm lượng riêng · `lines`: `{id, text, gap:.6, voice, speed, pitch, say, show, dur, take}`. Đoạn không lời: `{id, dur}`, nối liền đoạn sau (`gap` 0); cả phim không lời thì `lead` và `tail` cũng là 0
- `say`: cách đọc khác chữ hiện (say "xê ô hai", text "CO2"). `take`: đổi số để đọc lại câu đó. `dur`: độ dài khi không có giọng.

## Phông chữ và thư viện ngoài
- **Phông:** `font <phim> "Patrick Hand" "Baloo 2"` tải phông của Google Fonts vào thư mục phim, (ghi ở `font/fonts.json`, không đụng film.json), rồi dùng `txt(...,{font:'Patrick Hand'})`, hoặc `"font":"Patrick Hand"` cho cả phim. Lệnh báo khi phông thiếu dấu tiếng Việt. Vẽ thẳng bằng `c.font` thì ghi tên phông trong ngoặc kép.
- **Thư viện:** ghi vào `"libs"` của film.json, tự tải một lần; lệnh `libs` in danh sách (nét vẽ tay, bản đồ, xử lý số liệu). Thư viện khác: tìm bản chạy được bằng thẻ `<script>`, giấy phép cho dùng thương mại (MIT, ISC, BSD, Apache, CC0), để vào thư mục phim rồi ghi tên tệp `.js`.
- **Phim dài** thì tách hàm vẽ, dữ liệu ra tệp `.js` riêng cũng bằng `"libs"`. Tệp này nạp trước `film.js`: chỉ khai báo hàm và dữ liệu, gọi hàm của bộ máy qua `HH.` (ví dụ `HH.line`), và đặt tên khác tên của bộ máy (lệnh báo TRÙNG TÊN nếu trùng).
- Mọi thứ mượn ngoài vẫn phải là hàm thuần của `t`: thư viện tự chạy bằng đồng hồ hay ngẫu nhiên thì đặt thời điểm và `seed` bằng tay.

## Tốc độ
Bóng mờ (`glow`) và quầng lớn là thứ tốn nhất. Giữ dưới khoảng 40 nét có glow và 400 hạt mỗi khung. Tính sẵn mảng tĩnh ở ngoài `film()`.
