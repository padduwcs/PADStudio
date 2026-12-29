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

Trước khi đưa một điều vào skill, hỏi ba câu:
1. Không có nó thì agent có làm sai không? Không thì khỏi viết.
2. Đúng cho nhiều phim hay chỉ một phim vừa làm? Chỉ một phim thì đừng viết thành lời khuyên chung.
3. Thuộc nền, cách làm hay mục đích? Mỗi ý nằm ở một chỗ, sửa đoạn đang có thay vì viết thêm đoạn mới.

Góp ý của chủ dự án là để hiểu ý, không chép thành luật hay danh sách: nghĩ xem ý đó nằm ở đâu trong cả skill rồi mới viết. Trước khi cắt một đoạn, xem nó có đang giúp phim tốt lên không. Góp ý về gu ở một phim thì sửa phim đó. Ý tưởng và phong cách là của agent và người dùng, skill không quyết thay.

## Giữ cho linh hoạt
- Tất cả nằm trong một skill duy nhất. Agent chỉ mở phần cần dùng.
- Một phim kết hợp được nhiều phần. Yêu cầu không thuộc loại nào có sẵn thì agent vẫn làm được nhờ phần nền.
- Lộ trình thay đổi được khi làm thật thấy cần.
