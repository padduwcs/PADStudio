<p align="center"><img src="docs/logo.webp" alt="PADStudio" width="240" /></p>

<h1 align="center">PADStudio</h1>
<p align="center">Skill giúp coding agent của bạn làm video hoạt họa giải thích.</p>
<p align="center"><a href="README.md">English</a> · <strong>Tiếng Việt</strong></p>

<p align="center">
  <img src="docs/hung-nuoc-mua.webp" alt="Nước dâng giữa các bức tường gạch rồi tràn qua bức tường thấp hơn" height="270" />
  <img src="docs/troi-xanh.webp" alt="Ánh sáng trắng tách thành các sóng dài ngắn khác nhau" height="270" />
</p>
<p align="center"><img src="docs/may-bay.webp" alt="Dòng khí chảy quanh cánh máy bay nghiêng" height="270" /></p>

Chỉ cần nói điều bạn muốn:

> Làm video dọc 45 giây giải thích vì sao trời xanh.

Agent tìm ý tưởng hình ảnh, viết lời, vẽ phim bằng code, dò lỗi bố cục rồi xuất MP4 kèm phụ đề. Mọi chủ đề, ngôn ngữ, khổ hình, có hoặc không có giọng đọc.

## Cài đặt

```bash
npx skills add padduwcs/PADStudio
```

Hoặc chép `skills/padstudio` vào thư mục skill của agent, ví dụ `~/.claude/skills/` với Claude Code.

Cần Node.js 22 trở lên, [FFmpeg](https://ffmpeg.org), và Chrome, Edge hoặc Chromium. Không phải cài gói npm nào.

## Giọng đọc

Giọng tiếng Việt chạy ngay trên máy bằng [VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS). Phần này tùy chọn, cần Python 3.10 trở lên và tải khoảng 1 GB; bạn nhờ agent cài giúp. Với ngôn ngữ khác, bạn có thể nối một chương trình đọc bất kỳ, tự thu giọng, hoặc làm phim không lời. Xem [hướng dẫn giọng đọc](skills/padstudio/references/giong-doc.md).

## Nên biết

- **Đây là bản đầu.** Các phim thật được làm trên Windows 11 với Claude Code. Bài kiểm tự động cũng dựng được phim ngắn không lời trên Windows và Linux. macOS và agent khác chưa được xác nhận.
- **Phim là code do agent viết và chạy trong trình duyệt trên máy bạn.** Hãy dùng agent mà bạn tin cậy.
- **Hãy kiểm lại kiến thức.** Phần dò lỗi tìm được chữ đè nhau hay quá nhỏ, không biết lời giải thích có đúng hay không.

## Ứng dụng cũ

PADStudio trước đây là một xưởng làm video chạy trên máy. Bản đó được giữ ở nhánh [`legacy-app`](https://github.com/padduwcs/PADStudio/tree/legacy-app).

## Giấy phép

[MIT](LICENSE). Phông Manrope theo [SIL Open Font License](skills/padstudio/assets/fonts/OFL.txt). Logo PADStudio thuộc về tác giả.
