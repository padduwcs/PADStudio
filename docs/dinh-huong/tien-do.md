# Tiến độ

Đọc tệp này đầu tiên khi làm tiếp ở một cuộc trò chuyện mới, rồi đọc [lo-trinh.md](lo-trinh.md). Cập nhật mỗi khi xong một phần việc hoặc trước khi nghỉ. Giữ ngắn: việc cũ đã xong thì gom lại một dòng.

## Đang ở đâu
Luôn trình bày theo một khung này, từ chung tới riêng: giai đoạn, loại phim, tiêu chí.

**Giai đoạn 1, phần nền: xong.** Gồm hình, đạo diễn, dựng, chuyển động, âm thanh và công cụ. Bổ sung thêm khi giai đoạn 2 thấy cần.

**Giai đoạn 2, từng loại phim (đang ở đây).** Mỗi loại được hoàn thiện như một skill con nằm trong PADStudio, và được đánh giá bằng bảy tiêu chí ở [lo-trinh.md](lo-trinh.md).
- Phim nhân vật: **tạm dừng, đã gỡ khỏi skill** (2026-12-27). Làm nhiều vòng cả 2D lẫn 3D, chủ dự án vẫn chưa ưng; sẽ quay lại sau.
- Phim giải thích: có hướng dẫn từ trước, chưa đánh giá theo bảy tiêu chí.
- **UI/UX Animation: đang làm.** Xong thì tới Software Demo, dùng lại phần dựng giao diện. Mỗi loại một hướng dẫn riêng, duyệt riêng.
- Các loại khác: chưa làm.

## Việc kế tiếp
UI/UX Animation:
- Hai phim thử đã được chủ dự án duyệt: app đặt vé tàu "Toa" (điện thoại, ngón tay, ba kiểu thiết kế) và trang web tự nặn bình "Lò Gốm" (máy tính, chuột).
- Đã viết vào skill: `references/chuyen-mon/giao-dien.md`; bộ máy có `spring`, `press`, `pointer`, `piece`, `act` nhận độ nảy, `glide(mốc,s)` và báo lỗi khi mốc lộn thứ tự; lệnh `new --ui`, `compare`; `"ui": true` cho `check`.
- Một agent mới đã làm thử một phim từ năm ảnh chụp trang nén ảnh Squoosh, chỉ dựa vào hướng dẫn. Những chỗ nó vướng đã sửa (thiếu nhất là cách làm việc với ảnh chụp).
- **Kế đó:** chủ dự án xem phim Squoosh theo bảy tiêu chí. Đạt thì loại này xong, sang Software Demo.

Với loại nào cũng vậy:
1. Đọc lại từ đầu `SKILL.md`, `gu.md`, `dao-dien.md` trước khi vẽ, đừng làm theo trí nhớ.
2. Đưa vài khung tĩnh lớn cho chủ dự án duyệt hình trước, rồi mới làm chuyển động, dựng và tiếng.
3. Rút ra cách làm chung rồi mới ghi vào skill.

## Đã quyết
- 2026-12-27: chốt đích và lộ trình.
- 2026-12-27: làm xong phần nào thì đưa lên GitHub phần đó, qua pull request và kiểm tra tự động. Ra phiên bản mới thì hỏi chủ dự án trước.
- 2026-12-27: chốt ba phần của nền và thứ tự ở trên. Chưa thêm cảnh và khối dựng sẵn: 60 phim thật hầu như không dùng tới, agent tự vẽ.
- 2026-12-27: vòng đầu tiên là phim nhân vật.
- 2026-12-27: chủ dự án xem phim thử nhân vật 2D và 3D, diễn xuất và chuyển động đạt.
- 2026-12-27: làm phong cách hình trước đồ hoạ chuyển động. Loại phim, 2D hay 3D, và phong cách là ba lựa chọn tách rời, ghép tự do.
- 2026-12-27: phần nền còn thiếu hình, đạo diễn, dựng; bổ sung cả ba trong một lần, không chia nhỏ.
- 2026-12-27: chủ dự án duyệt hình và đạo diễn của bốn phim nền; dựng chưa đủ mượt. Nguyên nhân: cú nào cũng chậm dần rồi dừng nên mỗi điểm cắt bị khựng.
- 2026-12-27: chủ dự án duyệt cả ba phần hình, đạo diễn, dựng qua bốn phim ngắn, sau hai lần sửa dựng. Bài học ghi ở mục 3 và 4 của `references/dao-dien.md`.
- 2026-12-27: đưa vào skill cách làm (hướng dẫn, công cụ, bài thử), không đưa bốn phim mẫu.
- 2026-12-27: mỗi loại phim phải đủ bảy yếu tố mới coi là xong; kiến thức chia ba mức: nền, dùng chung, riêng. Ghi ở lo-trinh.md.
- 2026-12-27: chủ dự án đồng ý cho một agent mới làm thử phim nhân vật chỉ bằng hướng dẫn.
- 2026-12-27: dừng phim nhân vật, gỡ hướng dẫn, `g.actor`, bộ tải KayKit và bài thử của nó để không ảnh hưởng loại phim khác. Giữ các hàm dùng chung (`act bend steps blink talk`), tiếng con vật và `pitch`. Bản trước khi gỡ nằm ở commit `adb5fe8`.
- 2026-12-28: chọn UI/UX Animation rồi Software Demo, làm từng cái. Khi nói về thể loại thì dùng tên gốc trong danh sách khả năng.
- 2026-12-28: chủ dự án thấy cả ba kiểu của phim Toa đều đạt mức, không cần chọn một. Skill nhận bài học và kĩ năng, không nhận mẫu.
- 2026-12-28: chủ dự án duyệt phim "Lò Gốm" cả bốn mặt: hiểu, nhịp, đẹp, nhạc nền.

