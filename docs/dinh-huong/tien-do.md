# Tiến độ

Đọc tệp này đầu tiên khi làm tiếp ở một cuộc trò chuyện mới, rồi đọc [lo-trinh.md](lo-trinh.md). Cập nhật mỗi khi xong một phần việc hoặc trước khi nghỉ. Giữ ngắn: việc cũ đã xong thì gom lại một dòng.

## Đang ở đâu
Luôn trình bày theo một khung này, từ chung tới riêng: giai đoạn, loại phim, tiêu chí.

**Giai đoạn 1, phần nền (đang ở đây).** Chuyển động, âm thanh, công cụ đã có. Ba phần còn thiếu là **hình, đạo diễn, dựng**, làm cùng một lần, đã xong bản đầu và đang chờ chủ dự án duyệt.

**Giai đoạn 2, từng loại phim.** Mỗi loại được hoàn thiện như một skill con nằm trong PADStudio, và được đánh giá bằng bảy tiêu chí ở [lo-trinh.md](lo-trinh.md).
- Phim nhân vật: mới được duyệt phần chuyển động.
- Phim giải thích: có hướng dẫn từ trước, chưa đánh giá theo bảy tiêu chí.
- Các loại khác: chưa làm.

## Việc kế tiếp
1. **Duyệt ba phần nền** qua bốn phim ngắn khác hẳn nhau (tối giản, truyện tranh, thuỷ mặc, 3D điện ảnh). Hướng dẫn rút ra từ đó: `references/gu.md` (hình), `references/dao-dien.md` (đạo diễn và dựng), mục Ống kính của `references/3d.md`. Sửa theo nhận xét rồi mới đưa lên `main`.
2. **Giai đoạn 2:** làm nốt phim nhân vật (kể chuyện, âm thanh, nơi đăng, và phần riêng của hình, đạo diễn, dựng). Sau đó làm theo nhóm loại phim gần nhau; đề xuất nhóm đầu là đồ hoạ chuyển động (logo, chữ động, giới thiệu sản phẩm), chưa chốt.

## Đã quyết
- 2026-12-27: chốt đích và lộ trình.
- 2026-12-27: làm xong phần nào thì đưa lên GitHub phần đó, qua pull request và kiểm tra tự động. Ra phiên bản mới thì hỏi chủ dự án trước.
- 2026-12-27: chốt ba phần của nền và thứ tự ở trên. Chưa thêm cảnh và khối dựng sẵn: 60 phim thật hầu như không dùng tới, agent tự vẽ.
- 2026-12-27: vòng đầu tiên là phim nhân vật.
- 2026-12-27: chủ dự án xem phim thử nhân vật 2D và 3D, diễn xuất và chuyển động đạt.
- 2026-12-27: làm phong cách hình trước đồ hoạ chuyển động. Loại phim, 2D hay 3D, và phong cách là ba lựa chọn tách rời, ghép tự do.
- 2026-12-27: phần nền còn thiếu hình, đạo diễn, dựng; bổ sung cả ba trong một lần, không chia nhỏ.
- 2026-12-27: chủ dự án duyệt hình và đạo diễn của bốn phim nền; dựng chưa đủ mượt. Nguyên nhân: cú nào cũng chậm dần rồi dừng nên mỗi điểm cắt bị khựng.
- 2026-12-27: lần sửa dựng thứ hai, bài học để viết vào hướng dẫn: cắt giữa hai góc gần giống nhau của cùng một vật thì giật; hoà hai bức tranh khác nhau thì thấy vật bị nhân đôi. Cách chữa cho phim nhịp chậm là một thế giới, một cú máy liền (`glide`, `g.look(...,{flow:1})`).
- 2026-12-27: đưa vào skill cách làm (hướng dẫn, công cụ, bài thử), không đưa bốn phim mẫu.
- 2026-12-27: mỗi loại phim phải đủ bảy yếu tố mới coi là xong; kiến thức chia ba mức: nền, dùng chung, riêng. Ghi ở lo-trinh.md.
- 2026-12-27: chủ dự án đồng ý cho một agent mới làm thử phim nhân vật chỉ bằng hướng dẫn.

## Đang chờ chủ dự án
Xem lại bốn phim đã sửa phần dựng. Hình và đạo diễn đã được duyệt. Dựng đạt thì viết lại mục 3 của `references/dao-dien.md` theo cách đã sửa, và ghi tuỳ chọn `flow` của `g.look` vào `references/3d.md`.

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
- Nền, hình và đạo diễn và dựng: làm bốn phim thật trước rồi mới viết hướng dẫn. Lõi 3D có thêm nhoè ống kính (`g.lens`, `render({lens})`), giữ bằng `tests/lens.mjs`. Lỗi hay gặp nhất khi làm: ảnh ghép nhỏ giấu lỗi, phải soi khung lớn.
