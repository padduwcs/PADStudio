# Tiến độ

Đọc tệp này đầu tiên khi làm tiếp ở một cuộc trò chuyện mới, rồi đọc [lo-trinh.md](lo-trinh.md). Cập nhật mỗi khi xong một phần việc hoặc trước khi nghỉ. Giữ ngắn: việc cũ đã xong thì gom lại một dòng.

## Đang ở đâu
Luôn trình bày theo một khung này, từ chung tới riêng: giai đoạn, loại phim, tiêu chí.

**Giai đoạn 1, phần nền: xong.** Gồm hình, đạo diễn, dựng, chuyển động, âm thanh và công cụ. Bổ sung thêm khi giai đoạn 2 thấy cần.

**Giai đoạn 2, từng loại phim (đang ở đây).** Mỗi loại được hoàn thiện như một skill con nằm trong PADStudio, và được đánh giá bằng bảy tiêu chí ở [lo-trinh.md](lo-trinh.md).
- Phim nhân vật: **tạm dừng, đã gỡ khỏi skill** (2026-12-27). Làm nhiều vòng cả 2D lẫn 3D, chủ dự án vẫn chưa ưng; sẽ quay lại sau.
- Phim giải thích: có hướng dẫn từ trước, chưa đánh giá theo bảy tiêu chí.
- **UI/UX Animation: xong** (2026-12-28), chủ dự án duyệt đủ bảy tiêu chí. Hướng dẫn: `references/chuyen-mon/giao-dien.md`.
- **Music Visualization: xong phần 1, cả hai phim thử đã được duyệt; tiếp theo là phần 2** (2026-12-28). Sau đó tới Lyric Video, rồi Music Video; ba loại dùng chung phần nghe nhạc.
- Software Demo: để sau, chủ dự án chưa muốn làm (2026-12-28).
- Các loại khác: chưa làm.

