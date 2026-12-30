# Vẽ người, vật và cảnh

Hình ở đây có thể gọn hay cầu kì, trơn hay có vân, giống thật hay cách điệu; có thể vẽ bằng mã, là một bức tranh, một đoạn video, hay mỗi phần một cách. Điều đó đi theo ý của phim và thứ bạn có trong tay, tệp này không chọn thay. Kiểu ấy cần chất cọ, giấy, mực thì đọc thêm [chat-lieu.md](chat-lieu.md).

## Nhân vật là một người qua cả phim
Làm lại từ đầu ở mỗi cảnh thì cảnh sau thành người khác. Chốt tỉ lệ, tóc, quần áo, bảng màu ở một chỗ, rồi cảnh nào cũng đi ra từ đó: vẽ bằng mã thì là một hàm nhận dáng, tạo tranh thì là bức tranh mẫu đưa kèm mỗi lần. Đổi góc nhìn thì so hai góc cạnh nhau.

Đơn giản không có nghĩa là ẩu. Phóng to những chỗ này trước khi đi tiếp:
- Tay có cầm thật, chân có đứng thật không, sức nặng dồn về đâu?
- Tay chui ra từ ống tay áo, chân nằm trong giày, khăn vòng qua cổ. Một tay hay chân là một hình liền, không phải nhiều khúc xếp cạnh.
- Mặt còn đọc được ở cỡ nó hiện trên khung không? Nhỏ quá thì để dáng người diễn, hoặc nhìn gần hơn.
- Từ hình này sang hình kế, thứ không động có còn ở nguyên chỗ không? Công cụ tạo hình tự đoán mọi điều bạn không đưa cho nó, và mỗi lần đoán một khác.

## Cho hình sống
- Động tác có lấy đà, có quá đà, rồi giữ dáng lại một lúc cho người xem kịp đọc. Đung đưa đều đều suốt cảnh chưa phải là diễn.
- Phần nhỏ quanh nhân vật cũng sống: mưa, khói, cỏ, ánh nước. Thứ này mang nhịp riêng, chậm hơn việc chính.
- Máy lia thì lớp gần đi nhanh hơn lớp xa, và nền phải rộng hơn khung.
- `check` không tự nhận ra hình vẽ lên `c`: khai nhân vật bằng `mark`.

## Vẽ bằng mã
Canvas `c` tự nó đã vẽ được rất nhiều kiểu: đường cong, chuyển màu, cắt hình trong hình, hoà màu, làm mờ. Muốn dựng dáng người nhanh hơn thì thêm `"libs":["paint"]` vào film.json, rồi `const {layer,shape,tube,along,outline}=paint;`

| Hàm | Ra gì |
|---|---|
| `shape(điểm)` `tube(điểm,bề dày)` | Path2D: điểm `[x,y]` thì cong, `[x,y,1]` là góc nhọn; ống thuôn cho tay, chân, cổ, cành |
| `along(điểm,bước)` | các điểm `[x,y,góc,0..1]` cách đều dọc đường, để rải lá, mũi đan, nếp vải |
| `layer(vẽ)` | một canvas cỡ phim, để vẽ sẵn nền hay vẽ riêng một lớp; `vẽ` là `x=>{...}`, `x` là bút của canvas ấy |
| `outline(các hình,{w,col})` | viền mực cho nhiều hình chồng nhau, xếp từ sau ra trước. Mỗi phần là một Path2D, hoặc `{p,w,col,inside:x=>{}}`: `p` là mảng thì cả nhóm chung một viền (thân liền cành), `inside` vẽ nếp áo, vân gỗ, nét mặt, hình phía trước vẫn che được |

Nền đứng yên thì vẽ một lần ở ngoài `film()`, nhân vật vẽ lại theo giờ của phim:
```js
const {layer,shape,tube}=paint;
const nen=layer(x=>veNen(x));
const be=(x,s)=>{const y=-60*Math.abs(Math.sin(s*3));                    // nhận bút và giây, vẽ từ sau ra trước
  x.fillStyle=MAU.ao;x.fill(shape([[900,700+y],[960,560+y],[1040,560+y],[1090,700+y]]));
  x.fillStyle=MAU.da;x.fill(tube([[1040,600+y],[1120,560+y*1.4]],[40,26]))};
film(t=>{c.drawImage(nen,0,0);be(c,t)});
```
