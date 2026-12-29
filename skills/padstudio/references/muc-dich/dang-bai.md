# Phim để đăng

`new <phim> --for tiktok|reels|shorts|youtube` chọn khổ hình và bật vài điều để `check` nhắc. Không biết đăng đâu thì đừng chào, đừng kêu gọi.

## Video ngắn: TikTok, Reels, Shorts
- 1-2 giây đầu là thứ lạ nhất của phim, đang chuyển động, hiểu được khi tắt tiếng. Không chào, không logo.
- Một ý, 20-45 giây. Phụ đề trên hình bằng `caption()`, gọi sau `vignette()`; lời dài thì cắt thành nhiều câu ngắn. Phim đã hiện lời bài hát thì khỏi.
- Vẫn cần đoạn kết trọn vẹn. Muốn lặp thì trong lúc kết đưa hình về giống khung đầu, đừng cắt ngang.

## YouTube
- 15 giây đầu cho thấy điều gây tò mò và phim sẽ trả lời gì, rồi mới chào nếu kênh có câu chào (dưới 3 giây).
- Trên 3 phút thì chia phần, cuối mỗi phần mở ra câu hỏi của phần sau.
- Có gắn video khác ở cuối thì `tail` 8-12 giây, chừa trống bên phải.

Tiêu đề, ảnh bìa và lời mở chỉ hứa điều phim thật sự cho thấy. Lời mời ở cuối không bắt buộc; có thì gắn với nội dung phim, để người xem làm hay thử một việc.

Bản sắc của kênh lưu bằng `prefs ... --here <thư mục của kênh>`: `for voice logo channel greeting ending style`.

## Ảnh bìa và bài đăng
Trong film.json:
```json
"cover": {"at":"d2+.1","text":"Sét ở xa bao nhiêu?"},
"post": {"title":"Vì sao chớp trước, sấm sau?","description":"Hai câu nói phim này cho thấy gì.","tags":["khoahoc","samset"]}
```
- `cover <phim> [mốc]` tạo `out/bia.jpg`. Chọn khung có vật chính to, rõ; chữ 2-6 từ, không lặp lại tiêu đề. Chữ của phim ở khung đó tự ẩn, muốn giữ thì `"keepText": true`. Muốn bố cục riêng thì gọi `cover(chữ=>{...})` trong film.js và tự vẽ chữ.
- `post` được chép ra `out/dang-bai.txt` kèm nguồn. Tiêu đề dưới 60 chữ cái, 3-5 hashtag sát nội dung.

Cần cả bản ngang và dọc: làm hai thư mục phim dùng chung lời và hàm vẽ, xếp lại bố cục cho từng khổ. Cắt hai bên của bản ngang gần như luôn hỏng.