## Việc kế tiếp
**Music Visualization, phần 1.** Phần nghe nhạc đã xong (lệnh `song`, `scripts/nghe-nhac.mjs`, các hàm `hit hits level spec part parts`, giữ bằng `tests/song.mjs`). Còn hai phim thử khác hẳn nhau: đưa khung hình lớn cho chủ dự án duyệt trước, rồi mới làm chuyển động.
- Phim thử đầu: "Kẻ chạy trốn", nhạc "Fugitive" của Beat Mekanik (NY drill, CC BY 4.0). Chủ dự án muốn bài "Thương Thì Thôi" bản drill nhưng bài đó có bản quyền, nên giao cho agent tự chọn nhạc. Hình: đốm lửa đỏ chạy trong đồng lau đêm, đèn rọi đi tìm. Chủ dự án đã duyệt sáu khung tĩnh; bản một thấy khá ổn nhưng chuyển cảnh bị ngắt. Bản hai làm lại thành một cú máy liền: `.agent-work/music-viz/fugitive/out/ke-chay-tron-2.mp4`, **chủ dự án đã duyệt**.
- Bài học để dành cho phần 2, chờ phim thử thứ hai xác nhận: phim theo nhạc một nơi chốn thì quay một cú liền, máy đổi góc đúng trong chỗ nhạc tự chuyển và đáp xuống phách mạnh; đo đường bay (vật chính ở đâu trong khung, máy có giật không) tìm ra lỗi mà ảnh rời giấu mất; máy lia nhanh cần nhoè chuyển động.
- Phim thử thứ hai: ngược hẳn phim đầu, 2D, sáng, nhạc piano không trống. "Valse dưới mưa", nhạc Chopin Op. 64 No. 2 (bản thu Musopen, CC0), đoạn từ giây 22,95 của bài, dài 75,5 giây, hết đúng chỗ nhạc khép câu: nhạc chuyển từ buồn sang sáng ở giây 76,4 của bài, đúng lúc mưa tạnh. Quảng trường nhìn thẳng từ trên xuống; nốt trầm là vòng nước, hợp âm là ô xanh, giai điệu là ô vàng. Chủ dự án đã duyệt sáu khung tĩnh. Bản một, một cú máy liền: chủ dự án thấy hình ăn theo dải nhạc chìm chứ không phải dải nổi, và đề nghị cho ăn cả hai. Bản hai chia việc cho hai dải: khá hơn một chút, nhưng nhạc vẫn dày hơn hình và chỉ một chỗ nhúc nhích. Bản ba biến cả khung hình thành nhạc cụ, mỗi dải một cụm: `.agent-work/music-viz/waltz/out/valse-duoi-mua-3.mp4`; chủ dự án chưa ưng: mới ăn theo một phần, lấy nốt thưa quá, nhiều thứ không theo nhạc (giọt mưa) làm rối. Bản bốn không vá nữa mà dựng lại từ danh sách nốt: `.agent-work/music-viz/valse-2/out/valse-tung-not.mp4`; chủ dự án: tốt hơn rồi, nhưng bên phải trống, cần vào gần và lái máy linh hoạt. Bản năm: `.agent-work/music-viz/valse-2/out/valse-may-linh-hoat.mp4`, **chủ dự án đã duyệt** (2026-12-28).
- **Bài học từ bản bốn, đã được xác nhận khi chủ dự án duyệt bản năm:** (1) Kiểm tai nghe trên chính bản thu trước khi thiết kế. So với bản nhạc in, `notes` chỉ bắt được khoảng 7 nốt trong 10 và một nửa số nghe ra là sai; mô hình basic-pitch của Spotify (Apache-2.0) bắt được gần 9 trong 10. Danh sách nốt của phim này lấy từ bản nhạc in, canh giờ theo bản thu, nên skill chưa tự làm được với một bài bất kỳ. (2) Mỗi nốt là đúng một vật; thứ gì không phải nốt nhạc thì bỏ. (3) Máy đi cũng là một chuyển động không theo nhạc: nền nhiều hoa văn trôi qua khung che mất nhịp dù không có vật nào động. Nền nên chạy dọc hướng máy để máy đi mà nền đứng yên. (4) Nốt ngắn thì loé hẹp, tắt nhanh; dải rộng và tắt chậm làm các nốt nhanh dính thành một vệt. (5) Đo bằng `.agent-work/music-viz/khop-not.mjs <phim.mp4> <not.js>`: bao nhiêu phần nốt làm hình bật lên đúng lúc, kèm mốc ngẫu nhiên để đối chứng.
- **Máy quay cũng nghe nhạc (bản năm):** đừng kẻ sẵn bảng góc máy theo mốc giây; để chính bản nhạc lái. Khung ôm sát vùng phím đang vang, giai điệu leo hay rơi thì máy ngả theo, thưa thì lại gần, dày thì lùi. Làm mềm và chặn tốc độ xoay, không thì chỗ giai điệu rơi mạnh máy quay ngoắt. Đo bằng `.agent-work/music-viz/trong-khung.mjs <thư mục phim>`: nốt nào vang mà nằm ngoài khung, chỗ nào trống, máy xoay nhanh tới đâu.
- **Bài học quan trọng nhất, cho mọi phim theo nhạc:** nhạc có dải nổi (giai điệu, giọng) và dải chìm (đệm). Dải nổi phải giữ vật chính và những thứ bật ra tức thì; dải chìm giữ nền. Làm mềm chuyển động của giai điệu quá tay, hay để hiệu ứng của nó nở ra từ sau vật che, là mắt sẽ bám theo tiếng đệm. Đo được: `.agent-work/music-viz/khop-nhac.mjs <phim.mp4> <nghe-*.json> <skip>` tách phần hình đổi do từng dải; dải nổi phải hơn hẳn dải chìm ở mọi đoạn. Phần 2 nên đưa phép đo này vào skill.
- **Cả khung là nhạc cụ:** hiệu ứng dồn vào một vật thì nhạc dày mấy người xem cũng khó cảm nhận. Mỗi dải nhạc giữ một cụm vật trải khắp khung (ở đây tay phải là mọi chiếc ô và sóng giai điệu, tay trái là cả mặt sân và mặt nước), độ to nhỏ giữ ánh sáng cả khung. Mật độ hình phải bằng mật độ nốt. Cử chỉ phải to và đơn giản (một vòng sóng quét tới mép khung), nhiều chi tiết nhỏ chỉ thành rối. Bỏ chuyển động ngẫu nhiên ở nền, nó che mất nhịp. Đo bằng `.agent-work/music-viz/phu-khung.mjs`: bao nhiêu phần khung phản ứng rõ với nhạc.
- Bài học thêm từ phim này: một cú máy liền thì phải xếp mọi khung tĩnh vào chung một bản đồ trước, vì vật ở khung này sẽ lộ ra ở khung khác; đám đông thì cho tự nhường chỗ nhau lúc nạp phim, đừng chỉnh tay từng chiếc; hạt văng phải sinh ra ở một lúc cố định, chỗ mưa chạm đất phải gắn với sân, không thì nháy; phép đo báo sạch hoàn toàn thì kiểm lại chính phép đo.
- Thêm vào phần nghe nhạc: `notes(từ,đến,{low,high,min})` nghe ra từng nốt, cho nhạc không trống. Chưa biết: nhạc nhịp ba (valse) vẫn bị đếm theo ô bốn phách, nên phim này bám theo nốt chứ không theo phách.

