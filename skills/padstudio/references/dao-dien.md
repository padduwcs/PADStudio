# Đạo diễn và dựng

Đọc khi phim có từ hai cảnh trở lên, hoặc một cảnh mà máy quay đi. Đạo diễn là chọn cho người xem **thấy gì, từ đâu, vào lúc nào**. Dựng là chọn **khi nào rời đi và sang đâu**. Cả hai quyết trên giấy, trước khi viết mã.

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
**Chọn cách nối theo nhịp phim, trước khi vẽ.** Đây là quyết định lớn nhất về dựng, và quyết sau thì phải vẽ lại.

| Nhịp phim | Cách nối | Ví dụ |
|---|---|---|
| Chậm, có không khí, ít nơi chốn | **một thế giới, một cú máy liền** (mục 4) | toàn cảnh tiến vào thuyền, xuống mặt nước, rồi lùi ra |
| Nhanh, nhiều hành động | cắt giữa động tác, lia, vật che ngang | chân nhấc khỏi vũng nước, cắt, người đang chạy |
| Đi qua nhiều nơi, một vật dẫn | cắt khớp hình, cảnh mới lan ra từ chính vật đó | mặt trời thành lòng đỏ trứng |
| Có bài nhạc giữ nhịp, nhiều hình | cắt đúng phách, dày dần theo nhạc (dung-chung/theo-nhac.md mục 5) | mỗi bốn phách một hình, tới điệp khúc thì mỗi phách |
| Đồ hoạ, trừu tượng, vòng lặp | khung đứng yên, hình tự biến thành hình kế | vòng tròn tách thành lưới, lưới gập thành chữ |

**Bốn lỗi làm phim khựng**, xếp theo mức hay gặp:
1. **Dừng rồi mới cắt.** Cú nào cũng chậm dần, đứng lại rồi mới sang cú sau. Chuyển động phải còn chạy ở cả hai bên điểm cắt: đừng dùng `io` hay `out` trọn cú cho máy quay và vật chính, dùng `.6*u+.4*smooth(u)` hoặc `glide`.
2. **Cắt giữa hai góc gần giống nhau của cùng một vật.** Mắt thấy giật chứ không thấy cắt. Hoặc đổi hẳn cỡ và góc, hoặc cho máy đi liền từ góc này sang góc kia.
3. **Hoà hai bức tranh khác nhau của cùng một nơi.** Vật bị nhân đôi, nền bị xoá đi vẽ lại. Hoà dài hơn hay mềm hơn không chữa được. Vẽ một thế giới rồi cho máy đi trong đó.
4. **Nền đổi phụt trong một khung** dù vật chính khớp. Cho cảnh mới lan ra từ vật chính trong 0,4-0,5 giây.

**Đẩy qua điểm cắt.** Cho cú trước một cái đà ở 0,15-0,25 giây cuối, cú sau nhận đúng hướng đó:
- vật lao khỏi khung bên phải, cú sau vật tiến vào từ bên trái;
- nhân vật ngước mắt lên, máy lia lên, thứ họ nhìn từ trên hạ xuống: hai cảnh trượt liền nhau như một dải trong khoảng 0,35 giây;
- cột, thân cây, cánh cửa quét ngang che kín khung đúng lúc đổi cảnh;
- khung mới trượt đè lên cảnh cũ **còn đang chạy**, đừng để lộ nền trống dù một khung.

**Luật chung**
- Chỉ cắt khi cú mới cho thêm điều gì. Lật trang, xoay, trượt ngẫu nhiên là dấu hiệu nghiệp dư; lia, che khung cũng chỉ dùng một hai lần trong phim ngắn.
- **Mắt không phải đi tìm.** Chỗ nhìn ở khung đầu của cú sau nằm gần chỗ mắt đang ở cuối cú trước. Muốn gây sốc thì mới làm ngược lại.
- **Nhịp dài ngắn.** Cú gấp 0,7-1,5 giây, cú kể 2-4, cú tĩnh 4-6. Hình mới cần ít nhất 0,7 giây để hiểu, chữ cần đủ thời gian đọc hai lần. Càng gần đỉnh càng ngắn, rồi cho một cú dài để thở.
- **Sáng tối đổi một chiều.** Sáng rồi tối rồi lại sáng trong vài giây trông như chớp.
- **Tiếng nối hình.** Cho tiếng của cảnh sau vào sớm 0,1-0,3 giây. Trước cú va lớn, bớt tiếng. Phim cắt theo nhạc thì điểm cắt theo phách, và được phép cú ngắn hơn .7 giây vì nhạc đã báo trước.

## 4. Viết trong film.js
**Phim có cắt:** mỗi cú một hàm, một chỗ duy nhất chọn cú, thời gian tính từ mốc của cú.
```js
const CU={
 dong(t,u){...},                         // u: 0..1 trong cú này
 chay(t,u){...},
};
const TEN=Object.keys(CU);
film(t=>{let i=0;while(i<TEN.length-1&&t>=at(TEN[i+1]))i++;CU[TEN[i]](t,seg(TEN[i],TEN[i]+'$',lin))});
```
Lia hay lan vòng tròn thì trong lúc chuyển vẽ cả hai cú, mỗi cú trong một `c.clip()`. Vì vậy mỗi cú phải vẽ được cả trước và sau thời gian của nó một chút.

**Phim một cú máy:** mọi thứ có một chỗ cố định trong một thế giới, chỉ máy và vài thông số đổi. `glide` đi liền qua các mốc: không dừng ở mốc giữa, không vọt quá mốc nào.
```js
const MAY=[[0,0,-150,Math.log(.27)],['cau+1.9',935,560,0],['nuoc+1.3',1385,866,Math.log(2.4)],['end',800,-45,Math.log(.3)]];
film(t=>{const[x,y,l]=glide(MAY),z=Math.exp(l),[toi]=glide([[0,0],['nuoc',.6],['end',.95]]);   // phóng theo ln thì tiến đều mắt
 c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-x,-y);theGioi(t,toi);c.restore()});
```
- Đổi góc nhìn thì đổi thông số của **cùng một vật** (vệt trăng dẹt thành tròn khi nhìn từ trên xuống), đừng vẽ vật thứ hai rồi hoà.
- Số nét của một vật giữ nguyên khi phóng to, chỉ đổi bề dày; nét thêm bớt giữa chừng sẽ lấp loé.
- Chỉ những thứ xa và mờ (núi, mây) mới được hiện dần hay tan dần giữa cú.
- 3D: `g.look(mốc,{flow:1})`, và `glide` cho cả chỗ nét lẫn độ sáng, xem 3d.md.

## 5. Tự xét
1. `shots` ở giữa từng cú: đọc ảnh ghép như truyện tranh không lời, có hiểu chuyện không? Có ba cỡ cảnh trở lên không?
2. `motion phim/x <mốc cắt>-.35` ở **từng** điểm cắt: ba khung trước đó hình có đang đứng yên không? Có vật nào bị nhân đôi, khung nào trống không? Mắt có phải chạy ngang màn hình không?
3. `motion` báo ĐỔI VỌT ở đúng điểm cắt là bình thường; ở chỗ khác thì phải xem.
4. Bỏ thử từng cú một trong đầu. Cú nào bỏ được thì bỏ.
