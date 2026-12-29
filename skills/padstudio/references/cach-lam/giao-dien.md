# Giao diện phản hồi lại tay người dùng

App, trang web, bảng điều khiển, màn hình thiết bị. Người xem phải cảm được dùng nó sướng tay thế nào. Giao diện là nhân vật chính: hình nhạt thì làm chính nó đẹp lên, đừng thêm cảnh vật quanh nó.

`new <phim> --ui` (thêm `--size 1080x1920` cho điện thoại) cho phim 60 khung mỗi giây, `"ui": true`, và một `film.js` chạy được ngay có sẵn tay, kéo, bấm, máy quay. `lines` là các đoạn, mỗi đoạn một thao tác.

## Người dùng có sẵn giao diện
Giữ đúng thiết kế của họ; việc của bạn là chuyển động. Thấy chỗ chưa ổn thì nói, đừng tự sửa. Thứ phải thêm (con trỏ, tấm ảnh đang kéo vào) thì kể ra khi đưa phim.
1. Hai ảnh ở hai trạng thái của cùng một màn hình thường ghép lại ra đủ các lớp. Thiếu trạng thái nào thì hỏi xin, hoặc tự mở trang và chụp nếu họ đưa địa chỉ.
2. Viết cả phim theo toạ độ của ảnh chụp, thu nhỏ một lần ở ngoài cùng: `const k=W/2880;c.scale(k,k)`.
3. Thứ đứng yên hoặc trượt nguyên khối: cắt thẳng từ ảnh bằng `piece('man-1.png',x,y,w,h,{r:20})`. Thứ đổi số, đổi màu, đổi cỡ: vẽ lại bằng mã, lấy màu và cỡ từ ảnh. Nền sau những mảnh trượt: lấy từ ảnh trạng thái khác, hoặc vá đúng hình của mảnh.
4. Phông của máy thì thay bằng phông miễn phí cùng bề ngang: Arial, Helvetica → Arimo; Courier New → Cousine. Gần giống: Times → STIX Two Text; San Francisco, Segoe UI → Inter.
5. `compare <phim> 0 man-1.png keo man-2.png` đặt khung phim cạnh ảnh gốc và in vùng lệch nhiều nhất. Dưới khoảng 1% và chỉ lệch ở viền chữ là đạt.
6. Số ở giữa hai trạng thái là bạn đoán: cho chạy lướt qua, đừng dừng lại ở đó, và nói với người dùng.
7. Phim dừng ở kết quả người ta muốn có, không nhất thiết theo thứ tự ảnh.

## Bạn tự thiết kế
Người xem chỉ có cái đẹp để tin, nên cần một ý thị giác lấy từ chính chủ đề, chạm vào mọi phần của giao diện; chưa có nó thì ra một app nào cũng giống. Thông tin chính to gấp 2-5 lần chữ phụ. Màu nhấn chỉ cho thứ bấm được hoặc đang chọn. Khung đầy: màn hình chiếm gần hết khổ hình, vỏ máy chỉ là viền mỏng. Màu, phông, cách vẽ thẻ gom vào một đối tượng để thử vẻ khác mà không phải làm lại chuyển động.

## Kể bằng thao tác
Một việc trọn vẹn, 3-5 thao tác, 12-20 giây. Mỗi thao tác đủ ba nhịp: **tay làm, giao diện đáp ngay, kết quả ở lại**. Kết quả của thao tác trước là chỗ bắt đầu của thao tác sau. Có một thao tác đáng nhớ mà chỉ sản phẩm này có; kéo, vuốt, xoay thường đã mắt hơn bấm nút. Số liệu phải khớp với thao tác.

## Chuyển động
Dùng lò xo thay cho `io`, `out`: `spring(mốc,giây,độ nảy)`; trong `act` thì ghi độ nảy vào chỗ ease.

| Việc | Giây | Nảy |
|---|---|---|
| nút lún rồi bật | `press` | có sẵn |
| đánh dấu đang chọn, nhãn hiện ra | .3-.45 | .15-.3 |
| nút, thẻ, bảng dời chỗ | .45-.6 | 0-.15 |
| một khối lớn biến thành khối khác, đổi trang | .6-.8 | .05-.15 |
| vật rơi vào chỗ, dấu tích, con dấu | .35-.5 | .3-.45 |
| độ mờ, màu | .25-.4 | 0 |

- Đang kéo thì vật bám sát tay, trễ tối đa .03-.05 giây: lấy vị trí vật từ chính đường của tay. Thả ra mới được nảy.
- Tay tới nơi trước khi bấm .12-.15 giây, dừng, bấm, nán lại khoảng .2 giây. Đi xa mất .5-.8 giây.
- Từ lúc chạm tới lúc có gì đó đổi không quá .05 giây. Sau thao tác lớn để yên .4-.8 giây cho người xem nhìn kết quả.
- Thứ mới sinh ra từ thứ đang có: nút kéo dài thành thanh, thẻ mở ra thành vé.
- Hai trạng thái có màu xa nhau mà trộn thẳng sẽ xỉn ở giữa: cho màu mới lan ra từ chỗ chạm. `spring` vượt 1 khi nảy: bọc `cl()` khi dùng cho độ mờ, bề rộng, số tiền.

## Máy quay và tiếng
- Cho thấy thao tác thì nhìn thẳng, một cú liền. Giới thiệu nhiều tính năng thì được cắt, nghiêng màn hình, phóng sát.
- Trang máy tính có chữ nhỏ: phóng 1,2-1,4 lần vào chỗ thao tác, bắt đầu trước khi tay tới khoảng .5 giây, kẹp để không lộ ra ngoài trang (`cl(m.x,W/2/m.z,W-W/2/m.z)`). Cuối phim lùi ra, để yên 2-3 giây.
- Nhạc theo cảm giác của sản phẩm, không theo chữ "công nghệ". Mỗi phản hồi một tiếng nhỏ: chạm `drop` hoặc `vat/switch_01`, từng nấc `tick`, xong việc `bell`; `g` .3-.7, nốt trong giọng của bài.

## Kiểm thêm
Con trỏ có che chữ trên nút, có đúng vào chỗ bấm không? Chụp 5-6 mốc cách nhau .1 giây ở mỗi lần biến hình: có khung nào trống, xỉn màu, chữ cũ chữ mới lẫn nhau không? Người dùng muốn duyệt sớm thì đưa đoạn ngắn có chuyển động, vì ảnh tĩnh không cho thấy gì ở loại này.
