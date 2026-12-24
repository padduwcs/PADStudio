# Giọng đọc

Đặt trong `film.json`. Chỉ câu nào đổi chữ, đổi giọng hoặc đổi `take` mới bị đọc lại.

## Tiếng Việt: VieNeu-TTS, chạy trên máy
`"voice": {"engine":"vieneu","name":"Hải Đăng"}`. Cài một lần: `node hh.mjs doctor --voice` (tải khoảng 1 GB, hỏi người dùng trước).

| | Bắc | Trung | Nam |
|---|---|---|---|
| Nam | Hải Đăng, Phạm Tuyên (tự nhiên); Thiện Minh, Thanh Bình (kể chuyện); Minh Đức (tin tức) | Quang Sơn | Thái Sơn (kể chuyện); Minh Triết (tin tức) |
| Nữ | Trúc Ly, Đoan Trang (tự nhiên); Ngọc Linh (kể chuyện); Mai Anh (tin tức) | Ngọc Trân | Thục Đoan (kể chuyện); Thùy Dung (tin tức) |

Viết số, ký hiệu, từ viết tắt thành chữ như người đọc: "ba phẩy một bốn", "xê ô hai". Dùng `say` nếu phụ đề cần dạng khác.

## Ngôn ngữ khác hoặc giọng khác: engine `cmd`
Gọi bất kỳ chương trình đọc nào, mỗi câu một lần. Lệnh chạy trong thư mục phim. Chỗ thay: `{text}`, `{text_file}` (UTF-8), `{out}` (tệp wav), `{voice}` (lấy từ name). Thêm `"stdin": true` để đưa câu qua stdin.

```json
"voice": {"engine":"cmd","name":"en_US-lessac-medium","cmd":["python","-m","piper","-m","{voice}","-f","{out}","--input-file","{text_file}"]}
```
Piper có giọng cho vài chục thứ tiếng (`pip install piper-tts`, rồi đứng trong thư mục phim chạy `python -m piper.download_voices <tên>`). Dịch vụ qua mạng sẽ gửi lời đọc ra ngoài và có thể tốn tiền: hỏi người dùng trước.

## Người dùng tự thu: engine `files`
Để tệp `clips/<id>.wav` (hoặc mp3, m4a, ogg), mỗi câu một tệp.

## Không giọng: `"voice": false`
Độ dài mỗi câu tính theo số chữ, hoặc đặt `dur`. Gọi `caption()` trong film.js để lời hiện thành phụ đề.

## Kiểm giọng
Không nghe được thì chép lời lại để so: `python <skill>/scripts/nghe.py vi clips/*.wav` (cần faster-whisper). Máy ít RAM thì đừng chạy cùng lúc với đọc hoặc dựng phim. Câu nào chép ra sai chữ quan trọng: tăng `take`, hoặc đổi cách nói.