Cách làm đã chạy tốt với UI/UX Animation, chia ba phần vừa phải, xong mỗi phần thì dừng cho chủ dự án xem:
1. Làm một hai phim thử thật khác nhau, chủ dự án nhận xét.
2. Rút bài học đúng cho mọi phim thử, viết hướng dẫn và công cụ vào skill.
3. Một agent mới làm phim chỉ bằng hướng dẫn, sửa chỗ nó vướng, chủ dự án duyệt theo bảy tiêu chí, rồi gộp vào bản chính.

Còn để ngỏ từ UI/UX Animation: phim Squoosh làm trước khi có `piece`, `compare`, `new --ui`, nên các công cụ này chưa qua một phim trọn vẹn. Khi làm Software Demo hay phim giao diện khác thì xem chúng có đủ không.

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
- 2026-12-28: chủ dự án duyệt phim Squoosh do một agent mới làm chỉ bằng hướng dẫn, đủ bảy tiêu chí. UI/UX Animation coi là xong.
- 2026-12-28: chủ dự án chưa muốn làm Software Demo, chuyển sang loại khác ở cuộc trò chuyện mới.
- 2026-12-28: chọn Music Visualization, Lyric Video, Music Video, làm từng cái theo thứ tự đó. Chủ đề và phong cách hình do từng phim tự chọn theo bài nhạc và ý người dùng; skill chỉ giữ cách làm.

## Đang chờ chủ dự án
Không có gì. Phần 2 của Music Visualization: viết hướng dẫn và công cụ từ hai phim thử. Trong đó có một việc cần hỏi: thêm mô hình nghe nốt (basic-pitch) thì skill phải tải thêm một gói ngoài.

## Đã xong
- Phần 1: lệnh `motion` tìm chỗ nhảy, nháy và ghép dải khung liền nhau cho agent xem; `check` không còn báo nhầm cảnh tối giản là khung trống; `tests/old-films.mjs` so phim cũ trước và sau khi sửa bộ máy.
  - Còn thiếu: vật tự vẽ đè lên nhau vẫn phải khai bằng `mark` thì `check` mới biết; chuyển động gượng, thiếu sức nặng thì agent phải tự nhìn dải ảnh.
- Phần 2: `noi-dung.md` dùng cho mọi loại phim, có bước chọn thứ dẫn dắt; `giai-thich.md` là chuyên môn đầu tiên được tách riêng. Phim không lời viết bằng các đoạn `{id, dur}`. Hình bám phách nhạc bằng `beatAt`, `beatNow`, `pulse`. `check` không còn báo nhầm khi trình duyệt làm tròn màu.
  - Chưa thử: agent chưa quen skill đọc hướng dẫn mới rồi tự làm phim nhân vật, logo, dữ liệu. Các vòng sau sẽ thử bằng phim thật.
- Phần 3: chuyên môn nằm ở `references/chuyen-mon/`, có bảng chỉ mục trong `SKILL.md`. Lệnh `font` tải phông Google Fonts vào phim; `"libs"` trong film.json nạp thư viện (rough, d3-array, d3-geo, topojson) hoặc tệp `.js` riêng của phim. Đã dựng lại hai mẫu phấn bảng và bản đồ bằng cách này, giống mẫu gốc.
  - Để dành cho vòng có bản đồ: dữ liệu thế giới có sẵn trên mạng không xếp Hoàng Sa, Trường Sa vào Việt Nam, phải sửa trước khi đưa vào skill.
- Còn lại từ vòng nhân vật, dùng cho mọi phim: `act` (trạng thái luôn nối liền), `bend`, `steps`, `blink`, `talk`, ghi ở mục 1 của `engine.md`; nhạc kéo quá cuối phim không còn làm phách của hình lệch với tiếng.
  - Mẫu của `new` luôn có lời đọc, phim không lời phải tự thay.
- Nền, hình và đạo diễn và dựng: làm bốn phim thật trước rồi mới viết hướng dẫn. Lõi 3D có thêm nhoè ống kính (`g.lens`, `render({lens})`), 2D và 3D có máy quay lướt liền (`glide`, `flow`), giữ bằng `tests/lens.mjs`. Lỗi hay gặp nhất khi làm: ảnh ghép nhỏ giấu lỗi, phải soi khung lớn.
- Âm thanh, bổ sung khi làm phim nhân vật: nhóm tiếng con vật `thu/` có sẵn trong skill, và `pitch` để nâng hay hạ giọng cho hợp nhân vật. Chủ dự án chưa duyệt riêng phần âm thanh.
