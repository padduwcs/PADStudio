# Tra cứu bộ máy vẽ

Mọi tên dưới đây dùng thẳng trong `film.js`. Riêng `t` chỉ có trong `film(t=>...)`; hàm viết bên ngoài thì truyền `t` vào hoặc dùng `HH.t`. Màu là `'#rrggbb'`. **Mốc** là số giây hoặc chuỗi: `'id'` đầu câu, `'id$'` cuối câu, `'id@.4'` 40% câu, `'end'` hết phim, cộng trừ giây `'id$-0.2'`, nối được nhiều lần.

Mục lục: 1 Thời gian · 2 Máy quay · 3 Phông · 4 Khối thế giới · 5 Nét màn hình · 6 Chữ và đồ thị · 7 Tiếng · 8 film.json · 9 Phông chữ và thư viện ngoài · 10 Tốc độ · 11 Vẽ bằng card đồ hoạ

## 1. Thời gian (đều tính tại khung đang vẽ)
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
| `act(đầu,động tác)` → `s(dt)` | động tác mới đi tiếp từ chỗ đang đứng nên luôn liền. `s(-.09)` là trạng thái 0,09 giây trước. Giá trị là số hoặc mảng số. Giây 0 là đổi tức thì, dùng để cắt máy quay. Ease là một số thì thành lò xo với độ nảy đó: `['mo',.5,{y:0},.15]` |
| `bend(gốc,đích,l1,l2,phía)` | tay đòn hai khúc, trả `[gốc,khớp,đầu mút]` |
| `steps(quãngĐường,dàiBước,nhấc)` | chỗ hai bàn chân, chân trụ không trượt |
| `blink(k)` | chớp mắt: 0 mở, 1 nhắm |
| `talk('id',...)` | độ to 0..1 của giọng đọc câu đó, cho miệng hay sóng âm |

Dùng những hàm này thế nào cho có sức nặng, có nhịp: chuyen-dong.md.

## 2. Máy quay và thế giới
x sang phải, y lên cao, z về phía người xem, mặt đất y=0.
- `cam([[mốc,x,caoMắt,xa,đất],...])`: `đất` là vị trí mặt đất trên khung, 0 trên cùng, 1 dưới cùng. Một bộ duy nhất: `cam([x,cao,xa,đất])`. Mắt cao hơn vật thì thấy mặt trên.
- `P(x,y,z=0)` → `[sx,sy,tỉLệ]`: đổi thế giới ra màn hình. Bề ngang thấy được ≈ `W/P(0,0)[2]` (khổ dọc: xa×0,72; khổ ngang 16:9: xa×1,28).
- `W H` khổ hình, `U` = cạnh ngắn/1080: nhân `U` với mọi khoảng cách pixel. Đừng gọi `c.setTransform`; dùng save/translate/scale/restore.
- `order(ds,xf)` xếp vật từ xa tâm vào gần tâm trước khi vẽ `box`. Bản thân máy không tự xếp lớp: vẽ xa trước, gần sau.
- `glide([[mốc,a,b,...],...])` → `[a,b,...]`: lướt liền qua các mốc, không dừng ở mốc giữa, không vọt quá. Mốc phải xếp theo thứ tự thời gian; hai mốc liền nhau cùng giá trị là đứng yên. `glide(mốc,s)` hỏi ở giây `s` bất kỳ, dùng được ngoài `film()`. Dùng cho máy quay một cú liền, độ sáng, chỗ nét. Xem dao-dien.md mục 4.

Cảnh vẽ phẳng thì không cần `cam`: tự làm máy quay bằng `const may=act({x:540,y:960,z:1},[...])`, rồi trong `film()` gọi `c.save();c.translate(W/2,H/2);c.scale(s.z,s.z);c.translate(-s.x,-s.y)`, vẽ cảnh, `c.restore()`. Rung khi va chạm: cộng `kick(mốc)*18*Math.sin(t*70)` vào `x`.

## 3. Phông
- `backdrop(tên,{...ghi đè})`: có đất `dusk day dawn lab sea`; phẳng `space board paper`. Ghi đè được `sky:[3 màu] glow glowA cloud:[2] cloudA hill:[2] ground:[3] star:1 grid`. Bỏ `ground` thì thành phông phẳng. `day`, `paper` là nền sáng: chọn chữ đậm màu.
- `ripples()` mặt đất ướt · `reflect(x0,x1,cao,màu,a)` bóng phản chiếu · `vignette(.62)` tối góc, vẽ cuối
- `rain(a,{n,len,w,al,sp,seed})` · `dust(n,màu,a,{vx,vy,size})` bụi, tuyết, bọt · `shaft([4 điểm],màu,a)` tia sáng

