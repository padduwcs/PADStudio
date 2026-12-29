# Tiến độ

Đọc tệp này đầu tiên khi làm tiếp ở một cuộc trò chuyện mới, rồi đọc [lo-trinh.md](lo-trinh.md). Cập nhật mỗi khi xong một phần việc hoặc trước khi nghỉ. Giữ ngắn: việc cũ đã xong thì gom lại một dòng.

## Đang ở đâu
Luôn trình bày theo một khung này, từ chung tới riêng: giai đoạn, loại phim, tiêu chí.

**Giai đoạn 1, phần nền: xong.** Gồm hình, đạo diễn, dựng, chuyển động, âm thanh và công cụ. Bổ sung thêm khi giai đoạn 2 thấy cần.

**Giai đoạn 2, từng loại phim (đang ở đây).** Mỗi loại được hoàn thiện như một skill con nằm trong PADStudio, và được đánh giá bằng bảy tiêu chí ở [lo-trinh.md](lo-trinh.md).
- Phim nhân vật: **tạm dừng, đã gỡ khỏi skill** (2026-12-27). Làm nhiều vòng cả 2D lẫn 3D, chủ dự án vẫn chưa ưng; sẽ quay lại sau.
- Phim giải thích: có hướng dẫn từ trước, chưa đánh giá theo bảy tiêu chí.
- **UI/UX Animation: xong** (2026-12-28), chủ dự án duyệt đủ bảy tiêu chí. Hướng dẫn: `references/cach-lam/giao-dien.md`.
- **Music Visualization: xong** (2026-12-28), chủ dự án duyệt cả ba phim. Hướng dẫn: `references/cach-lam/theo-nhac.md`. Lyric Video và Music Video dùng chung phần nghe nhạc.
- **Lyric Video: xong** (2026-12-28), chủ dự án duyệt cả ba phim. Hướng dẫn: `references/cach-lam/loi-hat.md`.
- **Music Video: xong** (2026-12-29), chủ dự án duyệt cả ba phim do một agent mới làm chỉ bằng hướng dẫn. Hướng dẫn: `references/muc-dich/bai-nhac.md`.
- **Storytelling Animation: đang làm**, phát triển cùng lúc kiểu hình Storybook Illustration. Chặng 1 và 2 xong, kế tiếp là chặng 3, xem "Việc kế tiếp". Hướng dẫn kiểu hình: `references/cach-lam/tranh-ve.md`.
- Software Demo: để sau, chủ dự án chưa muốn làm (2026-12-28).
- Các loại khác: chưa làm.

## Việc kế tiếp
**Storytelling Animation, bốn chặng** (chủ dự án chốt 2026-12-29). Storybook là cả một kiểu hình, không phải một nhánh của nó; vẽ người chỉ là một phần trong đó.
1. **Khám phá Storybook: xong, chủ dự án duyệt** (2026-12-29). Bốn nhánh trên truyện "Con cò một chân": màu bột, mực với màu nước, in ít màu, sơn. Bốn đoạn chuyển động ở `.agent-work/storybook/dong/out/` (`bot`, `muc`, `in`, `son` .mp4).
   - Còn yếu trong các đoạn ấy: bàn tay ít thấy ngón, cổ cò như cái ống, mặt bé quá nhỏ ở bản in, bản sơn diễn còn ít.
2. **Đưa Storybook vào skill: xong** (2026-12-29).
   - Có gì: một cách làm `references/cach-lam/tranh-ve.md` và bộ công cụ `engine/tranh.js`, chỉ nạp khi film.json có `"libs":["paint"]`. Không đưa nhân vật hay tranh mẫu vào. Bài kiểm: `tests/paint.mjs`.
   - Đã thử: một agent phụ mới, chỉ đọc skill, nhận một câu giao việc (và câu báo rằng không hỏi lại được) làm phim "Cái khăn của cây bàng", 35 giây, có giọng kể: `.agent-work/storybook/thu-agent-moi/out/phim.mp4`. Bà cụ vẫn là một người qua mọi trang và góc nhìn. Chủ dự án chưa nhận xét phim này; người làm skill mới xem hình và dải khung, chưa nghe tiếng.
   - Từ chỗ nó vướng, đã sửa trong công cụ: `wash` trong suốt nên không che trắng lớp dưới; trong `every`, `seg`, `win`, `act` tự đúng giờ; `outline` nhận nhóm hình chung viền và nét trong lòng hình; `motion` hiểu kiểu vẽ giữ hình, hết báo oan hàng loạt mà vẫn bắt được vật hiện ra đột ngột. Chưa có agent nào làm phim bằng bản đã sửa này.
   - Chưa biết: agent ấy chỉ chọn màu nước với nét mực. Màu bột, in ít màu, sơn mới chỉ người làm skill dùng. Nó viết cả phim một lượt, bỏ qua bước vẽ thử hai ba khung và làm trọn một đoạn ngắn trước.
   - Chưa thêm công cụ nặn người thành khối (đã dùng ở chặng 1): agent giữ được nhân vật mà không cần nó.
