# Music Visualization (hình hóa nhạc)

Đọc khi bài nhạc là nhân vật chính và hình làm người xem **thấy được tiếng nhạc**: không lời đọc, không cần cốt truyện. Đích để nhắm: tắt tiếng đi vẫn đoán được nhạc lúc đó thế nào.

Tệp này chỉ dạy cách cho hình ăn với nhạc. Chủ đề, phong cách, 2D hay 3D thì chọn theo bài nhạc và ý người dùng.

## 1. Nghe trước, vẽ sau
1. **Có bài nào?** Người dùng đưa tệp. Họ nhờ chọn hộ thì tìm bài CC0 hoặc CC BY ở Free Music Archive, incompetech.com, musopen.org, đọc giấy phép ngay trên trang của bài, ghi nguồn vào `"sources"`. Bài CC BY thì nhắc người dùng kèm lời ghi công khi đăng.
2. **`new <phim> --music`, rồi `song <phim> bai.mp3`**, xem `out/nhac.jpg`. Người dùng không dặn làm cả bài thì chọn đoạn khoảng một phút có **đường đi**: mở êm, có chỗ nhạc đổi hẳn, khép trọn câu.
3. **Bám tiếng nào?** Hỏi: nghe bài này, tai người ta đi theo cái gì?

| Nhạc | Bám theo |
|---|---|
| có trống | `hits('bass')`, `hits('snare')`: tiếng trống thật. Tiếng bass trượt dài thì tự ghi giây |
| piano, đàn, không trống | `notes()`: từng nốt, cao thấp, mạnh nhẹ. Giai điệu thường là nốt cao nhất của mỗi lúc, còn lại là đệm. Xem trước bằng `song ... --notes` |
| ban nhạc nhiều nhạc cụ | cả hai: `hits` cho trống, `notes()` cho phần còn lại, chia theo âm vực (`low`, `high`): bass thường dưới phím 48, giữa là kèn, đàn, giọng, trên cùng là giai điệu |
| tiếng kéo dài, dày đặc, không tách được nốt | `level`, `spec` |

Hai nhạc cụ trùng âm vực mà cần tách: dùng ffmpeg lọc bài ra vài bản (chỉ tiếng trầm, chỉ phần khác nhau giữa hai kênh trái phải), chạy `song ... --notes` từng bản rồi so. Máy nghe ra nốt chứ không biết đó là nhạc cụ gì, nên tên gọi là bạn đoán.

`beatAt`, `pulse` đếm theo ô bốn phách: nhạc nhịp ba (valse), nhịp co giãn thì đừng dùng. `song` báo CHƯA CHẮC phách 1 thì so với nốt trầm trước khi tin.

## 2. Mỗi loại tiếng một việc
Viết bảng này trước khi vẽ, và giữ nguyên từ đầu tới cuối phim: tiếng nào, vật nào, làm gì. Người xem học được luật đó trong vài giây đầu, từ đó mắt và tai mới nhập làm một.

- **Tiếng gây ra chuyển động, không phải tô điểm thêm.** Chọn việc hợp chất tiếng. Ví dụ một phim drill: trống trầm đẩy sóng qua đồng lau, vỗ là chớp đèn, bass trượt là cả đồng rạp xuống. Một phim piano: mỗi nốt một chiếc ô bật mở, nốt cao thấp là vị trí ngang.
- **Tiếng nổi nhất giữ vật chính.** Thường là giai điệu hoặc trống. Tiếng đệm giữ những vật khác, có hình dáng hay màu riêng để nhìn là tách được. Để tiếng đệm lái vật chính thì người xem thấy phim ăn nhầm nhạc.
- **Nhạc dày bao nhiêu hình dày bấy nhiêu.** Tai nghe rõ một tiếng mà hình không đáp là hụt. Nhạc không trống thì mỗi nốt một sự việc, đừng lọc bớt cho gọn. Tiếng mờ phía sau thì bỏ qua được.
- **Thứ động mà không theo nhạc sẽ che nhịp.** Mưa, bụi, gió, và cả **nền nhiều hoa văn trôi qua khi máy đi**. Bỏ đi, hoặc để thật tối, thật chậm. Luật "luôn có chuyển động nền nhẹ" không áp dụng cho loại phim này.