## 4. Khối (toạ độ thế giới)
- `box(x0,x1,cao,{mat,col,y,z,dp=1.6,lit=1,a,unit,rim,shadow})` mat: `brick stone wood metal soil ice plain`. `lit` 0..1 để làm chìm vật không nói tới.
- `ball(x,y,r,màu,{z,lit,glow,rim,shadow,a,lx,ly})` lx,ly: hướng sáng (-1..1) · `cyl(x,r,cao,màu,{y,z,glass,lit,a})` trụ, cốc
- `water(x0,x1,mặt,{bed:[[x,y],...],col,rough,dp})` bed: đáy từ trái sang phải

## 5. Nét (toạ độ màn hình)
- `line(điểm[],màu,w=5,{u,a,glow,dash})` u: vẽ dần 0→1; màu có thể là mảng `[m1,m2,...]` để chuyển dần dọc nét · `arrow(p,q,màu,w,{u,a,glow})` · `poly(điểm[],fill,stroke,w)`
- `bez(p,giữa,q)` cung · `wave(p,q,biênĐộ,sốSóng,pha)` sóng: đều trả mảng điểm
- `flow(điểm[],n,màu,{sp,size,a,jit,len})` hạt chạy dọc đường: dòng điện, máu, nhiệt
- `dot(x,y,r,màu,a)` · `ring(x,y,r,màu,a,w,dẹt)` · `blob(x,y,r,màu,a,dẹt)` quầng sáng · `cell(x,y,w,h,{a,u,col,fill})` ô phát sáng
- Màu: `rgba(m,a) mix(m1,m2,u) lighter(m,u) darker(m,u)`, dải `vg(y0,y1,[0,m],[1,m])` `hg(...)`, bảng `COL.{amber mint ice rose coral violet white}`
- `pointer(x,y,{touch,nhan,a,size,col,edge})` con trỏ chuột, đầu mũi tên ở x,y; `touch:1` là ngón tay; `nhan` lấy từ `press`
- `piece('man.png',x,y,w,h,{r,hinh,a})` một mảnh của ảnh chụp giao diện, vẽ đúng chỗ của nó; `r` bo góc, `hinh:()=>...` tự vẽ đường viền
- `c` là canvas 2D thường, vẽ gì cũng được. `img['a.png']` là ảnh khai trong film.json.

## 6. Chữ và đồ thị
- `txt(s,x,y,cỡ,màu,{a,glow,w=800,align,raw,font,halo})` (chữ có bóng mềm cho dễ đọc, `halo:0` thì bỏ, phim `ui` thì mặc định không có) hiểu `x^2`, `H_{2}O`; muốn in nguyên dấu `^ _` thì `raw:1`. x,y là pixel; cỡ tự nhân U.
- `wrap(s,x,y,cỡ,màu,rộng)` tự xuống dòng, cả chữ Trung, Nhật, Thái · `width(s,cỡ,w,phông)` · `caption(y,cỡ=44)` phụ đề câu đang đọc (gọi sau `vignette()` để không bị tối)
- `eq([{s,col,at,from:[x,y],dur}],x,y,cỡ,{a})` hàng công thức; `from` cho từng phần bay ra từ vật nó đại diện
- `m=axes(x,y,w,h,[x0,x1],[y0,y1],{u,xl,yl,tx:[],ty:[]})` rồi `plot(m,x=>...,a,b,màu,{u,fill})` trả về đầu bút; x,y là góc dưới trái
- `mark(tên,x,y,w,h)` khai khung một vật tự vẽ để `check` báo khi hai vật đè nhau hoặc ra ngoài. `box ball cyl arrow` và vật 3D tự khai. Toạ độ là của màn hình, không tính `c.translate`, `c.scale` đang bật. Hai vật vốn chồng nhau (mèo sau bể kính) thì khai cùng một tên, hoặc chỉ khai vật chính

## 7. Tiếng, gọi ngoài `film()`
- `music('mo-mang',{g,from,to,in,out,skip})` nhạc nền (`in`, `out`: vào dần, tắt dần mấy giây; `skip`: bỏ bao nhiêu giây đầu của tệp) · `play('harp','C5 E5 G5','mốc',{gap,d,g,pan})` nhạc cụ thật · `snd('nuoc/splash_03','mốc',{g,pan})` tiếng thật. Danh sách và cách chọn: am-thanh.md

