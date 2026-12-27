# Đạo diễn và dựng

Đọc khi phim có từ hai cảnh trở lên. Đạo diễn là chọn cho người xem **thấy gì, từ đâu, vào lúc nào**. Dựng là chọn **khi nào rời đi và sang đâu**. Cả hai quyết trên giấy, trước khi viết mã.

## 1. Viết danh sách cú máy trước
Mỗi cú một dòng: tên, số giây, người xem nhận được gì, cỡ cảnh, góc, máy hay vật chuyển động, mắt đang ở đâu khi cú kết thúc.

```
dong  1,7s  sắp trễ        cận đồng hồ, nghiêng     kim giật          mắt ở giữa
mat   0,9s  hoảng          cận mắt                   mắt mở to         mắt ở phải
chay  1,9s  chạy hết sức   toàn thân, nghiêng nhẹ    nền lao ngược     mắt ở phải
xa    2,9s  nhầm tàu rồi   toàn cảnh rất rộng, tĩnh  tàu đi về trái    mắt theo cửa sổ
```
Mỗi cú làm **một** việc. Bỏ cú đó mà chuyện vẫn hiểu và cảm xúc vẫn vậy thì bỏ.

## 2. Đạo diễn
- **Cỡ cảnh có nghĩa.** Rộng: ở đâu, nhỏ bé, cô đơn, vỡ lẽ. Trung: đang làm gì. Cận: cảm xúc, chi tiết quyết định. Quay cả phim ở một cỡ là lỗi hay gặp nhất.
- **Góc máy có nghĩa.** Nghiêng 5-12° cho căng thẳng, thẳng băng cho bình yên hoặc khô khan. Từ dưới lên cho to lớn, thẳng từ trên xuống cho sắp đặt, bản đồ. Nghiêng mọi cảnh thì không còn cảnh nào căng.
- **Máy quay cần lý do.** Tiến vào khi điều gì đó trở nên quan trọng, lùi ra để lộ bối cảnh, đứng yên khi vật đã chuyển động mạnh. Cú dài thì trôi rất nhẹ (phóng 3-8%) cho khỏi chết hình.
- **Giữ hướng.** Nhân vật đang đi sang phải thì mọi cú sau vẫn sang phải. Đổi hướng là một thông tin: quay về, thua, nhầm.
- **Giấu rồi mới lộ.** Cho thấy hậu quả trước nguyên nhân, một phần trước toàn thể, bóng trước vật. Người xem phải tự hỏi một câu trước khi được trả lời.
- **Cao trào gần, vỡ lẽ xa.** Đỉnh điểm ở cận cảnh, còn câu chốt (nhất là hài) thường mạnh nhất ở cảnh rộng, tĩnh, ngay sau một chuỗi nhanh.
- **Một vật dẫn cả phim.** Một hình, một màu hay một ánh sáng đi xuyên mọi cảnh thì phim rời vẫn thành một.

## 3. Dựng
**Vì sao cắt.** Chỉ cắt khi cú mới cho thêm điều gì. Năm cách nối, xếp theo mức nên dùng:

| Cách | Khi nào | Làm |
|---|---|---|
| Cắt giữa động tác | đang có hành động | cú trước dừng giữa động tác, cú sau tiếp đúng đoạn đó từ góc khác |
| Cắt khớp hình | nối hai nơi, hai thời điểm | vật ở cú sau cùng chỗ, cùng cỡ, cùng dáng với vật ở cú trước, trong đúng khung cắt |
| Cắt chênh cỡ | nhấn mạnh | nhảy từ rất rộng sang rất cận hoặc ngược lại |
| Hoà, loang | thời gian trôi, giấc mơ, nhịp chậm | 0,8-1,2 giây, **cả hai cảnh vẫn chuyển động** trong lúc hoà |
| Tối đen | kết một chương | dùng một lần |

- Một phim chỉ một kiểu chuyển đặc biệt, thuộc về phong cách của nó (mực thấm, khung truyện trượt vào). Lật trang, xoay, trượt ngẫu nhiên là dấu hiệu nghiệp dư.
- **Mắt không phải đi tìm.** Chỗ nhìn ở khung đầu của cú sau nằm gần chỗ mắt đang ở cuối cú trước. Muốn gây sốc thì mới làm ngược lại.
- **Hai cú liền nhau phải khác hẳn** về cỡ hoặc góc. Khác một chút trông như giật hình.
- **Vào cú là đã chuyển động.** Đừng để cú nào mở đầu bằng nửa giây đứng yên; bắt đầu động tác trước điểm cắt.
- **Nhịp dài ngắn.** Cú gấp 0,7-1,5 giây, cú kể 2-4, cú tĩnh 4-6. Hình mới cần ít nhất 0,7 giây để hiểu, chữ cần đủ thời gian đọc hai lần. Càng gần đỉnh càng ngắn, rồi cho một cú dài để thở. Cú nào cũng dài bằng nhau là phim trình chiếu, trừ khi cố ý theo phách nhạc.
- **Tiếng nối hình.** Cho tiếng của cảnh sau vào sớm 0,1-0,3 giây. Trước cú va lớn, bớt tiếng. Phim theo nhạc thì cắt đúng `beatAt(n)`.

## 4. Viết trong film.js
Mỗi cú một hàm, một chỗ duy nhất chọn cú. Tính thời gian từ mốc của cú, nên đổi độ dài trong `film.json` là phim tự khớp.
```js
const CU={
 dong(t,u){...},                         // u: 0..1 trong cú này
 chay(t,u){...},
};
const TEN=Object.keys(CU);
film(t=>{let i=0;while(i<TEN.length-1&&t>=at(TEN[i+1]))i++;CU[TEN[i]](t,seg(TEN[i],TEN[i]+'$',lin))});
```
Hoà hai cảnh: vẽ cảnh trước, vẽ cảnh sau vào một canvas phụ, khoét bằng mặt nạ (`globalCompositeOperation='destination-in'`), rồi đặt chồng lên. Mặt nạ làm từ `fbm` so với một ngưỡng tăng theo `t` thì ra mực thấm hoặc giấy cháy.

3D: mỗi cú một `g.look` riêng, và dẫn mắt bằng chỗ nét, xem "Ống kính" trong 3d.md.

## 5. Tự xét
1. `shots` ở giữa từng cú: đọc ảnh ghép như truyện tranh không lời, có hiểu chuyện không? Có ba cỡ cảnh trở lên không?
2. `motion phim/x <mốc cắt>`: nhìn khung ngay trước và ngay sau. Mắt có phải chạy ngang màn hình không? Khớp hình có khớp thật không?
3. `motion` báo ĐỔI VỌT ở đúng điểm cắt là bình thường; ở chỗ khác thì phải xem.
4. Bỏ thử từng cú một trong đầu. Cú nào bỏ được thì bỏ.
