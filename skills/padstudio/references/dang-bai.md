# Phim để đăng: TikTok, Reels, Shorts, YouTube

Đọc khi biết phim sẽ đăng ở đâu. `new <phim> --for tiktok|reels|shorts|youtube` chọn khổ hình và bật vài điều để `check` nhắc. Không biết đăng đâu thì không chào, không kêu gọi, vào thẳng nội dung và kết gọn. Người dùng muốn khác thì theo họ.

## Video ngắn: TikTok, Reels, Shorts
- **1-2 giây đầu là thứ lạ nhất của phim**, đang chuyển động, hiểu được khi tắt tiếng. Không chào, không logo, không giới thiệu. Thường là đem khoảnh khắc mạnh nhất lên đầu, hoặc bắt đầu ngay giữa chuyện.
- **Một ý, 20-45 giây**, phim hài một trò có thể ngắn hơn, phim theo bài hát thì dài theo đoạn nhạc trọn câu. Cứ 2-4 giây hình có một thay đổi đáng kể: vật mới, góc mới, số mới. Lời ngắn hơn phim thường.
- **Phụ đề trên hình:** `caption()`, gọi sau `vignette()`; phim lời bài hát thì khỏi, chữ trong hình đã là lời. Lời dài thì cắt thành nhiều câu ngắn để mỗi lần chỉ hiện một hai dòng.
- **Kết trọn rồi mới nối về đầu.** Ngắn vẫn phải đủ bốn nhịp kết ở noi-dung.md, `tail` 2-3 giây. Muốn phim lặp thì trong lúc dư âm đưa hình về giống khung đầu; đừng cắt ngang để bắt người xem xem lại.

## YouTube
- **15 giây đầu:** cho thấy điều gây tò mò, nói rõ phim sẽ trả lời gì, rồi mới chào nếu kênh có câu chào. Câu chào không quá 3 giây.
- Phim trên 3 phút thì chia phần; cuối mỗi phần mở ra câu hỏi của phần sau.
- **Màn hình cuối:** nếu họ gắn video khác, để `tail` 8-12 giây với nền còn chuyển động và khoảng trống bên phải, không đặt chữ quan trọng ở đó.

## Lời mời ở cuối
Không bắt buộc. Có thì gắn với chính nội dung phim, để người xem *làm* một việc: "Lần tới có chớp, bạn thử đếm xem", "Đố bạn: nếu bỏ viên gạch này đi thì sao?". Tránh "nhớ like và đăng ký" lặp ở mọi phim, trừ khi người dùng muốn.

## Hứa gì thì trả nấy
Mở đầu, tiêu đề và ảnh bìa chỉ nói điều phim thật sự cho thấy. Không dùng "99% người không biết", "sự thật gây sốc", con số bịa, hay câu hỏi mà phim không trả lời.

## Bản sắc kênh
Lưu bằng `prefs ... --here <thư mục của kênh>` khi người dùng dặn cho cả kênh: `for`, `voice`, `logo`, `channel` tên kênh, `greeting` câu chào, `ending` câu kết hoặc `"không"`, `style`. Câu chào có sẵn mà phim là video ngắn thì vẫn đặt sau khoảnh khắc mở đầu, hoặc bỏ nếu họ không yêu cầu cứng.

## Ảnh bìa và bài đăng
Trong film.json:
```json
"cover": {"at":"d2+.1","text":"Sét ở xa bao nhiêu?"},
"post": {"title":"Vì sao chớp trước, sấm sau?","description":"Hai câu nói phim này cho thấy gì.","tags":["khoahoc","samset"]}
```
- `cover <phim> [mốc]` tạo `out/bia.jpg`. Chọn khung có vật chính to, rõ; chữ 2-6 từ, đọc được khi ảnh nhỏ bằng ngón tay, không lặp lại tiêu đề. Chữ của phim ở khung đó tự ẩn, muốn giữ thì `"keepText": true`. Muốn bố cục riêng hoặc dải tối sau chữ che mất mặt nhân vật thì `cover(chữ=>{...})` trong film.js: dải tối và chữ mặc định không vẽ nữa, bạn tự vẽ chữ, ví dụ `txt(chữ,W/2,300,120)`. Nhớ xem lại ảnh.
- `post` được chép ra `out/dang-bai.txt` kèm nguồn. Tiêu đề dưới 60 chữ cái thì ít bị cắt; 3-5 hashtag sát nội dung.
- Có tiếng thu thật, nhạc cụ, đồ 3D trong skill thì không bắt buộc ghi công, nhưng ghi cũng tốt.

Muốn cả hai bản ngang và dọc: làm hai thư mục phim, dùng chung lời và hàm vẽ, nhưng xếp lại bố cục cho bản dọc. Cắt hai bên của bản ngang gần như luôn hỏng.