**Hình theo nhạc** (chọn tiếng nào, dựng ra sao: dung-chung/theo-nhac.md). Gọi `music(...)` trước, rồi dùng ở cả trong lẫn ngoài `film()`: `beatAt(n)` giây của phách thứ n, đếm từ 0, dùng được như mốc: `pop(beatAt(8))` · `beatNow()` đang ở phách nào, có phần lẻ · `pulse(4,k=9)` dâng nhanh tới 1 đúng đầu mỗi 4 phách rồi tắt dần. Bốn phách là một ô nhịp, bốn ô là một câu nhạc: đổi cảnh ở phách 16, 32, 48. `shots` in số phách và độ dài một phách. Nhạc của người dùng thì chạy `song <phim> nhac.mp3` trước: máy tự nghe ra nhịp, phách 1, các đoạn, rồi in sẵn dòng `music(...)` và `lines` (mỗi đoạn nhạc là một mốc). Nghe sai nhịp thì tự khai: `music('nhac.mp3',{bpm:120,first:.2})`, `first` là giây của phách đầu. `skip:40` là bắt đầu từ giây 40 của bài.

Có tệp nhạc thì dùng thêm được (`s` là giây của phim, bỏ trống là khung đang vẽ; hỏi `s` sớm hơn để có vệt, sóng lan):
| Hàm | Trả về |
|---|---|
| `hit('bass',k=9,s)` | nhấn 1 rồi tắt theo **tiếng trống thật**: `bass` trống trầm (nhạc không có trống trầm thì là tiếng đàn bass), `snare` tiếng vỗ, `hat` lách cách. Nhạc hay đảo phách (drill, trap) thì dùng cái này, `pulse` sẽ lệch tai |
| `hits('bass',từ,đến)` | danh sách `[giây,mạnh]`, để mỗi tiếng trống sinh ra một vật |
| `notes(từ,đến,{low,high,min})` | từng nốt nghe được `{t,k,v,d}`: giây, phím đàn (60 là đô giữa), mạnh 0..1, ngân bao lâu; các nốt bấm cùng lúc có chung `t`. Cho mọi nhạc có cao độ, kể cả ban nhạc có trống. Lần đầu tải 2 MB. Giờ rất chính xác, gần như không sót lúc nào có tiếng; phím thì với bản thu piano đúng khoảng 8 nốt trong 10, nhiều nhạc cụ chồng nhau thì kém hơn. `min:.05` bỏ nốt quá mờ |
| `sung()` | lời hát đã dò bằng lệnh `lyrics`: từng câu `{text,t,e,words:[{w,t,e}]}`, giây của phim. Câu bị cắt dở ở đầu hay cuối đoạn nhạc thì bỏ |
| `word(w,()=>{...})` | mọi nét vẽ bên trong là chữ `w` của lời hát, để `check` xét chữ có hiện đúng lúc và đọc được không |
| `follow('tên',danh sách)` | khai những tiếng mà hình bám theo (giây, hoặc kết quả của `hits`, `notes`) để `motion` đo xem hình có đáp lại đúng lúc không |
| `level('all',s)` | độ to 0..1; `bass mid high` là từng dải, giọng hát và đàn nằm ở `mid` |
| `spec(i,s)` | độ to của dải thứ i, 0 trầm nhất tới 23 cao nhất |
| `scope(n=256,{dur=.03,s,soft,fit})` | dạng sóng thật của bài quanh giây `s`: n số -1..1, dài `dur` giây, luôn bắt đầu ở chỗ sóng đi lên qua 0 để hình không trôi loạn. `soft:4` vuốt gai, `fit:1` đưa về cùng một cỡ |
| `part(s)` | đoạn nhạc: `{id,i,u,from,to,power,rise}`, `u` là đã đi được bao nhiêu; `parts()` là mọi đoạn |

Tiếng tổng hợp, không cần tải: `snd(tên,mốc,{g=1,pan})`
- `f`, `notes` là Hz hoặc tên nốt (`'D5'`). Chạm: `pluck{f,d}` `bell{f}` `drop{f}` `tick` `thud{f}` `thunder{d,far}` `whoosh{d}` `chord{notes:[],d}`
- Kéo dài, thêm `{to:mốc,in,out,env:[[mốc,mức],...]}`: `rain wind flow{lo,hi} hum{f} pad{notes}`; tệp riêng: `snd('file',0,{src:'nhac.mp3',to:'end'})`

`g` là hệ số nhân, 1 đã vừa tai. Nền tự hạ khi có giọng.

