# Tranh vẽ tay như sách tranh

Một trang sách tranh hay vì khoảnh khắc nó chọn, rồi mới vì màu. Đặt vân giấy lên một cảnh bày nhạt thì vẫn là cảnh nhạt, nên nghĩ theo thứ tự: chuyện gì đang xảy ra, nhìn từ đâu, rồi mới vẽ bằng gì.

## Một trang
- **Chọn một việc đang dở:** sắp ngã, đang với, vừa nhận ra. Tả được bằng một câu có động từ thì mới vẽ. Đứng cạnh nhau nhìn ra khung hình chưa phải là việc.
- **Chỗ đứng của người xem kể chuyện cùng nhân vật.** Nhìn ngang tầm đứa bé, nấp sau bụi cỏ, hay từ rất xa cho nó bé tí: mỗi chỗ là một cảm giác. Các trang đều nhìn thẳng, cùng một cỡ thì thành tranh dán.
- **Chừa trống và chăm không đều.** Ít mảng lớn, chi tiết dồn về chỗ phải nhìn, nơi khác buông lỏng. Chỗ trống cũng là nơi đặt chữ.
- **Ít màu, sáng tối rõ.** Để dành một màu cho thứ quan trọng nhất, và cả trang theo một hướng nắng.

## Nhân vật là một người qua mọi trang
Vẽ lại từ đầu ở mỗi trang thì trang sau thành người khác. Viết nhân vật thành một hàm nhận dáng và trả các hình, tỉ lệ, tóc, quần áo, bảng màu ghi một chỗ; trang nào cũng gọi hàm đó. Đổi góc nhìn thì thêm nhánh trong chính hàm ấy và so hai góc cạnh nhau.

Vẽ đơn giản không có nghĩa là vẽ ẩu. Phóng to những chỗ này trước khi đi tiếp:
- Tay có cầm thật, chân có đứng thật không, sức nặng dồn về đâu?
- Tay chui ra từ ống tay áo, chân nằm trong giày, khăn vòng qua cổ. Một tay hay chân là một hình liền (`tube`), không phải nhiều khúc xếp cạnh.
- Mặt còn đọc được ở cỡ nó hiện trên khung không? Nhỏ quá thì để dáng người diễn, hoặc nhìn gần hơn.

## Chất liệu
Thêm `"libs":["paint"]` vào film.json, rồi `const {layer,shape,tube,wash,...}=paint;`. Mỗi hàm nhận một hàm vẽ `x=>{...}` (canvas thường, cỡ phim) hoặc một canvas, và trả một canvas.

| Hàm | Ra gì |
|---|---|
| `gouache(vẽ,{rough,streak,dir})` | màu bột: mảng đục, vệt cọ theo hướng `dir`. Chỗ độ đục giảm dần thành vệt chổi khô, nên đổ bóng bằng một dải mờ dần cắt trong hình |
| `wash(vẽ,{wet,edge,strength,spread,paper})` | màu nước: loang, đọng mép, trong suốt, dán lên giấy hay chồng lên lớp khác đều được. Có `paper` thì phần có hình thành đục trên giấy ấy, để nền không lộ qua nhân vật |
| `riso([vẽ,vẽ,vẽ],{inks,paper,shift,grain})` | in tối đa ba mực, trả cả trang. Mỗi bản chỉ tính độ đục: đậm nhạt là lượng mực, hai mực chồng nhau ra màu thứ ba |
| `oil(vẽ,{sizes,detail,dir,over})` | sơn: vẽ lại bức phác kín khung bằng nhát cọ. `dir(x,y)` là góc nhát cọ, trả `null` thì cọ theo hình. `over:nền` thì `vẽ` chỉ có vật đang động, phần còn lại của nền giữ nguyên |
| `paper(màu,độ thô)` | tờ giấy |
| `paint.line(x,điểm,{w,col,shake,gap,seed})` `brush(x,điểm,{w,col,dry})` | nét bút to nhỏ theo lực tay, `gap` .2-.4 thì đứt quãng (gọi kèm `paint.` vì bộ máy đã có `line` khác); vệt cọ khô |
| `outline(các hình,{w,col})` | viền mực cho nhiều hình chồng nhau, xếp từ sau ra trước. Mỗi phần là một Path2D, hoặc `{p,w,col,inside:x=>{}}`: `p` là mảng thì cả nhóm chung một viền (thân liền cành), `inside` vẽ nếp áo, vân gỗ, nét mặt, hình phía trước vẫn che được |
| `shape(điểm)` `tube(điểm,bề dày)` `along(điểm,bước)` | Path2D: điểm `[x,y]` thì cong, `[x,y,1]` là góc nhọn; ống thuôn; các điểm `[x,y,góc,0..1]` cách đều dọc đường, để rải lá, mũi đan, nếp vải |

