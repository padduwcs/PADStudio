# Giọng đọc

Đặt trong `film.json`. Chỉ câu nào đổi chữ, đổi giọng hoặc đổi `take` mới bị đọc lại. Đổi `speed` thì không phải đọc lại.

```json
"voice": {"name":"Hải Đăng","speed":0.95},
"lines": [
 {"id":"hoi","voice":"Trúc Ly","text":"Anh ơi, sao trời lại xanh?"},
 {"id":"dap","text":"Để anh kể cho nghe. [cười]","speed":0.9}
]
```
`voice` của phim là giọng chung; `voice` trong một câu là giọng riêng câu đó. Hai người nói chuyện thì chọn giọng khác hẳn nhau: nam với nữ, hoặc Bắc với Nam.

**Hai người nói với nhau.** Câu nào không ghi `gap` đều nghỉ đúng ,6 giây sau đó, cả cuộc trò chuyện như vậy nghe thành đọc lần lượt. Đặt `gap` từng câu theo lòng người đáp: đáp ngay ,05-,15; cãi, ngắt lời thì số âm (`-.2`: câu sau vào khi câu này chưa dứt); ngập ngừng ,6-1. Lặng lâu hơn nữa thì phải có việc đang diễn ra trong hình. `"phone":true` ở một câu cho giọng nghe như từ đầu dây bên kia, dùng cho người đang không có trong hình. Câu một hai chữ ("Ừ.", "Ơi.") mỗi lần đọc một vẻ: đổi `take` vài lần rồi chọn.

**Giọng nhân vật.** `"pitch"` ở một câu hoặc trong `voice` nâng hay hạ giọng theo nửa cung, từ -8 đến 8, tốc độ không đổi và không phải đọc lại: giọng nữ `4` nghe như trẻ con, giọng nam `-3` thành ông kẹ, quái vật. Quá 5 thì méo. Một nhân vật cũng nên đổi `pitch` khi đổi thái độ: con ma lúc dọa `-3`, lúc ngượng `0`.
```json
{"id":"be1","voice":{"name":"Ngọc Huyền","pitch":4},"text":"Chú che hết đèn của cháu rồi."}
```
Tiếng người không lời (hắt xì, cười khúc khích) cho phim không thoại: đọc nó ở một phim phụ, rồi chép tệp trong `clips/` sang và gọi `snd('file','mốc',{src:'hat-xi.wav'})`. Rên, thở, ngáp thì máy hay đọc thành chữ; không ra thì để tiếng khác nói thay, ví dụ một nhạc cụ lên xuống theo tâm trạng.

## Chọn giọng
- `voices`: 25 giọng Việt, có giới tính, miền, kiểu đọc. `voices --demo` tạo trang cho người dùng bấm nghe (lần đầu mất vài phút, hỏi trước). `voices --demo "câu bất kỳ"` để nghe đúng câu họ muốn.
- `voices en` (hay ja, fr, de...): giọng Piper của ngôn ngữ đó.
- Người dùng không chọn thì hợp theo chủ đề: khoa học, thuật toán dùng tự nhiên (Hải Đăng, Ngọc Huyền, Trúc Ly); lịch sử, thiên nhiên dùng kể chuyện (Thiện Minh, Ngọc Linh, Thái Sơn, Thục Đoan); tin tức, kinh tế dùng tin tức (Minh Đức, Mai Anh).

## Tiếng Việt: VieNeu-TTS, chạy trên máy
Cài một lần: `doctor --voice` (mất vài phút, chiếm khoảng 1,4 GB, hỏi người dùng trước). Viết số, ký hiệu, từ viết tắt thành chữ như người đọc: "ba phẩy một bốn", "xê ô hai"; dùng `say` nếu phụ đề cần dạng khác. Chèn được `[cười]`, `[thở dài]`, `[hắng giọng]`, phụ đề tự bỏ các dấu này.

**Giọng từ mẫu thu:** `"voice": {"sample":"toi.wav","name":"Tôi"}`, tệp 5-15 giây, một người nói, phòng yên tĩnh. Chỉ làm với giọng của chính người dùng hoặc người đã đồng ý; không giả giọng người nổi tiếng hay người khác. Dùng lại nhiều lần thì lưu theo tên: `voices add "Giọng của tôi" toi.wav`, sau đó `"voice": "Giọng của tôi"` ở mọi phim; `voices remove` để xoá.

## Ngôn ngữ khác: Piper, chạy trên máy
`doctor --voice en_US-lessac-medium` cài một giọng, rồi `"voice": "en_US-lessac-medium"`. Đặt `"lang"` trong film.json theo ngôn ngữ lời đọc.

## Chương trình khác: engine `cmd`
Mỗi câu gọi một lần, chạy trong thư mục phim. Chỗ thay: `{text}`, `{text_file}` (UTF-8), `{out}` (tệp wav), `{voice}` (lấy từ name). Thêm `"stdin": true` để đưa câu qua stdin.
```json
"voice": {"engine":"cmd","name":"alloy","cmd":["python","doc.py","--voice","{voice}","--in","{text_file}","--out","{out}"]}
```
Dịch vụ qua mạng sẽ gửi lời đọc ra ngoài và có thể tốn tiền: hỏi người dùng trước.

## Người dùng tự thu: `"voice": {"engine":"files"}`
Để tệp `clips/<id>.wav` (hoặc mp3, m4a, ogg), mỗi câu một tệp. Đặt ở một câu thì chỉ câu đó dùng tệp thu.

## Không giọng: `"voice": false`
Độ dài mỗi câu tính theo số chữ, hoặc đặt `dur`. Gọi `caption()` trong film.js để lời hiện thành phụ đề. Phim không có lời nào thì bỏ `text`, chỉ ghi `{"id":"roi","dur":2.4}`; trộn được đoạn không lời với câu có giọng.
