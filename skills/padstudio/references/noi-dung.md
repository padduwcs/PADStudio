# Nội dung: nghĩ, tra, viết lời

Đọc trước khi viết `film.json`. Người dùng đưa sẵn lời hoặc dàn ý thì giữ ý và giọng văn của họ, chỉ báo chỗ sai hay khó đọc thành tiếng.

## 1. Người xem đang ở đâu
Trả lời trong đầu: ai xem, họ đã biết gì, đang tin sai điều gì, xem xong thì *thấy* được gì mà trước đó không thấy. Một phim ngắn chỉ cần một điều đó. Điều hay mà không phục vụ nó thì bỏ.

## 2. Nghĩ ba hướng rồi mới chọn
Ba hướng phải khác nhau cả **lối kể** lẫn **hình ảnh chính**, không phải ba cách nói của một ý. Ý đầu tiên thường là ý ai cũng nghĩ ra. Chọn hướng mà tắt tiếng vẫn hiểu được nhiều nhất và hợp người xem nhất, rồi nói cho người dùng hướng đã chọn trong một hai câu.

| Lối kể | Hợp khi | Dễ hỏng khi |
|---|---|---|
| **Câu hỏi rồi lời giải** | có hiện tượng ai cũng gặp mà ít ai hiểu | lời giải đoán được ngay |
| **Đi theo một nhân vật**: giọt nước, đồng tiền, gói hàng | có hành trình, vòng tuần hoàn, chuỗi cung ứng | nhân vật chỉ để trang trí |
| **Đặt cạnh nhau** | hai thứ hay bị nhầm, trước và sau | hai bên không cùng điều kiện |
| **Làm từng bước** | thuật toán, công thức, cách chế tạo | bước nào cũng dài như nhau |
| **Phá hiểu lầm** | nhiều người đang tin sai | nhắc cái sai kỹ quá, người xem nhớ cái sai |
| **Dòng thời gian** | lịch sử, sự phát triển | thành danh sách năm tháng, thiếu nguyên nhân |
| **Giả sử** "nếu... thì sao" | muốn thấy vai trò của một thứ bằng cách bỏ nó đi | hậu quả bịa quá tay |
| **Thu phóng** từ rất nhỏ tới rất lớn | kích thước, số lượng khó hình dung | thiếu vật quen để so |
| **Đối thoại** | có hai góc nhìn, người hỏi và người biết | một người chỉ biết "ồ, vậy à" |
| **Một khoảnh khắc kéo dài** | chuyện xảy ra quá nhanh: tia sét, cú va chạm | không có gì mới sau 5 giây |

Trộn được. Làm nhiều phim cho cùng một người thì đổi lối kể, đừng lặp cấu trúc phim trước.

## 3. Hình trước, lời sau
Viết mỗi đoạn thành cặp *hình gì đổi* và *lời gì*. Đoạn nào chỉ có lời thì chưa có phim: tìm hình cho nó, hoặc bỏ. Những thứ thường làm hình mạnh: một ẩn dụ vật lý nhìn là hiểu; đi từ một trường hợp cụ thể tới quy luật; giữ một sân khấu và đổi góc nhìn, ánh sáng thay vì cắt sang trang mới; số và chữ mọc ra từ vật; nói tới đâu vật đó sáng lên. Đây là gợi ý, không phải danh sách phải làm đủ.

Ba giây đầu phải có thứ đáng nhìn đang chuyển động.

**Kết là một đoạn, không phải một câu.** Phim hay bị cụt vì dừng ngay khi hết thông tin. Đoạn kết cần đủ bốn nhịp:
1. *Tới đích:* ý chính đã được trả lời xong. Mọi thông tin mới dừng ở đây.
2. *Nghỉ:* `gap` 0,8-1,5 giây trước câu cuối, để người xem kịp "à" một tiếng.
3. *Khép:* câu cuối không đưa thêm kiến thức. Nó quay về điều mở đầu, về nhân vật, hoặc về đời sống người xem, nói chậm hơn một chút (`speed` bớt 0,05). Đọc to lên phải nghe như đã xong, không như còn vế sau.
4. *Dư âm:* 2-3,5 giây sau tiếng nói cuối, hình làm nốt **một việc trọn vẹn**: máy quay lùi ra, nhân vật quay sang nhìn nhau, vật trở về chỗ, trời đổi sáng. Đừng để khung đứng chờ, đừng tắt chữ rồi cắt. Nhạc tự kết ngay sau lời.

