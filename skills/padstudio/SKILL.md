---
name: padstudio
description: Làm video hoạt hình (mp4), 2D hoặc 3D, để giải thích hay minh họa mọi chủ đề (khoa học, toán, thuật toán, kinh tế, lịch sử, sản phẩm), mọi ngôn ngữ, mọi khổ hình, có hoặc không có giọng đọc. Dùng khi người dùng muốn "làm video giải thích X", "video hoạt họa", "minh họa X bằng hoạt hình", "clip TikTok/Shorts/Reels giảng về X", "animate how X works", "explainer video", "3D animation of X", "make a 3blue1brown style video", kể cả khi họ chỉ nói muốn một video dễ hiểu về một khái niệm. Cũng dùng khi sửa phim đã làm bằng skill này (thư mục có film.json và film.js). Không dùng để cắt ghép video quay sẵn, làm slide, hay vẽ biểu đồ tĩnh.
compatibility: Cần Node 22+, ffmpeg và Chrome, Edge hoặc Chromium. Giọng tiếng Việt cần thêm Python 3.10+.
---

# Video hoạt họa

Một phim là một thư mục có hai tệp bạn viết: `film.json` (lời đọc) và `film.js` (hình và tiếng). Lệnh `hh.mjs` lo giọng đọc, chụp thử, dò lỗi và dựng mp4. `<skill>` là thư mục chứa tệp này.

```
node <skill>/scripts/hh.mjs doctor              # chỉ khi lệnh khác báo thiếu
node <skill>/scripts/hh.mjs new phim/<tên> --size 1080x1920
node <skill>/scripts/hh.mjs voice phim/<tên>    # đọc lời, in mốc thời gian thật
node <skill>/scripts/hh.mjs shots phim/<tên> [mốc ...]   # ảnh ghép out/shots.jpg
node <skill>/scripts/hh.mjs check phim/<tên>    # dò lỗi hình bằng máy
node <skill>/scripts/hh.mjs audio phim/<tên>    # trộn tiếng, dò lỗi tiếng
node <skill>/scripts/hh.mjs render phim/<tên>   # out/<tên>.mp4 và out/phu-de.srt
```

**Ý người dùng đứng trên mọi điều viết trong skill này.** Họ nói rõ phong cách, cách kể, độ dài, giọng, màu thì làm đúng vậy, kể cả khi trái lời khuyên dưới đây. Điều họ không nói thì bạn tự chọn cho hợp chủ đề. Chỉ dừng lại hỏi khi việc đó tốn tiền, gửi dữ liệu ra ngoài, hoặc phải tải thứ nặng.

## Quy trình

1. **Chốt yêu cầu bằng mặc định hợp lý.** Không nói gì thì làm 30-60 giây, ngôn ngữ của người dùng, 1080x1920 cho mạng xã hội hoặc 1920x1080 cho bài giảng, YouTube. Có giọng nếu là tiếng Việt và máy đã cài. Chỉ hỏi khi câu trả lời làm đổi hẳn phim. Với kiến thức bạn không chắc, tra trước khi viết: phim đẹp mà sai thì hại hơn không có phim.
2. **Tìm một hình ảnh trung tâm** rồi viết lời (xem dưới). Nói cho người dùng ý tưởng trong một hai câu rồi làm tiếp.
3. **Viết `film.json`, chạy `voice`.** Lời có trước, hình bám theo mốc thật của từng câu.
4. **Đọc [references/engine.md](references/engine.md) một lần, thêm một trong hai tệp dưới, rồi viết `film.js`** trọn phim trong một lượt.
   - 2D (mặc định): [references/gu.md](references/gu.md)
   - 3D, khi người dùng muốn 3D hoặc "như thật": [references/3d.md](references/3d.md)
5. **`shots` rồi xem ảnh, `check` và `audio` rồi sửa.** Gộp mọi lỗi thấy được vào một lần sửa. Thường hai vòng là đủ.
6. **`render`** và đưa đường dẫn mp4. Nói ngắn những gì chưa kiểm được, ví dụ bạn không nghe được giọng đọc.

## Ý tưởng quyết định phim hay hay dở

- **Một ẩn dụ vật lý, nhìn là hiểu.** Nước tràn qua tường thấp giải thích "lấy số nhỏ hơn" tốt hơn mọi dòng chữ. Hỏi: nếu tắt tiếng và xoá chữ, người xem còn hiểu được gì?
- **Một câu hỏi xuyên suốt.** Mở bằng điều gây tò mò trong 3 giây đầu, có chuyển động ngay từ khung đầu. Kết bằng câu trả lời cho đúng câu hỏi đó.
- **Từ một trường hợp cụ thể tới quy luật.** Xem kỹ một cột, một hạt, một người, rồi mới nhân ra tất cả.
- **Một sân khấu liên tục.** Giữ nguyên vật và nơi chốn, di máy quay và đổi ánh sáng thay vì cắt sang trang mới. Người xem không phải định vị lại.
- **Chữ và số sinh ra từ vật.** Số 3 mọc trên bức tường cao 3 rồi bay xuống phép tính (`eq` với `from`). Không để chữ chép lại lời đọc: mắt đọc chữ thì bỏ lỡ hình.
- **Mỗi lúc một điều.** Nói tới vật nào thì vật đó sáng, phần còn lại chìm xuống (`lit`, `a`).
- **Màu mang nghĩa.** Một đại lượng giữ một màu từ đầu tới cuối, cả trên vật lẫn trong công thức.

