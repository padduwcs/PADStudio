# Hướng dẫn sử dụng

[English](guide.md) · **Tiếng Việt**

Bạn nói chuyện với agent như bình thường. Đây là ví dụ, không phải câu lệnh phải nhớ. Điều nào không quan tâm thì cứ bỏ qua.

## Bắt đầu một video

> Làm video giải thích vắc xin dạy cơ thể thế nào.

> Làm TikTok 40 giây cho trẻ em, vì sao nước biển mặn.

> Làm video 3D như thật cho YouTube, xem ổ khoá hoạt động ra sao.

> Đây là lời của tôi. Giữ nguyên lời, chỉ làm hình.

Mặc định bạn nhận một video 2D dài 30-60 giây, bằng ngôn ngữ của bạn, làm một mạch tới khi xong. Muốn duyệt trước thì thêm "cho tôi xem lời trước khi làm".

## Bắt đầu từ một bài nhạc

> Làm hình theo nhạc cho `song.mp3`. Bám tiếng trống, hình trừu tượng, đen và đỏ.

> Làm video lời bài hát cho `song.mp3`. Lời ở `loi.txt`.

Có lời đúng thì đưa luôn. Agent kiểm lời có khớp bài không, rồi tìm lúc từng chữ được hát. Cả bài vẫn có thể lệch sớm hay trễ một chút, nên agent đưa bạn một trang để nghe và chỉnh. Chỉ đăng phim khi bạn được phép dùng bài hát đó.

## Giới thiệu app, trang web

> Làm phim 20 giây về app của tôi: tìm chuyến, chọn ghế, trả tiền. Đây là ảnh màn hình.

> Làm phim giới thiệu trang web này, xoáy vào trình soạn thảo mới.

## Chọn phong cách

> Tối giản, nền trắng, một màu nhấn.

> Như tranh truyện thiếu nhi.

> Làm theo phong cách của ảnh này.

> Nhân vật vẽ kỹ như phim hoạt hình chiếu rạp.

Kiểu này cần công cụ tạo tranh hoặc làm video. Agent tự xem máy bạn có gì, rồi hỏi một lần trước khi dùng: tốn bao nhiêu, gửi gì ra ngoài, và nếu bạn không muốn thì làm cách nào. Phim như vậy lâu hơn nhiều, có khi hơn một tiếng.

3D hợp nhất với đồ vật đời thường, thiên nhiên và vũ trụ, vì có sẵn nhiều mô hình đẹp miễn phí. Phim 3D dựng lâu hơn.

## Chọn giọng

> Có những giọng nào? Cho tôi nghe thử.

Agent tạo một trang có nút nghe cho từng giọng Việt. Lần đầu mất vài phút.

> Hai người nói chuyện: một cô bé tò mò và anh trai.

> Dùng giọng trong tệp `toi.wav`.

Thu 5-15 giây ở chỗ yên tĩnh. Chỉ dùng giọng của bạn hoặc của người đã cho phép.

> Đọc bằng tiếng Nhật.

> Không cần giọng, chỉ phụ đề.

## Chọn nhạc và tiếng động

> Cho tôi nghe thử các kiểu nhạc.

> Nhạc nhẹ hơn. / Không nhạc. / Dùng tệp `nhac.mp3` của tôi.

Chỉ đổi tiếng thì mất vài giây, vì không phải vẽ lại hình.

> Nghe lại phim giúp tôi, xem có câu nào đọc sai hay bị nhạc che không.

Agent cho máy nghe bản đã trộn và chép lại lời để so. Lần đầu cần cài thêm khoảng 2 GB. Giọng có truyền cảm, nhạc có hay hay không thì vẫn cần tai bạn.

## Sửa video đã làm

Nói bạn thấy gì và muốn đổi thành gì:

> Đoạn có kính lúp nhanh quá.

> Cho con cáo to hơn, trời tối hơn.

> Bỏ câu cuối.

Những chỗ khác giữ nguyên.

## Nhờ nó nhớ

> Từ nay luôn dùng giọng Trúc Ly.

> Mọi video trong thư mục này: nền tối, kết bằng một câu hỏi.

> Bạn đang nhớ gì về sở thích của tôi?

> Quên sở thích về nhạc đi.

Lời dặn cho một video luôn được ưu tiên nhất, rồi tới sở thích của thư mục, rồi tới sở thích chung của máy. Video đã làm xong không tự thay đổi.

Sở thích của thư mục nằm trong tệp `padstudio.json` ngay tại đó, nên đi theo khi bạn chia sẻ thư mục. Sở thích chung nằm trong `.padstudio` ở thư mục cá nhân, cập nhật skill không ảnh hưởng tới nó.

## Đăng bài

> Làm thêm một bản cho TikTok.

> Cho tôi ảnh bìa và phần mô tả.

Trong thư mục `out` của video có phim, phụ đề (`phu-de.srt`), và khi bạn cần thì có ảnh bìa (`bia.jpg`), bài đăng (`dang-bai.txt`), nguồn đã tra (`nguon.txt`).

## Khi gặp trục trặc

| Bạn thấy | Nên nói hoặc làm |
|---|---|
| Báo thiếu ffmpeg hoặc trình duyệt | "Kiểm tra máy và cài giúp tôi thứ còn thiếu" |
| Đang dựng thì dừng giữa chừng | Tắt bớt chương trình cho nhẹ máy, rồi nói "dựng lại với một tab" |
| Đọc sai một từ | "Từ X đọc sai, phải đọc là Y" |
| Nghi sai kiến thức | "Kiểm lại ý này và cho tôi xem nguồn" |
