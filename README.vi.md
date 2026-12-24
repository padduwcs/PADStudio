<p align="center"><img src="docs/logo.webp" alt="PADStudio" width="240" /></p>

<h1 align="center">PADStudio</h1>
<p align="center">Skill giúp coding agent của bạn làm video hoạt họa, 2D hoặc 3D.</p>
<p align="center"><a href="README.md">English</a> · <strong>Tiếng Việt</strong></p>

<p align="center"><img src="docs/bach-dang.webp" alt="Trận Bạch Đằng theo chất tranh sơn mài: nước rút, chiến thuyền mắc trên bãi cọc" width="600" /></p>
<p align="center">
  <img src="docs/la-vang.webp" alt="Kính lúp trên chiếc lá cho thấy màu xanh tan dần, lộ ra màu vàng" height="300" />
  <img src="docs/sam-chop.webp" alt="Hai anh em ngồi hiên nhà đếm giây giữa chớp và sấm" height="300" />
</p>
<p align="center"><img src="docs/kim-loai-lanh.webp" alt="Hai viên đá 3D rơi xuống thớt gỗ và chảo đồng" width="600" /></p>

Bạn chỉ cần nói điều mình muốn:

> Làm video TikTok 30 giây giải thích vì sao chớp đến trước sấm.

Agent chọn cách kể, tra kiến thức, viết lời, vẽ phim bằng code, dò lỗi hình và tiếng, rồi xuất MP4 kèm phụ đề. Bạn dặn gì thì agent theo đó. Điều bạn không nói sẽ dùng mặc định hợp với chủ đề.

## Bạn có thể yêu cầu

- **Mọi phong cách:** tối giản, tranh truyện, sơn mài, 3D như thật, hoặc theo ảnh mẫu bạn đưa.
- **Mọi giọng đọc:** 25 giọng Việt, hơn 50 ngôn ngữ qua Piper, nhiều giọng trong một phim, giọng bạn tự thu, hoặc không lời.
- **Nhạc và tiếng động:** nhạc nền soạn theo không khí phim, chơi bằng nhạc cụ thu thật, hơn 200 tiếng động thật, hoặc tệp của bạn.
- **Hợp nơi đăng:** cách mở, cách kết, phụ đề, ảnh bìa và bài đăng cho TikTok, Reels, Shorts hay YouTube.
- **Sửa bằng lời thường:** "đoạn giữa chậm lại", "nhạc nhẹ hơn".
- **Nhớ thói quen của bạn:** "từ nay luôn dùng giọng này", cho mọi phim hoặc chỉ một thư mục.

Xem ví dụ trong [hướng dẫn sử dụng](docs/huong-dan.md).

## Cài đặt

```bash
npx skills add padduwcs/PADStudio
```

Hoặc chép `skills/padstudio` vào thư mục skill của agent, ví dụ `~/.claude/skills/` với Claude Code.

Cần Node.js 22 trở lên, [FFmpeg](https://ffmpeg.org), và Chrome, Edge hoặc Chromium. Không phải cài gói npm nào. Nếu máy thiếu gì, hãy nhờ agent kiểm tra: nó sẽ tìm đúng lệnh cài cho máy bạn.

Giọng đọc, đồ 3D, nhạc cụ và tiếng động chỉ tải khi có phim cần tới. Nặng nhất là giọng tiếng Việt, khoảng 1 GB, cần Python 3.10 trở lên.

## Nên biết

- **Đã làm phim thật trên Windows 11 với Claude Code.** Bài kiểm tự động cũng dựng được phim ngắn không lời trên Windows, macOS và Linux. Agent khác, cùng với 3D và giọng đọc trên macOS và Linux, chưa được xác nhận.
- **Phim là code do agent viết và chạy trong trình duyệt trên máy bạn.** Hãy dùng agent mà bạn tin cậy.
- **Hãy kiểm lại kiến thức trước khi đăng.** Skill yêu cầu agent tra cứu và ghi nguồn, nhưng agent vẫn có thể sai.
- **Chỉ tạo giọng từ người đã cho phép bạn.**

## Ghi công

Những thứ sau dùng thương mại được, không bắt buộc ghi công trong video:

- [three.js](https://threejs.org) (MIT): dựng 3D
- [Poly Haven](https://polyhaven.com) (CC0): mô hình, vật liệu và ánh sáng 3D
- [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE) (CC0): nhạc cụ
- rubberduck trên [OpenGameArt](https://opengameart.org) (CC0): tiếng động

Giọng Việt của [VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS) (Apache 2.0). Ngôn ngữ khác dùng [Piper](https://github.com/OHF-Voice/piper1-gpl), mỗi giọng có giấy phép riêng nên hãy xem lại trước khi dùng thương mại.

## Ứng dụng cũ

PADStudio trước đây là một xưởng làm video chạy trên máy. Bản đó được giữ ở nhánh [`legacy-app`](https://github.com/padduwcs/PADStudio/tree/legacy-app).

## Giấy phép

[MIT](LICENSE). Phông Manrope theo [SIL Open Font License](skills/padstudio/assets/fonts/OFL.txt). Logo PADStudio thuộc về tác giả.
