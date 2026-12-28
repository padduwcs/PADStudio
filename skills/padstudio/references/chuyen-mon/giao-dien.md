# UI/UX Animation (hoạt họa giao diện)

Đọc khi phim cho thấy một giao diện **phản hồi lại tay người dùng**: app, trang web, bảng điều khiển, màn hình thiết bị. Người xem phải cảm được dùng nó sướng tay thế nào, dù sản phẩm có khi chưa tồn tại.

Giao diện là nhân vật chính. Hình nhạt thì làm chính giao diện đẹp lên, đừng thêm cảnh vật, người hay phòng ốc quanh nó. Phần chuyển động chung nằm ở ../chuyen-dong.md. Phim hướng dẫn cách dùng một phần mềm có thật là loại khác: ở đó quan trọng là đúng từng bước, ở đây quan trọng là cảm giác.

## 1. Chốt trước khi vẽ
- **Giao diện từ đâu ra?** Người dùng có sẵn (ảnh chụp, bản thiết kế, địa chỉ trang web): làm theo mục 2. Mới có ý tưởng: bạn thiết kế, theo mục 5.
- **Máy nào?** Điện thoại: khổ dọc, ngón tay. Máy tính: khổ ngang, chuột.
- **Bắt đầu bằng `new <phim> --ui`** (thêm `--size 1080x1920` cho điện thoại): phim không giọng, 60 khung hình mỗi giây, `"ui": true`, kèm một `film.js` chạy được có sẵn tay, kéo, bấm, máy quay để sửa thành phim của bạn. `"ui": true` cho chữ phụ nhỏ hơn, và `check` không báo khi một bảng trượt đi hay máy quay phóng vào.
- `lines` là các đoạn, mỗi đoạn một thao tác.

## 2. Khi người dùng có sẵn giao diện
**Giữ đúng thiết kế của họ**: bố cục, màu, chữ, cỡ, góc bo. Việc của bạn là chuyển động. Thấy chỗ thiết kế chưa ổn thì nói với họ, đừng tự sửa. Thứ phải thêm vì câu chuyện (con trỏ, tấm ảnh đang được kéo vào) thì ít thôi, và kể ra khi đưa phim.

1. **Xem ảnh nào cho được gì.** Hai ảnh ở hai trạng thái của cùng một màn hình thường ghép lại ra đủ các lớp: thanh so kéo hết trái và hết phải cho hai tấm ảnh trọn vẹn; menu mở và đóng cho phần nền phía sau. Thiếu trạng thái nào thì hỏi xin, hoặc tự mở trang và chụp nếu họ đưa địa chỉ.
2. **Viết cả phim theo toạ độ của ảnh chụp**, thu nhỏ một lần ở ngoài cùng: `const k=W/2880;c.scale(k,k)`. Khi đó số đo trên ảnh dùng thẳng, khỏi quy đổi.
3. **Chia ba nhóm.**
   - *Đứng yên hoặc trượt nguyên khối* (bảng, nút, logo): cắt thẳng từ ảnh bằng `piece('man-1.png',x,y,w,h,{r:20})`, đặt trong `c.translate` để cho nó trượt. Mảnh hình lạ thì `{hinh:()=>c.arc(...)}`.
   - *Đổi số, đổi màu, đổi cỡ* (con số, thanh trượt, thẻ mở ra): vẽ lại bằng mã, lấy màu và cỡ từ ảnh.
   - *Nền phía sau những mảnh trượt*: lấy từ ảnh trạng thái khác; không có thì tô màu nền; nền là ảnh thì vá, và vá đúng hình của mảnh, vá cả ô vuông sẽ lộ viền.
4. **Phông.** Trang thật hay dùng phông của máy: dùng phông miễn phí thay thế để máy nào dựng cũng giống. Cùng bề ngang: Arial, Helvetica → Arimo; Courier New → Cousine. Gần giống: Times → STIX Two Text; San Francisco, Segoe UI → Inter.
5. **So lại:** `compare <phim> 0 man-1.png keo man-2.png` đặt khung phim cạnh ảnh gốc, tự giấu con trỏ, in ra vùng lệch nhiều nhất. Chọn mốc lúc máy quay chưa phóng và hình đã yên. Dưới khoảng 1% và chỉ lệch ở viền chữ là đạt.
6. **Số liệu chỉ có ở ảnh là số thật.** Số ở giữa hai trạng thái là do bạn đoán: cho chạy lướt qua, đừng dừng lại ở đó, và nói với người dùng.
7. **Đừng kể theo thứ tự ảnh.** Ảnh cuối có khi là trạng thái xấu (ảnh nén vỡ, giỏ hàng trống). Phim phải dừng ở kết quả người ta muốn có.

