# Tiến độ

Đọc tệp này đầu tiên khi làm tiếp ở một cuộc trò chuyện mới, rồi đọc [lo-trinh.md](lo-trinh.md). Cập nhật mỗi khi xong một phần việc hoặc trước khi nghỉ. Giữ ngắn: việc cũ đã xong thì gom lại một dòng.

## Đang ở đâu
Bước 1 của lộ trình: phần nền, gồm ba phần theo thứ tự:
1. Cho agent thấy được chuyển động. Đã xong.
2. Bỏ khuôn "phim nào cũng là phim giải thích": agent tự chọn thứ dẫn dắt phim (lời, nhạc, câu chuyện, nhân vật, dữ liệu...); phần dạy làm phim giải thích tách thành một chuyên môn riêng. Đã xong.
3. Dọn chỗ cho chuyên môn mới: mỗi loại phim một chỗ rõ ràng, kèm cách nạp thư viện và phông chữ. Agent chỉ mở phần cần dùng.

## Việc kế tiếp
Phần 3.

## Đã quyết
- 2026-12-27: chốt đích và lộ trình.
- 2026-12-27: làm xong phần nào thì đưa lên GitHub phần đó, qua pull request và kiểm tra tự động. Ra phiên bản mới thì hỏi chủ dự án trước.
- 2026-12-27: chốt ba phần của nền và thứ tự ở trên. Chưa thêm cảnh và khối dựng sẵn: 60 phim thật hầu như không dùng tới, agent tự vẽ.

## Đang chờ chủ dự án
Chưa có gì.

## Đã xong
- Phần 1: lệnh `motion` tìm chỗ nhảy, nháy và ghép dải khung liền nhau cho agent xem; `check` không còn báo nhầm cảnh tối giản là khung trống; `tests/old-films.mjs` so phim cũ trước và sau khi sửa bộ máy.
  - Còn thiếu: vật tự vẽ đè lên nhau vẫn phải khai bằng `mark` thì `check` mới biết; chuyển động gượng, thiếu sức nặng thì agent phải tự nhìn dải ảnh.
- Phần 2: `noi-dung.md` dùng cho mọi loại phim, có bước chọn thứ dẫn dắt; `giai-thich.md` là chuyên môn đầu tiên được tách riêng. Phim không lời viết bằng các đoạn `{id, dur}`. Hình bám phách nhạc bằng `beatAt`, `beatNow`, `pulse`. `check` không còn báo nhầm khi trình duyệt làm tròn màu.
  - Để dành cho vòng phim theo nhạc: tự dò nhịp của bài nhạc người dùng đưa; hiện phải cho biết `bpm`.
  - Chưa thử: agent chưa quen skill đọc hướng dẫn mới rồi tự làm phim nhân vật, logo, dữ liệu. Các vòng sau sẽ thử bằng phim thật.
