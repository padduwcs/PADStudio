# Tiến độ

Đọc tệp này đầu tiên khi làm tiếp ở một cuộc trò chuyện mới, rồi đọc [lo-trinh.md](lo-trinh.md). Cập nhật mỗi khi xong một phần việc hoặc trước khi nghỉ. Giữ ngắn: việc cũ đã xong thì gom lại một dòng.

## Đang ở đâu
Phần nền (bước 1 của lộ trình) đã đủ dùng. Bước 2, vòng đầu tiên (phim nhân vật) đã xong, đang làm vòng thứ hai: phong cách hình. Phần nền gồm:
1. Cho agent thấy được chuyển động. Đã xong.
2. Bỏ khuôn "phim nào cũng là phim giải thích": agent tự chọn thứ dẫn dắt phim (lời, nhạc, câu chuyện, nhân vật, dữ liệu...); phần dạy làm phim giải thích tách thành một chuyên môn riêng. Đã xong.
3. Dọn chỗ cho chuyên môn mới: mỗi loại phim một chỗ rõ ràng, kèm cách nạp thư viện và phông chữ. Agent chỉ mở phần cần dùng. Đã xong.

## Việc kế tiếp
Vòng phong cách hình, dùng chung cho mọi loại phim, 2D lẫn 3D:
- Sửa bốn mẫu theo gu của chủ dự án: hoạt hình phẳng, màu nước, giấy cắt dán, đất nặn 3D. Cả bốn vẽ cùng một cảnh, cùng một diễn xuất.
- Ưng rồi mới viết thành hướng dẫn theo từng phong cách, kèm gợi ý hợp với loại phim nào. Sau đó làm thêm phong cách khác.
Vòng sau nữa (đề xuất): đồ hoạ chuyển động, gồm logo, chữ động, giới thiệu sản phẩm.

## Đã quyết
- 2026-12-27: chốt đích và lộ trình.
- 2026-12-27: làm xong phần nào thì đưa lên GitHub phần đó, qua pull request và kiểm tra tự động. Ra phiên bản mới thì hỏi chủ dự án trước.
- 2026-12-27: chốt ba phần của nền và thứ tự ở trên. Chưa thêm cảnh và khối dựng sẵn: 60 phim thật hầu như không dùng tới, agent tự vẽ.
- 2026-12-27: vòng đầu tiên là phim nhân vật.
- 2026-12-27: chủ dự án xem phim thử nhân vật 2D và 3D, diễn xuất và chuyển động đạt.
- 2026-12-27: làm phong cách hình trước đồ hoạ chuyển động. Loại phim, 2D hay 3D, và phong cách là ba lựa chọn tách rời, ghép tự do.
- 2026-12-27: chủ dự án đồng ý cho một agent mới làm thử phim nhân vật chỉ bằng hướng dẫn.

## Đang chờ chủ dự án
Nhận xét bốn mẫu phong cách hình.

## Đã xong
- Phần 1: lệnh `motion` tìm chỗ nhảy, nháy và ghép dải khung liền nhau cho agent xem; `check` không còn báo nhầm cảnh tối giản là khung trống; `tests/old-films.mjs` so phim cũ trước và sau khi sửa bộ máy.
  - Còn thiếu: vật tự vẽ đè lên nhau vẫn phải khai bằng `mark` thì `check` mới biết; chuyển động gượng, thiếu sức nặng thì agent phải tự nhìn dải ảnh.
- Phần 2: `noi-dung.md` dùng cho mọi loại phim, có bước chọn thứ dẫn dắt; `giai-thich.md` là chuyên môn đầu tiên được tách riêng. Phim không lời viết bằng các đoạn `{id, dur}`. Hình bám phách nhạc bằng `beatAt`, `beatNow`, `pulse`. `check` không còn báo nhầm khi trình duyệt làm tròn màu.
  - Để dành cho vòng phim theo nhạc: tự dò nhịp của bài nhạc người dùng đưa; hiện phải cho biết `bpm`.
  - Chưa thử: agent chưa quen skill đọc hướng dẫn mới rồi tự làm phim nhân vật, logo, dữ liệu. Các vòng sau sẽ thử bằng phim thật.
- Phần 3: chuyên môn nằm ở `references/chuyen-mon/`, có bảng chỉ mục trong `SKILL.md`. Lệnh `font` tải phông Google Fonts vào phim; `"libs"` trong film.json nạp thư viện (rough, d3-array, d3-geo, topojson) hoặc tệp `.js` riêng của phim. Đã dựng lại hai mẫu phấn bảng và bản đồ bằng cách này, giống mẫu gốc.
  - Để dành cho vòng có bản đồ: dữ liệu thế giới có sẵn trên mạng không xếp Hoàng Sa, Trường Sa vào Việt Nam, phải sửa trước khi đưa vào skill.
- Vòng nhân vật, phần 2D: hướng dẫn `chuyen-mon/nhan-vat.md`; bộ máy có `act` (tư thế luôn nối liền), `bend`, `steps`, `blink`, `talk` (miệng theo giọng đọc thật). Rút ra từ lỗi hay gặp nhất ở phim cũ: nhân vật giật khi sang đoạn mới.
- Vòng nhân vật, phần 3D: `get` tải nhân vật có khung xương (KayKit); `g.actor` nối động tác, quay đầu, cho chân bám đất theo quãng đường; `check` báo khi mặt bị khung hình cắt. `motion` không thấy được chân trượt, phải đo riêng, nên `tests/actor.mjs` giữ phần này.
- Vòng nhân vật, thử với agent mới: nó làm trọn phim hài 20 giây (mèo và bể cá) mà không cần đọc mã nguồn. Đã sửa những chỗ nó vướng: `check` nói rõ khi chưa kiểm được hình nào, nhạc kéo quá cuối phim không còn làm phách của hình lệch với tiếng, thêm `ring`, và vài chỗ hướng dẫn còn thiếu.
  - Để dành cho vòng âm thanh: chưa có tiếng động vật. Mẫu của `new` luôn có lời đọc, phim không lời phải tự thay.