3. **Khám phá Storytelling (kế tiếp, làm ở cuộc trò chuyện mới; bàn trước, chờ chủ dự án bảo bắt đầu):** xem phim ngắn hay, làm hai phim có cách kể khác hẳn nhau, sửa tới khi ưng, rút thành mục đích "kể chuyện". Bài học phải đúng cả khi phim không dùng Storybook. Dừng cho xem khi có hình.
4. **Thi:** agent mới làm phim từ một truyện khác, chỉ bằng skill; chấm theo bảy tiêu chí.

Khám phá thì mở rộng, chỉ lọc khi ghi vào skill. Bí thì đổi cách làm trước khi bỏ; hai lượt không khá hơn thì báo chủ dự án.

**Tạm gác riêng kiểu vẽ theo hai ảnh mẫu của chủ dự án** (2026-12-29), vốn là phần bàn thêm ngoài lề. Đã thử: nhánh thứ năm của chuyện con cò, vẽ bằng nét (`net/`, hơi rợn, thiếu gu), chuyện chờ mẹ tám khung phác rồi ba khung vẽ kỹ (`cho/`, không ổn lắm); đều ở `.agent-work/storybook/`. Vẽ kỹ thêm chi tiết không tự làm hình có gu. Bài học còn dùng được cho mọi nhánh: chốt nhân vật đang làm gì và góc máy kể gì trước khi lo chất liệu; gộp cả chi thành một hình rồi mới viền; bóng theo một hướng nắng.

Cách làm một vòng thi, dùng cho mọi loại phim:
- Chọn một phim thật chủ dự án muốn có. Thiếu kiểu vẽ nào thì chốt kiểu đó trên vài khung trước.
- Agent mới làm phim, chủ dự án trao đổi thẳng với nó. Người làm skill không nhắn, không gợi ý.
- Ưng thì xong, không thêm gì vào skill. Chưa ưng thì sửa chính phim đó cho tới khi ưng, rồi so bản đầu với bản cuối: gu riêng của phim ở lại phim, chỗ phim khác cũng sẽ vấp thì vào skill, ghi một lần.
- Đã sửa skill thì một agent mới khác làm một phim đề tài khác hẳn để thử lại.
- Hai lượt không khá hơn thì dừng, báo chủ dự án, đổi cách hoặc gác lại.