## 4. Kiểm kiến thức
1. Liệt kê mọi khẳng định trong lời và **trong hình** (hướng mũi tên, thứ tự, tỉ lệ, màu, bên nào sáng).
2. Con số, năm, tên người, "đầu tiên", "lớn nhất", và mọi câu "vì... nên...": tra lại, kể cả khi bạn thấy quen. Ưu tiên nguồn gốc, sách giáo khoa, cơ quan chuyên môn; chuyện gây tranh cãi thì cần hai nguồn độc lập.
3. Tìm thêm "hiểu lầm thường gặp về X". Nhiều lời giải thích phổ biến là sai, ví dụ cánh máy bay nâng được vì khí bên trên phải đi quãng dài hơn.
4. Đơn giản hoá thì được, nói sai thì không. Bỏ ngoại lệ mà làm câu thành sai thì thêm "thường", "gần như", hoặc đổi câu. Hình không đúng tỉ lệ mà dễ gây hiểu lầm thì ghi trên hình.
5. Ghi nguồn đã dùng vào `"sources"` của film.json, chúng được chép ra `out/nguon.txt`. Tra không ra thì bỏ điều đó khỏi phim, hoặc nói cho người dùng biết. Đừng đoán.

Sức khoẻ, pháp luật, tiền bạc: nói nguyên lý chung, không khuyên người xem làm theo.

## 5. Lời để nghe, không phải để đọc
- Khoảng 2,5 từ mỗi giây. Câu ngắn dài xen nhau; câu nào đọc to phải lấy hơi giữa chừng thì cắt.
- `gap` 0,5-1,5 giây sau chỗ hình cần thời gian để diễn. Im lặng đúng chỗ cũng là lời kể.
- Không nói điều hình đã cho thấy. Nói điều hình không nói được: vì sao, nghĩa là gì.
- Dùng từ người xem dùng. Thuật ngữ chỉ đưa ra sau khi họ đã thấy thứ nó gọi tên.
- Bỏ câu sáo, nhất là khi nó lặp ở nhiều phim: "bạn có bao giờ tự hỏi", "hãy cùng tìm hiểu", "thật ra", "đó chính là lý do", "không chỉ... mà còn", ba vế đều chằn chặn, câu kết khái quát ai cũng nói được.
- Đọc lại một lượt chỉ để hỏi: bỏ câu này đi, phim có mất gì không?

## 6. Khi người dùng muốn duyệt trước
Họ nói "cho tôi xem lời trước", hoặc sở thích đã lưu có `approve`: đưa ý tưởng một câu, rồi bảng ngắn *lời | hình* cho từng câu, rồi dừng chờ. Chưa chạy `voice`, chưa viết `film.js`. Họ sửa thì sửa đúng chỗ đó và làm tiếp, không hỏi lại từ đầu. Không ai yêu cầu thì làm một mạch.

## 7. Sửa phim theo lời người dùng
Đổi lời nói thường của họ ra câu và mốc: chạy `voice` để xem mốc, `shots` để thấy "đoạn giữa", "chỗ con cáo" là câu nào. Nói lại một câu bạn hiểu chỗ nào, rồi sửa.

| Họ nói | Sửa |
|---|---|
| chậm lại, nhanh lên | `speed`, `gap` của đúng câu đó; hình bám mốc nên tự giãn theo |
| đổi màu, đổi vật, to lên | hằng số hoặc hàm vẽ vật đó trong `film.js` |
| lời chưa hay, đọc sai | `text`, `say`, `take` của câu đó |
| nhạc, tiếng to nhỏ | `music`, `snd`, `mix`, rồi `render --sound` |
| bỏ đoạn này | xoá câu trong `film.json`, rồi tìm mốc của nó trong `film.js` |

Giữ nguyên mọi thứ họ không nhắc tới. Xem lại chỗ vừa sửa và hai chỗ giáp nó trước khi dựng.
