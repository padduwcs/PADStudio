# Chất cọ, giấy, mực

Dành cho phim mà bề mặt là một phần của ý: thấy được giấy, vệt cọ, mực in, bàn tay người vẽ. Cách dựng người và cảnh nằm ở [tranh-ve.md](tranh-ve.md).

Thêm `"libs":["paint"]` vào film.json, rồi lấy hàm cần dùng từ `paint`. Mỗi hàm chất liệu nhận một hàm vẽ `x=>{...}` (canvas thường, cỡ phim) hoặc một canvas, và trả một canvas. `seed` cho ra vân khác.

| Hàm | Ra gì |
|---|---|
| `gouache(vẽ,{rough,streak,dir})` | màu bột: mảng đục, vệt cọ theo hướng `dir`. Chỗ độ đục giảm dần thành vệt chổi khô, nên đổ bóng bằng một dải mờ dần cắt trong hình |
| `wash(vẽ,{wet,edge,strength,spread,paper})` | màu nước: loang, đọng mép, trong suốt, dán lên giấy hay chồng lên lớp khác đều được. Có `paper` thì phần có hình thành đục trên giấy ấy, để nền không lộ qua nhân vật |
| `riso([vẽ,vẽ,vẽ],{inks,paper,shift,grain})` | in tối đa ba mực, trả cả trang. Mỗi bản chỉ tính độ đục: đậm nhạt là lượng mực, hai mực chồng nhau ra màu thứ ba |
| `oil(vẽ,{sizes,detail,dir,over})` | sơn: vẽ lại bức phác kín khung bằng nhát cọ. `dir(x,y)` là góc nhát cọ, trả `null` thì cọ theo hình. `over:nền` thì `vẽ` chỉ có vật đang động, phần còn lại của nền giữ nguyên |
| `paper(màu,độ thô)` | tờ giấy |
| `paint.line(x,điểm,{w,col,shake,gap,seed})` `brush(x,điểm,{w,col,dry})` | nét bút to nhỏ theo lực tay, `gap` .2-.4 thì đứt quãng (gọi kèm `paint.` vì bộ máy đã có `line` khác); vệt cọ khô |

Bút chì, phấn, giấy cắt, khắc gỗ hay cách trộn riêng thì ghép từ các hàm này, từ `c` và `shader`.

## Chất liệu đổi cả cách vẽ
Cùng một hình đem qua năm hàm thì chỉ ra năm lớp vân. Nghĩ theo chất liệu ngay từ lúc dựng hình:
- **Màu nước** trong, nên giấy trắng là ánh sáng và màu không cần khít nét.
- **Màu bột** đục, lớp sau che lớp trước, nên sáng tối chồng dần lên được.
- **In ít màu** thì nghĩ theo từng bản mực, và để da, mặt trơn vì hạt mực làm bẩn chi tiết nhỏ.
- **Sơn** nói bằng sáng tối. Mắt, miệng nhỏ hơn nhát cọ thì vẽ thêm lên trên sau khi sơn xong.

Phóng nhiều thì vân cũng to lên và lộ ra: cảnh cận thì vẽ riêng, hoặc phóng ngay trong hàm vẽ nhân vật.

## Nhịp vẽ lại
Vẽ mới ở mỗi khung thì mượt. Giữ mỗi hình vài khung thì ra chất vẽ tay từng tờ, càng ít hình mỗi giây càng thấy rõ, và đỡ tốn vì chất liệu tính nặng:
```js
const to=every(soHinh,s=>chatLieu(x=>be(x,s)));      // soHinh mỗi giây; chatLieu là một hàm ở bảng trên; be là hàm vẽ nhân vật
film(t=>{c.drawImage(nen,0,0);c.drawImage(to(),0,0)});
```
- Trong `every`, `seg`, `win`, `act` tự tính theo giây của hình đó, cũng là `s`. Mỗi cảnh một `every` riêng, và chỉ gọi khi cảnh đó đang hiện. Hình đầu sau chỗ cắt là hình vẽ ở nhịp trước đó, nên tư thế mới của `act` đặt sớm hơn chỗ cắt ,1 giây.
- Ít hình thì từng hình phải rõ dáng, vì không có khung nào ở giữa để đỡ.