Skill viết lại từ đầu (2026-12-29), đã thử đạt bằng MV:
- Ba phần: nền, cách làm, mục đích; cách đặt kiến thức ghi ở [lo-trinh.md](lo-trinh.md). Khoảng 82 nghìn ký tự, trước là 143 nghìn. Bản cũ để so: `.agent-work/skill-ban-28-12/`.
- Phim thử: bài "OK" của Binz (có bản quyền, bài hát và phim chỉ để trên máy), ở `D:\tmp\ok-binz\phim\`: `ok-1-thung-lung`, `ok-2-tin-nhan`, `ok-3-hom-qua`. Agent chỉ nhận một câu giao việc, đưa ba hướng, cho xem khung cả ba rồi mới làm; chủ dự án muốn cả ba và không yêu cầu sửa gì. Skill không phải sửa thêm.
- Mới thử với một bài hát. Các cách làm và mục đích khác chưa qua phim nào kể từ lần viết lại.
- Phim Music Video đã duyệt trước đó (2026-12-28), ở `.agent-work/music-video/`: `cat/`, `hai-muc/`, `xe/`. Không đạt, làm bằng hướng dẫn cũ: `thu-agent-moi/` ("Thềm nhà") và `.agent-work/mv-tet/` ("Cái bát úp"): hình chắp vá, không bàn hướng trước.

Chốt cùng chủ dự án:
- MV là một mục đích, không phải một kiểu phim. Kiểu nào cũng làm được MV, ví dụ phim "Một ngày" kể bằng một hình tròn.
- Cốt truyện và ý nghĩa là chuyện gu, mỗi bài một khác: không lấy đó để chấm agent hay skill. Agent bàn với người dùng trước khi làm.
- Không ghi trong skill rằng nó mạnh hay yếu ở đâu. Không mặc định 2D.
- Độ mạnh của nhịp là lựa chọn của người dùng.
- Hình trông tạm bợ ở hai phim Tết là vì PADStudio chưa có gì cho kiểu tranh cảnh vật, sinh hoạt như vậy. Để phát triển sau, chưa bàn tới, và không nhắc trong skill (2026-12-29).
- Thử skill thì giao việc bằng một câu như người dùng thật, ở một phiên và thư mục riêng, không kèm ghi nhớ hay gu của chủ dự án.

Lyric Video đã xong, ghi lại để dùng cho Music Video:
- Phần 1, chủ dự án đã duyệt: `keo/out/crazy-glue.mp4` ("Crazy Glue" của Josh Woodward, CC BY) và `kinh/out/thuong-thi-thoi.mp4` (bài Việt chủ dự án đưa, có bản quyền: bài hát, lời, phim chỉ để trên máy), đều ở `.agent-work/lyric-video/`.
- Phần 2, xong: hướng dẫn `references/cach-lam/loi-hat.md`; lệnh `lyrics` (kiểm lời gốc có đúng bài không, dò giây từng chữ, trang nghe thử có thanh kéo sớm trễ); `sung()` và `word()` trong phim; `check` xét từng chữ đúng lúc được hát; ghép hai đoạn của một bài không còn nhảy to nhỏ. Bài kiểm: `tests/lyrics.mjs`. Đã thử với lời sai bài: máy báo KHÔNG KHỚP.
- Phần 3, đã duyệt: một agent mới làm trọn phim cho bài rap Việt "Buông Hàng" (có bản quyền, chỉ để trên máy) bằng hướng dẫn: `thu-agent-moi/phim/out/phim.mp4`. Agent không sửa gì trong repo. Sau đó người làm skill sửa ba lỗi hình trong phim: chữ đen chìm trên nền xanh đậm, bóng người lộn ngược, người đi bị mép khung cắt.
- Từ chỗ agent vướng, đã sửa trong skill: báo lời thiếu và lời ngân rõ hơn, `song --join` tìm chỗ nối nhạc, `check` xét được chữ vẽ qua canvas phụ (lần đầu đặt ngưỡng tương phản 1,5 quá lỏng nên báo sạch khi chữ đang chìm, nay 2,2 như chữ thường), `check --from --to`, `shots --big --out`, báo trùng tên hàm, mẫu `new --lyrics`.
- Cả bài có thể lệch sớm hay trễ, mỗi bài một khác. Đã thử hai cách để máy tự đo (so với lúc tiếng hát vào; cho nghe chậm lại) và đều không tin được, nên con số này do tai người quyết định.
- Ngưỡng 2,2 đã thử trên phim kính mờ đã duyệt (bản khai `word`): sạch, không báo oan. Còn báo oan ở phim keo: máy chỉ so sáng tối nên chữ khác màu nhưng gần độ sáng với nền bị coi là khó đọc.
- Chưa thử: tiếng Nhật, Trung, Thái; rap rất nhanh; bài hát bè hai người.
- Chủ dự án không dùng nhạc AI. Kho mở hầu như không có bài Việt do người thật hát với giấy phép rõ ràng.

Music Visualization đã xong, ghi lại để dùng cho hai loại sau:
- Phần 1, xong: hai phim thử đã duyệt, đều ở `.agent-work/music-viz/`. "Kẻ chạy trốn" (3D, tối, nhạc drill "Fugitive" của Beat Mekanik, CC BY 4.0): `fugitive/out/ke-chay-tron-2.mp4`. "Valse dưới mưa" (2D, sáng, piano không trống, Chopin Op. 64 No. 2, CC0): `valse-2/out/valse-may-linh-hoat.mp4`, duyệt ở bản năm.
- Phần 2, xong: `references/cach-lam/theo-nhac.md`; bộ nghe từng nốt mới `scripts/nghe-not.mjs` (tải 2 MB lần đầu, thay hẳn bộ cũ); `motion` đo hình có đáp lại nhạc không, `follow` để phim khai tiếng nó bám.
- Cách lọc bài học: đo lại cả bảy bản đã làm rồi so với lời nhận xét. Chỉ phép đo "hình đổi đúng lúc tiếng vang" xếp đúng thứ tự: tính theo từng tiếng chính hoặc từng đoạn, chỗ yếu nhất của các bản valse bị chê là 1-10%, bản valse được duyệt 29%, phim đầu 25%. Mới chỉ dựa trên hai phim, và tiếng trống đẩy sóng lan dần có đoạn chỉ 8-17% dù phim được duyệt, nên con số chỉ dùng để tìm chỗ đáng nghi, không để chấm phim. **Đã bỏ vì sai:** "bao nhiêu phần khung phản ứng" (bản bị chê lại cao nhất), "dải nổi phải mạnh hơn dải chìm ở mọi đoạn" (bản được duyệt không như vậy), "cấm mọi thứ không phải nốt nhạc" và "đừng sắp sẵn góc máy" (phim đầu có cả hai mà vẫn được duyệt).
- Bộ nghe nốt trên bản Chopin thật: đúng 85% số nốt báo ra, bắt được 82% số nốt, 97% những lúc có tiếng (bộ cũ: 53, 68, 86). Với dàn nhiều nhạc cụ thì phím sai nhiều hơn, giờ vẫn đúng. Dựng lại phim valse chỉ bằng bộ nghe này, không cần bản nhạc in: `thu-not/out/tai-moi.mp4`.
- Phần 3, xong, đã duyệt: "Tòa tháp swing" (3D, nhạc "Hot Swing" của Kevin MacLeod, CC BY 4.0): `thu-agent-moi/out/thu-agent-moi.mp4`. Agent không sửa gì trong repo. Từ chỗ nó vướng, đã sửa: ban nhạc nhiều nhạc cụ thì dùng cả `hits` và `notes`, chia theo âm vực; mẫu `new --music`; cảnh báo chưa chắc phách 1 nhạy hơn (nhạc swing từng bị đếm lệch một phách mà không báo); `motion` không còn báo đổi vọt ở đúng lúc tiếng đã khai vang lên; `still` để tắt đung đưa của `g.look`; chỗ tìm nhạc miễn phí và lời ghi công; giới hạn chớp sáng. Đã thử tách nhạc cụ theo trái phải: không được, gần như mọi nốt đều nằm giữa.
- Còn thiếu: nhạc nhịp ba vẫn bị đếm theo ô bốn phách.

Cách làm đã chạy tốt với UI/UX Animation, chia ba phần vừa phải, xong mỗi phần thì dừng cho chủ dự án xem:
1. Làm một hai phim thử thật khác nhau, chủ dự án nhận xét.
2. Rút bài học đúng cho mọi phim thử, viết hướng dẫn và công cụ vào skill.
3. Một agent mới làm phim chỉ bằng hướng dẫn, sửa chỗ nó vướng, chủ dự án duyệt theo bảy tiêu chí, rồi gộp vào bản chính.

Còn để ngỏ từ UI/UX Animation: phim Squoosh làm trước khi có `piece`, `compare`, `new --ui`, nên các công cụ này chưa qua một phim trọn vẹn. Khi làm Software Demo hay phim giao diện khác thì xem chúng có đủ không.

Với loại nào cũng vậy:
1. Đọc lại từ đầu `SKILL.md` và phần nền trước khi vẽ, đừng làm theo trí nhớ.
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
- 2026-12-27: chủ dự án duyệt cả ba phần hình, đạo diễn, dựng qua bốn phim ngắn, sau hai lần sửa dựng. Bài học nay nằm ở `references/nen/lam-phim.md`.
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
- 2026-12-28: chủ dự án duyệt phim "Tòa tháp swing" do một agent mới làm chỉ bằng hướng dẫn. Music Visualization coi là xong.
- 2026-12-28: chủ dự án duyệt phim "Buông Hàng" do một agent mới làm bằng hướng dẫn. Lyric Video coi là xong.
- 2026-12-28: chủ dự án đồng ý sắp xếp lại skill cho bài bản trước khi làm Music Video; gộp phần 2 và phần 3 của mỗi loại phim thành một lượt.
- 2026-12-28: chủ dự án duyệt ba phim thử sau khi sắp xếp lại skill.
- 2026-12-28: PADStudio là viết tắt của Precise Animated Demonstration Studio. README có hình động của nhiều loại phim; chỉ dùng phim có nhạc được phép dùng công khai.
- 2026-12-28: chủ dự án duyệt ba phim thử Music Video (cát, hai màu mực, chuyến xe đêm).
- 2026-12-29: chủ dự án đồng ý lộ trình: viết lại skill theo ba phần, thử bằng một MV có bàn hướng trước, rồi đi tiếp các loại khác. Phần nào nên giữ hay bỏ thì người làm skill tự quyết, không trình duyệt từng thứ.
- 2026-12-29: chủ dự án duyệt ba phim cho bài "OK" do một agent mới làm bằng skill viết lại. Music Video coi là xong.
- 2026-12-29: chọn Storytelling Animation, phát triển Storybook Illustration đi cùng, làm nhiều nhánh một lúc. Xây cái mới, không chỉ bám vào thứ skill đã có.
- 2026-12-29: tạm gác kiểu vẽ theo hai ảnh mẫu; Storybook và Storytelling vẫn làm tiếp.
- 2026-12-29: chủ dự án duyệt bốn nhánh Storybook và cho làm chặng 2. Trước khi thêm gì vào skill thì hỏi: thiếu nó agent có làm sai không, đúng cho nhiều phim hay một phim, đã có chỗ nào nói chưa (có thì sửa chỗ đó). Công cụ làm vướng thì sửa công cụ trước, đừng thêm lời dặn.

## Đang chờ chủ dự án
Xem phim thử "Cái khăn của cây bàng" và nói nếu có chỗ chưa ưng. Không chặn chặng 3.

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