Lời: câu ngắn như đang nói chuyện, mỗi câu một ý, khoảng 2,5 từ mỗi giây. Để `gap` 0,5-1,5 giây sau câu có diễn biến lớn, vì hình cần thời gian để diễn và người xem cần thời gian để thấy. Đừng nói điều hình đã nói.

## Viết film.js

```js
const nguon=[...];                         // dữ liệu tĩnh tính một lần
music('mo-mang');play('harp','E5 G5 C6','sang+.4');snd('vat/glass_01','nong');
film(t=>{
 cam([[0,0,3,9,.7],['sang',1,3.4,7,.7]]);  // 1 trạng thái và máy quay
 backdrop('dusk');                         // 2 xa trước, gần sau
 box(-1,1,2,{mat:'stone',lit:1-.6*win('sang','ket')});
 const p=P(0,2);txt('2',p[0],p[1]-80,120*pop('sang+.4'),COL.amber);  // 3 chữ gắn vào vật
 vignette();
});
```

- **Khung hình là hàm thuần của `t`.** Phim được vẽ song song và không theo thứ tự, nên biến nhớ từ khung trước (`x+=v`) sẽ nhấp nháy. Tính vị trí từ `t`, hạt dùng `rnd(k)`.
- **Bám mốc câu, không viết số giây cứng**: `seg('nong@.3','nong$')`. Sửa lời thì hình tự khớp lại.
- **Neo chữ bằng `P(...)`**, để chữ đi theo vật khi máy quay di chuyển.
- **Bộ máy chỉ là điểm xuất phát.** `c` là canvas 2D thường. Vật trung tâm của phim xứng đáng được vẽ riêng: thân nhiều lớp màu chuyển, một phía sáng một phía tối, viền sáng, bóng đổ, chi tiết nhỏ chuyển động. Hình tròn và chữ nhật phẳng một màu làm phim trông như bản nháp.
- **Mỗi phim một thế giới riêng.** `backdrop` có sẵn chỉ để phác nhanh; phim thật nên có trời, đất, ánh sáng vẽ riêng theo chủ đề.
- Luôn có chuyển động nền nhẹ (hạt, sóng, máy quay trôi) để không đứng hình.
- Khổ dọc: chừa khoảng 12% dưới và 8% trên cho nút của ứng dụng. Cỡ chữ từ 40, số chính 120-270.

Cần một phim hoàn chỉnh để tham khảo (30 giây, nước, gạch, công thức bay): đọc [assets/vi-du-hung-nuoc-mua/film.js](assets/vi-du-hung-nuoc-mua/film.js). Chỉ đọc khi thật sự vướng, tệp dài khoảng 7 nghìn ký tự.

Âm thanh mặc định: một giọng hợp chủ đề, `music(...)` nhẹ bên dưới, vài tiếng động khớp hình. Chọn nhạc, nhạc cụ, tiếng thật: [references/am-thanh.md](references/am-thanh.md). Chọn giọng, nhiều giọng, ngôn ngữ khác, giọng của người dùng, phim không lời: [references/giong-doc.md](references/giong-doc.md).

## Xem và sửa cho đỡ tốn

- `shots` không kèm mốc sẽ chụp cuối mỗi câu. Chọn 6-9 mốc có diễn biến, xem một ảnh ghép thay vì từng ảnh. Một mốc duy nhất cho ảnh lớn để soi chi tiết. Nhận mốc theo câu: `shots phim/x sang nong@.5 ket$`.
- Nhìn ảnh và tự hỏi: mắt rơi vào đâu trước? Có khoảng chết lớn không? Vật chính có đủ lớn (từ nửa bề ngang) không? Hai khung kề nhau có khác nhau đủ để kể chuyện không?
- `check` báo chữ đè, bị che, nhỏ, khó đọc, ra ngoài, nằm ở vùng nút của ứng dụng, bị mũi tên xuyên qua; khối lồng vào nhau, vật không bao giờ vào khung; khung trống, đứng hình, tên tiếng sai và lỗi mã, kèm giây. Hình tự vẽ bằng `c` thì nó không biết, cần thì khai bằng `mark`. Nó không biết phim có đẹp hay dễ hiểu không, việc đó là của bạn. Lỗi nào là chủ ý thì bỏ qua.
- Chỉ kiểm một đoạn chuyển động: `render <dir> --draft --from nong --to 'nong$'` (tên câu hoặc số giây).
- Dựng phim ngốn RAM. Đừng chạy cùng lúc hai lệnh `hh.mjs`. Nếu trình duyệt bị đóng giữa chừng, thêm `--tabs 1`.
- Sửa phim có sẵn: chỉ sửa đúng chỗ cần trong `film.js`, câu đọc không đổi sẽ không phải đọc lại.
