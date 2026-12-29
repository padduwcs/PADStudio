# Xem và sửa

## Tự xem trước
Chụp `shots` 6-9 mốc, quên những gì bạn định làm và chỉ nhìn thứ có trên hình:
- Chỉ từ hình, phim cho người xem điều gì? Có phải điều đã định, đã bàn không?
- Các khung có như cùng một phim không? Có gì lạc giọng hay thừa?
- Ở từng khung, mắt có biết nhìn vào đâu trước không? Không thì xem lại mục "Một khung hình" của lam-phim.md.
- Từng chỗ nối: `motion <phim> <mốc nối>-.35` chụp 8 khung liền nhau. Hình có đứng lại trước khi cắt không?
- Cảnh nào bỏ đi mà phim không mất gì?

Bạn biết trước ý phim nên khó thấy chỗ khó hiểu. Có agent phụ, model khác hay một người chưa biết gì thì nhờ họ xem như khán giả lần đầu: phim nói gì, hiểu ra lúc nào, thôi muốn xem ở đâu. Đừng kể trước ý định. Lời chê nào cũng đối chiếu với phim rồi mới sửa; nhiều người cùng vấp một chỗ thì chỗ đó hỏng thật.

Ảnh ghép giấu lỗi, nên khung quan trọng thì xem riêng ở cỡ phim (`shots` với một mốc). Gộp mọi điều cần sửa vào một lượt. Sửa hai lần mà chưa ổn thì đừng vá tiếp: xem lại ý hoặc cách làm.

## Lệnh
- **`shots`** không kèm mốc thì chụp cuối mỗi câu; nhận mốc theo câu: `shots phim/x sang nong@.5 ket$`. `--big` ô lớn hơn, `--out` đặt tên ảnh.
- **`check`** tìm chữ đè, bị che, nhỏ, khó đọc, ra ngoài khung, nằm dưới nút của ứng dụng; vật lồng vào nhau hoặc không vào khung; khung trống, đứng hình; lỗi mã. Hình tự vẽ bằng `c` thì nó không biết, trừ khi khai bằng `mark`.
- **`motion`** chỉ ra chỗ hình đổi vọt hay chớp, ghép khung vào `out/dong.jpg`. Cắt cảnh có chủ ý thì bỏ qua. LẠC MỘT KHUNG gần như luôn là lỗi vẽ. CHỚP SÁNG là quá mức an toàn cho người nhạy cảm với ánh sáng, phải sửa.
- **`motion <phim> <mốc>`** xem một động tác qua 8 khung cách nhau .1 giây (đổi bằng `--step`).
- **`audio`** tìm tiếng vỡ, nhạc lấn giọng, im lặng (am-thanh.md). Có giọng máy đọc thì chạy thêm `audio --listen` một lần; chưa cài thì hỏi người dùng (khoảng 2 GB).
- **`render --draft --from nong --to 'nong$'`** dựng nhanh một đoạn; bản nháp chỉ 15 khung mỗi giây nên đừng xét nhịp nhạc bằng nó. **`render --sound`** chỉ thay tiếng. Thiếu RAM thì thêm `--tabs 1`.

Báo lỗi ở chỗ cố ý thì bỏ qua.

## Sửa theo lời người dùng
Hiểu họ muốn gì trước khi sửa. Lời chê bằng cảm giác ("cứng", "nhạt") thì tìm xem trên phim cái gì gây ra nó, chưa chắc thì nói cách bạn hiểu để họ xác nhận. Sửa điều đó ở mọi chỗ nó xuất hiện, và giữ nguyên những gì họ không nhắc.

Đổi lời họ ra câu và mốc: `voice` để xem mốc, `shots` để biết "đoạn giữa" là câu nào. Sửa xong xem lại chỗ đó và hai chỗ giáp nó.
- Nhanh chậm: `speed`, `gap`, `dur` của đoạn đó; hình bám mốc nên tự giãn theo.
- Đọc sai: `text`, `say`, `take`. Nhạc, tiếng: `music`, `snd`, `mix`, rồi `render --sound`.
- Bỏ một đoạn: xoá trong `film.json`, rồi tìm mốc của nó trong `film.js`.