## 3. Khởi động đúng lúc, phần sau tùy chất tiếng
- **Hình phải bắt đầu đổi đúng khung tiếng vang lên**, và đổi mạnh nhất ngay lúc đó. Sai lầm hay gặp nhất là làm mềm cả lúc vào: chuyển động trông đẹp mà không dính gì tới nhạc. Chỉ làm mềm lúc ra.
- Vật cần đà (ô bật, tay gõ) thì khởi động sớm khoảng .03 giây.
- Phần sau: tiếng gõ thì loé rồi tắt; tiếng trầm nặng thì đẩy một làn sóng lan đi; tiếng ngân thì giữ sáng theo độ dài của nó (`d` của nốt).
- Nốt nhanh thì hiệu ứng nhỏ, tắt trước khi nốt sau vào; không thì chúng dính thành một vệt đứng yên.
- **Đừng chớp cả khung quá 3 lần mỗi giây**: có người bị co giật vì chớp sáng. Nhạc nhanh hơn thì cho vật động, đổi cỡ, hoặc chỉ sáng ở vùng nhỏ.
- Tiếng to thì to, tiếng nhỏ thì nhỏ (`v`, hoặc số thứ hai trong `hits`).
- **Báo trước được thì báo:** nụ khép nằm chờ phía trước, mọi thứ nín lại trước lúc nhạc ập vào. Mắt đã đợi sẵn thì cú rơi trúng nhịp mới sướng.

## 4. Đường đi của cả phim
- Chỗ nhạc đổi hẳn (nhạc ập vào, buồn sang vui) thì **cả thế giới đổi theo**: ánh sáng, màu, góc máy. Dành thứ mạnh nhất cho chỗ đó.
- Giữ lại dấu vết của những tiếng đã qua (vệt lau rạp, ô nằm lại phía sau).
- Kết bằng một hình gom cả bài lại, đáp đúng câu nhạc cuối, để yên tới khi tiếng tắt.

## 5. Máy quay
- **Mặc định một cú máy liền trong một thế giới** (dao-dien.md mục 4): nhạc không ngắt thì hình cũng đừng ngắt. Muốn cắt thì cắt đúng chỗ nhạc đổi.
- **Máy cũng nghe nhạc.** Đổi góc vì nhạc sang câu mới và đáp xuống đúng tiếng mạnh, hoặc để giai điệu lái: leo thì ngả lên, thưa thì lại gần, dày thì lùi. Chọn cách hợp bài, đừng rải góc máy đều đều theo giây.
- **Ôm sát chỗ đang vang.** Khung không có mảng lớn bỏ trống, tiếng nào vang thì vật của nó phải nằm trong khung.
- Làm mềm đường máy, chặn tốc độ xoay (dưới khoảng 40° mỗi giây khi nhìn phẳng; vòng quanh một vật 3D thì xét bằng dải khung của `motion`). Lia nhanh hơn thì phải có nhoè chuyển động. Máy 3D của `g.look` tự đung đưa: thêm `still:1`.

## 6. Tiếng
Giữ nguyên bài nhạc: không thêm tiếng động, không ép độ to nhỏ. Cắt đoạn thì vào đúng đầu câu (`skip`), ra đúng cuối câu, `out` 2-3 giây.

## 7. Làm và tự xét
Khai những tiếng phim đang bám, viết ngoài `film()`:
```js
follow('giai điệu',NOI);follow('đệm',CHIM);   // danh sách giây, hoặc kết quả của hits(), notes()
```
1. **Thử đoạn khó nhất trước.** Làm xong 8-10 giây ở chỗ nhạc dày nhất rồi mới làm cả phim. Cần duyệt sớm thì đưa đoạn này kèm tiếng: ảnh tĩnh chỉ cho biết đẹp hay không, không cho biết có ăn nhạc không. Đừng dùng `--draft` để xét nhịp, bản đó chỉ có 15 khung mỗi giây.
2. **`motion`** in ra HÌNH ĐÁP LẠI NHẠC cho từng tiếng, từng đoạn. Tiếng nổi nhất phải "rõ", đoạn nào "YẾU" hay "KHÔNG THEO" thì tìm theo thứ tự: hình vào muộn hoặc vào mềm, nền động quá nhiều, hiệu ứng nhỏ quá, nốt trước chưa tắt. Tiếng nặng đẩy sóng lan dần thì con số thấp hơn là thường: xem `motion <phim> <giây của tiếng>` để tự nhìn.
   Con số này chỉ tìm chỗ hình không theo nhạc. Nó cao không có nghĩa là phim hay, và khi nhiều tiếng vang cùng lúc thì nó không biết vật nào đáp tiếng nào.
3. Chụp `shots` ở đoạn êm, đoạn dày, chỗ nhạc đổi, khung cuối: có mảng trống lớn không, có tiếng nào vang ngoài khung không?
4. Chỉ vào từng thứ đang động trong khung và hỏi: nó theo tiếng nào? Không trả lời được thì bỏ.
5. Sửa hai lần mà vẫn thấy "chưa ăn nhạc" thì đừng vá thêm: quay lại mục 1 xem đã bám đúng tiếng và đủ tiếng chưa.
