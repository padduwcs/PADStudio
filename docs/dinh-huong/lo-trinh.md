# Lộ trình PADStudio

## Đích
Agent dùng PADStudio thì làm được mọi loại hoạt họa, và làm tốt đều tay. PADStudio là skill, không phải phần mềm.

[danh-sach-kha-nang.txt](danh-sach-kha-nang.txt) tả những khả năng agent cuối cùng nên có. Đọc nó như sau:
- Đó là bức tranh về đích, không phải thứ tự công việc, cũng không phải danh sách module phải xây.
- Khả năng đến từ đâu cũng được. Agent đã giỏi sẵn thì để nguyên, bên ngoài có sẵn thì dùng, PADStudio bù phần còn thiếu hoặc còn dở.
- Danh sách là bản tạm, thêm bớt được.
- Bản PADStudio hiện tại là điểm xuất phát, không giới hạn hướng đi.

## Cách đi
1. **Làm phần nền**, dùng chung cho mọi phim. Ví dụ: tự chọn hướng làm cho từng phim, tự nhận ra chỗ dở bằng cách nhìn và nghe. Đủ dùng là bắt đầu bước 2, rồi thêm bớt dần.
2. **Làm từng vòng, mỗi vòng một loại phim hoặc một nhóm gần nhau.** Trong một vòng:
   - dạy agent cách làm loại phim đó;
   - thêm công cụ, tài nguyên và cách kiểm tra mà nó cần;
   - làm phim thật, tinh chỉnh tới khi tốt;
   - thử lại vài loại phim cũ để chắc chúng không kém đi;
   - góp vào PADStudio, dò lại danh sách khả năng, rồi chọn vòng kế tiếp.

## Một phim cần những gì
Bảy yếu tố, rút từ mảng Kiến thức của danh sách khả năng:
1. **Kể chuyện:** kể gì, mở và kết ra sao.
2. **Đạo diễn:** góc máy, cỡ cảnh, bày cảnh.
3. **Hình:** phong cách (thuộc kiểu nào) và mỹ thuật (làm kiểu đó có đẹp không). Loại phim, 2D hay 3D, và phong cách là ba lựa chọn tách rời.
4. **Chuyển động:** mượt, có sức nặng, có hồn.
5. **Dựng:** cắt cảnh, chuyển cảnh, nhịp.
6. **Âm thanh:** giọng, nhạc, tiếng động.
7. **Nơi đăng và mục đích dùng.**

Công cụ, tài nguyên và cách kiểm tra được thêm để phục vụ bảy yếu tố này. **Một loại phim chỉ coi là xong khi chủ dự án duyệt đủ bảy yếu tố trên phim thật.** Duyệt một yếu tố không có nghĩa là duyệt các yếu tố khác, nên khi xin nhận xét phải nói rõ đang hỏi yếu tố nào.

## Kiến thức nằm ở đâu
Skill có ba phần. Một phim là một mục đích ghép với một hay vài cách làm, trên cùng một nền.
- **Nền** (`references/nen/`): phim nào cũng cần. Phim nào cũng phải đọc nên giữ ngắn nhất; thêm một điều thì xem bỏ được điều gì.
- **Cách làm** (`references/cach-lam/`): phim làm bằng gì. Hình khối, chữ, 3D, giao diện, bám nhạc.
- **Mục đích** (`references/muc-dich/`): phim để làm gì. Giải thích, phim cho bài nhạc, đăng bài.

## Khi nâng cấp skill
Đọc lại mục này trước mỗi lần sửa hướng dẫn. Skill tệ đi thường vì mỗi lần thêm vài dòng ở cuối một tệp mà không nhìn cả skill.
1. **Cho làm thử trước khi dạy.** Muốn thêm một loại phim thì để vài agent mới làm loại đó bằng skill đang có, đề tài khác nhau, mỗi agent một câu giao việc. Chỗ nào hỏng lặp lại ở nhiều phim mới là chỗ skill thiếu. Phim người làm skill tự làm dở chưa nói lên điều đó.
2. **Gom hết bài học của cả vòng rồi mới viết.** Góp ý của chủ dự án là để hiểu ý, không chép thành luật hay danh sách.
3. **Lọc từng điều.** Không có nó thì agent có làm sai không? Công cụ gây ra lỗi thì sửa công cụ, đừng thêm lời dặn. Đúng cho nhiều phim hay chỉ phim vừa làm? Lời giải riêng và gu của một phim thì ở lại phim đó. Ý tưởng, phong cách là của agent và người dùng, skill không quyết thay.
4. **Tìm chỗ của nó trong cả skill:** nền, cách làm hay mục đích. Đọc các tệp quanh chỗ đó. Mỗi ý nằm một chỗ, nên đã có ý gần giống thì sửa đoạn đang có.
5. **Viết cả tệp thành một mạch,** nói cách nghĩ chứ không liệt kê luật, rồi đọc lại từ `SKILL.md` như một agent mới. Bước nào muốn agent làm thật thì nói rõ nó phải để lại thứ gì và thế nào là xong; chỉ dặn "hãy nghĩ" thì agent lướt qua. Trước khi cắt một đoạn, xem nó có đang giúp phim tốt lên không.
6. **Thử lại bằng phim:** agent mới, đề tài khác hẳn, vẫn một câu giao việc, rồi so với phim của bước 1. Đọc cả nhật ký của agent xem nó có đi đúng đường không, đừng chỉ nhìn phim. Không khá hơn thì bỏ phần vừa thêm. Xem cả nó có kéo mọi phim về phía nó không: cho vài agent mới chỉ nêu hướng làm, nửa có phần ấy, nửa không, rồi so. Agent thử phải chạy ở thư mục riêng ngoài repo, vì agent phụ gọi từ đây vẫn nhận mục lục ghi nhớ của dự án. Đổi bộ máy thì chạy `tests/old-films.mjs`.

## Giữ cho linh hoạt
- Tất cả nằm trong một skill duy nhất. Agent chỉ mở phần cần dùng.
- Một phim kết hợp được nhiều phần. Yêu cầu không thuộc loại nào có sẵn thì agent vẫn làm được nhờ phần nền.
- Lộ trình thay đổi được khi làm thật thấy cần.