## 8. film.json
`size` [rộng,cao] · `fps` 30 · `lead` .5 giây trước câu đầu · `tail` 2,8 giây sau câu cuối · `duration` ép độ dài · `font` phông cho cả phim: tên phông đã tải, hoặc một tệp trong thư mục phim · `fonts` {"Tên":"tep.ttf"} thêm phông của người dùng · `libs` ["d3-geo","rieng.js"] (mục 9) · `images` ["a.png"] · `safe` false khi phim dọc không đăng lên ứng dụng có nút đè · `ui` true cho phim giao diện: `check` cho chữ phụ nhỏ hơn và bỏ qua chữ trượt ra ngoài khung nếu đã có lúc hiện trọn · `voice` (xem giong-doc.md; `speed` .9 đọc chậm lại) · `for` nơi đăng, `cover`, `post` (xem dang-bai.md) · `sources` ["điều đã kiểm: địa chỉ"] chép ra out/nguon.txt · `mix` {"voice":1,"music":1,"sfx":1} âm lượng riêng · `lines`: `{id, text, gap:.6, voice, speed, pitch, say, show, dur, take}`. Đoạn không lời: `{id, dur}`, nối liền đoạn sau (`gap` 0); cả phim không lời thì `lead` và `tail` cũng là 0
- `say`: cách đọc khác chữ hiện (say "xê ô hai", text "CO2"). `take`: đổi số để đọc lại câu đó. `dur`: độ dài khi không có giọng.

## 9. Phông chữ và thư viện ngoài
- **Phông:** `font <phim> "Patrick Hand" "Baloo 2"` tải phông của Google Fonts vào thư mục phim, (ghi ở `font/fonts.json`, không đụng film.json), rồi dùng `txt(...,{font:'Patrick Hand'})`, hoặc `"font":"Patrick Hand"` cho cả phim. Lệnh báo khi phông thiếu dấu tiếng Việt. Vẽ thẳng bằng `c.font` thì ghi tên phông trong ngoặc kép.
- **Thư viện:** ghi vào `"libs"` của film.json, tự tải một lần; lệnh `libs` in danh sách (nét vẽ tay, bản đồ, xử lý số liệu). Thư viện khác: tìm bản chạy được bằng thẻ `<script>`, giấy phép cho dùng thương mại (MIT, ISC, BSD, Apache, CC0), để vào thư mục phim rồi ghi tên tệp `.js`.
- **Phim dài** thì tách hàm vẽ, dữ liệu ra tệp `.js` riêng cũng bằng `"libs"`. Tệp này nạp trước `film.js`: chỉ khai báo hàm và dữ liệu, gọi hàm của bộ máy qua `HH.` (ví dụ `HH.line`), và đặt tên khác tên của bộ máy (lệnh báo TRÙNG TÊN nếu trùng).
- Mọi thứ mượn ngoài vẫn phải là hàm thuần của `t`: thư viện tự chạy bằng đồng hồ hay ngẫu nhiên thì đặt thời điểm và `seed` bằng tay.

## 10. Tốc độ
Bóng mờ (`glow`) và quầng lớn là thứ tốn nhất. Giữ dưới khoảng 40 nét có glow và 400 hạt mỗi khung. Tính sẵn mảng tĩnh ở ngoài `film()`.

## 11. Vẽ bằng card đồ hoạ
`shader(mã,{w=W,h=H})` cho thứ phải tính từng điểm ảnh ở mỗi khung: chất lỏng, khói, trường nhiễu, biến dạng. (Tranh đứng yên thì `sheet`, vật thể khối thì 3d.md.) Gọi ngoài `film()`, trả về một hàm; trong `film()` thì `c.drawImage(ve({...}),0,0,W,H)`.
- Mã là GLSL ES 3, viết `uniform` và hàm `vec4 draw(vec2 p)`: `p` là toạ độ của phim (y đi xuống), trả màu và độ đục. Có sẵn `hash noise fbm smin`.
- Truyền giá trị theo tên: số, mảng 2-4 số, mảng của các mảng cho `vec3 a[12]` (thiếu thì là 0), màu `'#rrggbb'` cho `vec3`, ảnh hay canvas cho `sampler2D`. Mảng phải khai đủ dài và số vòng lặp cố định.
- Đưa chữ vào: vẽ chữ lên một canvas rồi truyền làm `sampler2D`. Lời hát thì bọc trong `word(...)` như thường.
- Nặng thì giảm `w,h` rồi phóng lên khi vẽ: `shader(mã,{w:W/2,h:H/2})`, lúc đó `p` chạy tới `W/2`.