## Đang chờ chủ dự án
Nhận xét phim Squoosh do agent mới làm, theo bảy tiêu chí.

## Đã xong
- Phần 1: lệnh `motion` tìm chỗ nhảy, nháy và ghép dải khung liền nhau cho agent xem; `check` không còn báo nhầm cảnh tối giản là khung trống; `tests/old-films.mjs` so phim cũ trước và sau khi sửa bộ máy.
  - Còn thiếu: vật tự vẽ đè lên nhau vẫn phải khai bằng `mark` thì `check` mới biết; chuyển động gượng, thiếu sức nặng thì agent phải tự nhìn dải ảnh.
- Phần 2: `noi-dung.md` dùng cho mọi loại phim, có bước chọn thứ dẫn dắt; `giai-thich.md` là chuyên môn đầu tiên được tách riêng. Phim không lời viết bằng các đoạn `{id, dur}`. Hình bám phách nhạc bằng `beatAt`, `beatNow`, `pulse`. `check` không còn báo nhầm khi trình duyệt làm tròn màu.
  - Để dành cho vòng phim theo nhạc: tự dò nhịp của bài nhạc người dùng đưa; hiện phải cho biết `bpm`.
  - Chưa thử: agent chưa quen skill đọc hướng dẫn mới rồi tự làm phim nhân vật, logo, dữ liệu. Các vòng sau sẽ thử bằng phim thật.
- Phần 3: chuyên môn nằm ở `references/chuyen-mon/`, có bảng chỉ mục trong `SKILL.md`. Lệnh `font` tải phông Google Fonts vào phim; `"libs"` trong film.json nạp thư viện (rough, d3-array, d3-geo, topojson) hoặc tệp `.js` riêng của phim. Đã dựng lại hai mẫu phấn bảng và bản đồ bằng cách này, giống mẫu gốc.
  - Để dành cho vòng có bản đồ: dữ liệu thế giới có sẵn trên mạng không xếp Hoàng Sa, Trường Sa vào Việt Nam, phải sửa trước khi đưa vào skill.
- Còn lại từ vòng nhân vật, dùng cho mọi phim: `act` (trạng thái luôn nối liền), `bend`, `steps`, `blink`, `talk`, ghi ở mục 1 của `engine.md`; nhạc kéo quá cuối phim không còn làm phách của hình lệch với tiếng.
  - Mẫu của `new` luôn có lời đọc, phim không lời phải tự thay.
- Nền, hình và đạo diễn và dựng: làm bốn phim thật trước rồi mới viết hướng dẫn. Lõi 3D có thêm nhoè ống kính (`g.lens`, `render({lens})`), 2D và 3D có máy quay lướt liền (`glide`, `flow`), giữ bằng `tests/lens.mjs`. Lỗi hay gặp nhất khi làm: ảnh ghép nhỏ giấu lỗi, phải soi khung lớn.
- Âm thanh, bổ sung khi làm phim nhân vật: nhóm tiếng con vật `thu/` có sẵn trong skill, và `pitch` để nâng hay hạ giọng cho hợp nhân vật. Chủ dự án chưa duyệt riêng phần âm thanh.