## 3. Kể bằng thao tác
- **Một việc trọn vẹn**, thường 3-5 thao tác, 12-20 giây. Mở ở lúc giao diện hiện ra, kết ở lúc người dùng có được thứ họ muốn: tấm vé, chiếc bình trên kệ.
- **Một vật đi suốt phim** và biến hình theo thao tác. Thẻ chuyến tàu nhận số ghế rồi mở ra thành vé. Cục đất được nắn, tráng men, nung, rồi lên kệ.
- **Mỗi thao tác đủ ba nhịp: tay làm, giao diện đáp ngay, kết quả ở lại.** Kết quả của thao tác trước còn thấy được ở thao tác sau.
- **Có một thao tác đáng nhớ**, chỉ sản phẩm này mới có. Nên là thao tác trực tiếp như kéo, vuốt, nắn, xoay; bấm nút suốt phim thì nhạt. Dành cho nó nhiều thời gian nhất.
- Số liệu phải khớp với thao tác: kéo thì con số chạy theo, chọn thêm thì giá đổi, tổng cộng phải đúng.
- Mặc định trên hình chỉ có chữ của giao diện. Phim quảng cáo cần khẩu hiệu thì cho chữ một cú riêng (../dung-chung/chu-dong.md), đừng đè lên màn hình đang thao tác.

## 4. Chuyển động
**Thứ mới sinh ra từ thứ đang có**, ở giao diện điều này quan trọng gấp đôi: số ghế bay từ ghế lên thẻ, nút bấm kéo dài thành thanh nhiệt kế, khung làm việc thu lại thành một ngăn kệ.

Dùng lò xo thay cho `io`, `out`: `spring(mốc,giây,độ nảy)`; trong `act` thì ghi độ nảy vào chỗ ease.

| Việc | Giây | Nảy |
|---|---|---|
| nút lún rồi bật, `press` | có sẵn | có sẵn |
| đánh dấu đang chọn, nhãn hiện ra | .3-.45 | .15-.3 |
| nút, thẻ, bảng dời chỗ | .45-.6 | 0-.15 |
| một khối lớn biến thành khối khác, đổi trang | .6-.8 | .05-.15 |
| vật rơi vào chỗ, dấu tích, con dấu | .35-.5 | .3-.45 |
| độ mờ, màu | .25-.4 | 0 |

- **Tay và vật không rời nhau.** Đang kéo thì vật bám sát ngay, trễ tối đa .03-.05 giây; thả ra mới được nảy, rung.
- **Tay người:** tới nơi trước khi bấm .12-.15 giây, dừng, bấm, nán lại khoảng .2 giây rồi mới đi. Đi xa mất .5-.8 giây.
- **Đáp ngay:** từ lúc chạm tới lúc có gì đó đổi không quá .05 giây, dù việc chính còn chạy lâu hơn.
- **Lệch nhịp:** món gần chỗ chạm đi trước.
- Vật quanh tay phản ứng theo khoảng cách: to lên, né ra, sáng lên. Tính bằng `Math.exp(-(d*d)/(2*r*r))`.
- Chuyện nào cũng nhanh thì mệt: sau thao tác lớn để yên .4-.8 giây cho người xem nhìn kết quả.

## 5. Hình, khi bạn tự thiết kế
Người dùng đã có thiết kế thì bỏ qua mục này, trừ hai dòng cuối.

**Đẹp là điều kiện, không phải phần thêm.** Phim loại này thường dùng để giới thiệu thứ chưa có thật, người xem chỉ có cái đẹp để tin.
- **Một ý thị giác lấy từ chính chủ đề**, chạm vào mọi phần của giao diện. Vé tàu: hoa văn in bảo an, vệt đèn tàu đêm, bầu trời theo giờ chạy. Lò gốm: khung làm việc là miệng lò. Chưa có ý này mà đã vẽ thì ra một app nào cũng giống.
- **Vật chính có chất.** Có chiều sâu thì sáng tối, bề mặt, bóng đổ cho đủ. Chọn phẳng thì phải phẳng có luật (gu.md mục 1): lưới, tỉ lệ, chữ và khoảng trống gánh hết cái đẹp. Khối một màu đặt đại thì trông như bản nháp.
- **Chữ chênh nhau hẳn về cỡ.** Thông tin chính (giờ, số đo, giá) gấp 2-5 lần chữ phụ. Một phông có cá tính cho số và tiêu đề, một phông dễ đọc cho phần còn lại.
- **Một màu nhấn chỉ cho thứ bấm được hoặc đang chọn.** Màu rực của vật chính không tính.
- **Hình trang trí không chạm vào chữ**, kể cả khi đang chuyển động.
- Khung hình đầy: màn hình điện thoại chiếm gần hết khổ dọc, trang web tràn khổ ngang, vỏ máy nếu vẽ thì chỉ là một viền mỏng.
- **Tách lớp thao tác khỏi lớp áo.** Vị trí, mốc, chuyển động viết riêng; màu, phông, cách vẽ thẻ, nền, nhạc gom vào một đối tượng `K`. Chốt thao tác và nhịp trước rồi thay `K` để thử vẻ khác mà không phải làm lại.

