# Tranh và đoạn video do công cụ AI tạo

Hợp khi kiểu hình hứa độ kĩ của một bức tranh vẽ tay hay một tấm ảnh: ngón tay cầm nắm, nếp vải, nét mặt nhìn gần. Đổi lại, bạn không cầm được từng nét: điều gì không đưa cho công cụ thì nó tự đoán, và mỗi lần đoán một khác. Hình gọn, chữ, số, sơ đồ, giao diện, thứ phải khớp từng phách nhạc thì mã hay 3D chắc tay hơn. Một cảnh có thể dùng cả hai.

## Mình có gì
Đây là hai khả năng riêng, có cái này chưa chắc có cái kia: **tạo tranh**, và **làm tranh chuyển động**. Chỉ xem thôi, chưa cài hay chạy gì:
- điều đã ghi về máy này từ phim trước (`prefs`);
- công cụ có sẵn trong phiên làm việc của bạn;
- chương trình, agent khác trên máy; card đồ hoạ, bộ nhớ, ổ đĩa có kham nổi không;
- người dùng. Họ biết máy và tài khoản của mình, hỏi một câu nhanh hơn lục khắp ổ đĩa.

Chỉ tạo được tranh thì phim vẫn sống được: máy quay đi qua các lớp gần xa, mưa, khói, ánh đèn làm bằng mã, nhân vật giữ dáng ở đúng khoảnh khắc đáng nhìn, việc lớn xảy ra ở chỗ cắt cảnh. Không có gì thì xem cài được gì, hoặc chọn kiểu hình mà mã hay 3D làm trọn được.

## Hỏi một lần
Gom vào một lần hỏi mọi thứ đụng tới người dùng: tiền hay lượt dùng, hình và lời gửi ra ngoài, tải nặng, nhờ agent khác, máy bận bao lâu. Nói luôn bạn đề nghị gì, và nếu họ không muốn thì phim sẽ làm thế nào. Không có ai trả lời thì chỉ dùng thứ không phải xin.

Xem giấy phép có cho dùng phim vào việc họ cần không. Mặt người thật thì chỉ của chính người dùng hoặc người đã đồng ý.

## Tranh trước, chuyển động sau
Tranh chưa đẹp khi đứng yên thì động lên cũng không đẹp, mà sửa tranh rẻ hơn sửa đoạn nhiều. Giữ một nhân vật qua các cảnh: [tranh-ve.md](tranh-ve.md).
- **Thứ gì quan trọng thì phải nhìn thấy trong tranh.** Chỉ tả bằng lời thì nó hiện ra theo ý của công cụ.
- **Cảnh có tranh đầu và tranh cuối** thì đặt hai tranh cạnh nhau trước khi chạy. Mọi thứ không định cho động phải cùng chỗ, cùng cỡ, cùng ánh sáng; lệch ở đâu thì công cụ biến chỗ ấy thành chuyển động.
- **Mỗi đoạn một việc.** Việc dài thì chia ở chỗ đằng nào cũng cắt cảnh.
- Thử một đoạn ngắn ở đúng chỗ khó nhất rồi mới làm các đoạn khác: có công cụ chưa có nghĩa là nó làm được việc này, ở máy này.

## Ghép thành một phim
Đưa vào bằng `videos` và `clip` (engine.md); chữ, tiếng và máy quay vẫn là của `film.js`.
- **Nhịp do bạn quyết, không phải do đoạn.** Lấy khúc đang động, bỏ phần đầu và cuối còn đứng. Đoạn diễn chậm hơn ý bạn thì lấy khung nhanh hơn: `clip('a.mp4',1.3*s)`.
- **Hai cảnh liền nhau** thì đặt khung cuối của cảnh trước cạnh khung đầu của cảnh sau. Màu, độ sáng, độ nét hay trôi khác nhau giữa các đoạn; chỉnh cả đoạn cho khớp.
- **Xem từng khung liền nhau** (`motion <phim> <mốc>`): tay, mặt, và cả những thứ đáng ra đứng yên. `check` không biết bên trong đoạn có gì.

## Nhớ cho lần sau
Dùng được rồi thì ghi lại cho máy này: có gì, gọi thế nào, cỡ nào chạy ổn, mất bao lâu.
```
node <skill>/scripts/hh.mjs prefs set tao-hinh "máy này có, chỉ dùng khi phim cần: tranh ...; chuyển động ..."
```
`new` in dòng này ra ở mọi phim sau, nên giữ mấy chữ "chỉ dùng khi phim cần". Việc tốn tiền thì vẫn hỏi lại.