`seed` cho ra vân khác. Đây là vài chất liệu có sẵn; bút chì, giấy cắt, khắc gỗ hay cách trộn riêng thì ghép từ chúng, từ `c` và `shader`.

**Chất liệu đổi cả cách vẽ.** Cùng một hình đem qua năm hàm thì chỉ ra năm lớp vân. Màu nước lấy giấy trắng làm ánh sáng, bỏ trống được thì bỏ, màu và nét không cần khít nhau. Màu bột nói bằng mảng. In ít màu thì nghĩ theo từng bản mực ngay từ đầu, và để da, mặt trơn vì hạt mực làm bẩn chi tiết nhỏ. Sơn nói bằng sáng tối; mắt, miệng nhỏ hơn nhát cọ thì vẽ thêm lên trên sau khi sơn xong.

## Cho tranh sống
Nền vẽ một lần ở ngoài `film()`. Vật đang động vẽ lại 8-12 lần mỗi giây, giữa hai lần giữ nguyên, trông như vẽ tay từng tờ và dựng cũng nhanh:
```js
const {paper,layer,wash,outline,shape,tube,every}=paint,giay=paper('#fbf7ec');
const nen=layer(x=>{x.drawImage(giay,0,0);x.drawImage(wash(k=>{k.fillStyle='#8fae9c';k.fill(shape([[-40,700],[900,640],[1960,720],[1960,1120,1],[-40,1120,1]]))},{wet:.6}),0,0)});
const HINH=s=>{const y=-60*Math.abs(Math.sin(s*3));return[{p:shape([[900,700+y],[960,560+y],[1040,560+y],[1090,700+y]]),m:'#d8432f'},{p:tube([[1040,600+y],[1120,560+y*1.4]],[40,26]),m:'#e9b48c'}]};   // từ sau ra trước
const be=every(12,s=>{const h=HINH(s);return layer(x=>{x.drawImage(wash(k=>h.forEach(q=>{k.fillStyle=q.m;k.fill(q.p)}),{paper:giay,wet:.3,spread:14}),0,0);x.drawImage(outline(h),0,0)})});
film(t=>{c.drawImage(nen,0,0);c.drawImage(be(),0,0)});
```
- Trong `every`, `seg`, `win`, `act` tự tính theo giây của hình đó, cũng là `s`. Mỗi cảnh một `every` riêng, và chỉ gọi khi cảnh đó đang hiện. Hình đầu sau chỗ cắt là hình vẽ ở nhịp trước đó, nên tư thế mới của `act` đặt sớm hơn chỗ cắt ,1 giây.
- Ít hình mỗi giây thì từng hình phải rõ dáng: có lấy đà, có hình quá đà, rồi giữ lại một lúc. Đung đưa đều đều suốt cảnh chưa phải là diễn.
- Phần nhỏ quanh nhân vật cũng sống: mưa, khói, cỏ, ánh nước. Thứ này mang nhịp riêng, chậm hơn việc chính.
- Máy lia thì dời các lớp đã vẽ, lớp gần đi nhanh hơn, vẽ nền rộng hơn khung. Phóng nhiều thì vân cũng to lên và lộ ra: cảnh cận thì vẽ riêng, hoặc phóng ngay trong hàm vẽ nhân vật.
- Tranh vẽ bằng `c` nên `check` chưa biết: khai nhân vật bằng `mark`.