## 6. Máy quay, dựng
- **Cho thấy thao tác** (mặc định): nhìn thẳng, một cú liền, đổi trang cũng là chuyển động của giao diện. Người xem cần thấy tay và kết quả nằm trong cùng một mạch.
- **Giới thiệu nhiều tính năng, phim quảng cáo:** được cắt, mỗi tính năng một cú, cắt giữa động tác hoặc theo phách (../dung-chung/theo-nhac.md mục 5); được nghiêng màn hình trong không gian, phóng sát một nút. Mỗi cú vẫn đủ ba nhịp tay làm, giao diện đáp, kết quả.
- Trang máy tính có nhiều chữ nhỏ: phóng 1,2-1,4 lần vào chỗ đang thao tác, bắt đầu trước khi tay tới khoảng .5 giây, và giữ thứ thay đổi theo (con số, thước) trong khung. Điện thoại vừa khổ dọc thì gần như đứng yên.
- Cuối phim lùi ra để thấy toàn bộ kết quả, để yên 2-3 giây. Trạng thái cuối phải là trạng thái đẹp nhất.

## 7. Tiếng
- **Nhạc theo cảm giác của sản phẩm, không theo chữ "công nghệ".** App đặt tàu với `tap-trung` nghe lạc; `to-mo`, `mo-mang`, `em` đều hợp, mỗi kiểu một vẻ. `music(tên,{g:.6,ring:1})`.
- Mỗi phản hồi một tiếng nhỏ, khớp chất liệu: chạm là `drop` hoặc `vat/switch_01`, kéo qua từng nấc là `tick` hoặc `pluck` lên dần, xong việc là `bell` hai nốt. Dùng nốt trong giọng của bài nhạc (am-thanh.md).
- Vật chỉ trôi, lướt thì không cần tiếng. Tiếng nào cũng nhỏ thôi, `g` .3-.7.

## 8. Viết trong film.js
`film.js` mà `new --ui` tạo ra có đủ các phần dưới đây, chạy được ngay:
- **Tay** là một đường `glide`, hai mốc liền nhau cùng chỗ là đứng yên. Hỏi được ở giây bất kỳ: `glide(TAY,s)`.
- **Vật bị kéo lấy vị trí từ chính đường của tay**, đừng viết một đường riêng cho nó.
- **Tiếng từng nấc**: dò `s` từ đầu tới cuối cú kéo, qua nấc nào thì đặt `tick` ở đó. Viết ngoài `film()`.
- **Máy quay** là một `act`, có kẹp để không lộ ra ngoài trang: `cl(m.x,W/2/m.z,W-W/2/m.z)`. Chỗ thao tác ở sát góc thì phải kẹp.
- **Nhấn**: `press('keo','keo$')` cho kéo, `press(BAM)` cho bấm, đưa vào `pointer(x,y,{nhan})`; điện thoại thì `touch:1`.
- Hàm viết ngoài `film()` không thấy `t`: truyền `t` vào, hoặc dùng `HH.t`.
- `spring` vượt 1 khi nảy: bọc `cl()` khi dùng cho độ mờ, bề rộng, số tiền.
- Hai trạng thái có màu xa nhau (xanh sang lửa) mà trộn thẳng sẽ xỉn ở giữa: cho màu mới lan ra từ một phía hoặc từ chỗ chạm.
- Chữ ở cạnh vật đang đổi cỡ thì neo vào mép vật đó, đừng ghi toạ độ cứng.

## 9. Tự xét
1. `shots` với một mốc cho từng màn chính: có đẹp bằng một app người ta muốn tải về không? Mép có răng cưa, chữ có chạm viền hay chạm hoa văn không?
2. Con trỏ có che chữ trên nút không? Đầu mũi tên có đúng vào chỗ bấm không? (Đặt tay ở phía cuối nút.)
3. Chụp 5-6 mốc cách nhau .1 giây ở mỗi lần biến hình: có khung nào trống, xỉn màu, chữ cũ chữ mới lẫn vào nhau không?
4. Tắt tiếng xem một lượt: biết ngay sản phẩm để làm gì, và tay vừa làm gì?
5. Bỏ hết chuyển động đi thì phim mất gì? Không mất gì thì chuyển động mới chỉ là trang trí.

Người dùng muốn xem trước khi làm trọn thì đưa đoạn phim ngắn có chuyển động (`render --draft --from --to`), đừng đưa ảnh tĩnh: loại này nhìn ảnh không hình dung được.
