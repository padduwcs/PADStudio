# Chuyển động

Đọc trước khi viết `film.js`, cho mọi phim. Tên hàm và cách gọi nằm ở engine.md mục 1; tệp này nói khi nào dùng gì và vì sao.

## 1. Chọn chất chuyển động cho cả phim
Hai phim cùng hình mà khác cách động là hai phim khác nhau. Chọn một chất chính, ghi vào dòng "Chuyển động" của bảng luật (gu.md mục 1):

| Chất | Cảm giác | Làm bằng |
|---|---|---|
| Gọn, có lò xo | hiện đại, sản phẩm, đồ hoạ | `spring`, `act` với độ nảy 0-.3 |
| Nặng | vật thật, máy móc, sức mạnh | lấy đà, rơi `u=>u*u`, chạm thì nén |
| Dẻo, mềm | vui, chất lỏng, đất, vải | phần sau đi trễ hơn phần trước, đổi dáng khi đổi tốc độ |
| Trôi | mơ, buồn, thư giãn | `glide`, `sway`, không có điểm dừng rõ |
| Giật có chủ ý | thủ công, giấy cắt, punk, lỗi máy | giữ mỗi dáng 2-3 khung: `s(Math.floor(t*12)/12-t)` với `s` là một `act` |
| Đều tuyệt đối | máy, dữ liệu, thôi miên | `lin`, vòng quay, lưới lặp |

Vật khác chất liệu trong cùng phim thì động khác nhau. Đó là cách rẻ nhất để người xem *cảm* được chất liệu.

## 2. Làm cho có sức sống
- **Đà.** Trước cú mạnh, lùi ngược hướng một chút; sau cú mạnh, vượt quá rồi về. Vật nặng khởi động chậm và dừng lâu, vật nhẹ thì ngược lại.
- **Không gì dừng cùng lúc.** Thân dừng trước, phần gắn vào nó (dây, tóc, chữ phụ) dừng sau .06-.15 giây: gọi `s(-.09)` của cùng một `act`.
- **Lệch nhịp.** Nhiều món cùng loại thì cách nhau .03-.09 giây, theo một thứ tự có nghĩa: gần tới xa, trái sang phải, trầm tới bổng. Hiện cùng một lúc trông như lật trang.
- **Đường cong.** Vật sống và vật bị ném đi theo cung; máy móc và đồ hoạ mới đi thẳng.
- **Va chạm có hậu quả.** Nén .1 giây, bụi, rung, vật bên cạnh nhúc nhích. Tính điểm chạm một lần rồi cho cả hai vật dùng chung.
- **Thứ mới sinh ra từ thứ đang có.** Trước khi cho vật nào hiện ra, hỏi nó từ đâu tới: tách ra, mở ra, bay từ chỗ khác vào, bị vẽ nên. Hiện mờ dần tại chỗ là lựa chọn cuối cùng, vì người xem không hiểu nó từ đâu ra.

## 3. Bao nhiêu là đủ
- Mỗi lúc **một** chuyển động chính. Mắt đuổi theo thứ động mạnh nhất, nên thứ phụ động mạnh là cướp mất chỗ nhìn.
- Sau một cú lớn thì yên .4-.8 giây. Cả phim động đều nhau thì không còn cú nào lớn.
- **Khung không được chết, nhưng sống bằng gì thì tuỳ phim.** Tranh có không khí: cỏ, bụi, máy trôi nhẹ. Đồ hoạ: chính chuyển động của hình. Phim theo nhạc: chỉ thứ có tiếng tương ứng, vì mưa bụi động ngoài nhạc sẽ che mất nhịp. Tối giản: đứng yên hẳn một nhịp là có chủ ý.

## 4. Những chỗ hay hỏng
- **Nối hai công thức riêng** cho hai đoạn: hình giật ở chỗ nối. Gom vào một `act` hoặc `glide`.
- **Nhân `t` với một tốc độ đang đổi** (`t*tocDo(t)`): vật giật lùi, vọt tới. Phải cộng dồn sẵn ở ngoài `film()`:
```js
const DI=[0];for(let i=1;i<=D*60+60;i++)DI[i]=DI[i-1]+tocDo(i/60)/60;      // tocDo nhận giây, trả tốc độ lúc đó
const di=s=>{const x=Math.max(0,s*60),i=Math.floor(x);return lp(DI[i],DI[i+1]??DI[i],x-i)};
```
- **Mô phỏng nhớ trạng thái** (hạt, lò xo, chất lỏng tính từ khung trước): khung vẽ không theo thứ tự nên sẽ nhấp nháy. Viết thành công thức theo `t`, ví dụ tổng các cú đẩy đã qua.
- **Dùng `io` cho mọi thứ**: cái gì cũng nhẹ như nhau, phim nhạt.
- **Vòng lặp:** mọi thứ phải trở về đúng chỗ ở giây `D`. Dùng `Math.sin(2*Math.PI*n*t/D)` với `n` nguyên, hạt thì đi trọn vòng; `lead` và `tail` bằng 0. So khung đầu với khung ngay trước cuối.

## 5. Tự xét
1. `motion` rồi xem từng chỗ nó chỉ ra. Động tác quan trọng thì xem từng nhịp: `motion phim/x nong@.4`.
2. Phim nhiều nét mảnh hay giật nhanh thì soi vài khung lấy từ chính mp4 (`ffmpeg -ss 8 -i out/x.mp4 -frames:v 1 khung.png`): nén video có thể làm đứt nét mà `shots` không cho thấy.
3. Bỏ hết chuyển động đi thì phim mất gì? Không mất gì thì nó mới chỉ là trang trí.
4. Che màu và chi tiết trong đầu, chỉ nhìn cách động: có đoán ra vật nặng hay nhẹ, cứng hay mềm không?
