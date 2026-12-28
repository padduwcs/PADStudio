# Nội dung: hiểu phim, chọn hướng, viết

Đọc trước khi viết `film.json`, cho mọi loại phim. Người dùng đưa sẵn lời, nhạc, dàn ý hay kịch bản thì giữ ý và giọng của họ, chỉ báo chỗ sai hay khó làm.

## 1. Phim này để làm gì
Trả lời trong đầu: ai xem, xem ở đâu, xem xong thì họ *hiểu, cảm thấy, nhớ* hay *làm* điều gì. Không phải phim nào cũng giải thích: có phim để cười, để nhớ một cái tên, để nghe nhạc, để ngắm. Điều gì không phục vụ mục đích đó thì bỏ.

## 2. Thứ gì dẫn dắt
Thứ dẫn dắt được làm trước và giữ nhịp cho cả phim, mọi thứ khác bám theo nó. Hỏi: **bỏ thứ gì đi thì phim này không còn là nó nữa?**

| Dẫn dắt bằng | Thường gặp ở | Làm trước | Mốc của hình |
|---|---|---|---|
| **Lời** | giải thích, tài liệu, kể có người dẫn | lời đọc | câu |
| **Nhạc** | MV, nhịp nhanh, nhạc hình | bài nhạc và chỗ nó đổi | phách: `beatAt` `pulse`; tiếng thật trong tệp nhạc: `hits` `notes` |
| **Câu chuyện** | phim ngắn, quảng cáo có tình huống | các cảnh: ai muốn gì, vướng gì, đổi ra sao | đoạn không lời, có `dur` |
| **Nhân vật** | hài, hội thoại, linh vật | tính cách và phản ứng, rồi lời thoại | động tác và câu thoại |
| **Hình và chuyển động** | logo, chữ động, trừu tượng, vòng lặp, thư giãn | khung đẹp nhất, rồi đường tới và rời nó | đoạn không lời |
| **Dữ liệu** | biểu đồ động, so sánh, bản đồ | số liệu đã kiểm, điều bất ngờ nhất trong đó | lúc số đổi |
| **Vật có thật** | sản phẩm, máy móc, kiến trúc, giao diện | vật dựng cho đúng, thứ tự cho xem | góc nhìn |

Đây là gợi ý. Phim có hai ba thứ cùng quan trọng thì vẫn chọn một thứ dẫn, xem phần kết hợp ở SKILL.md. Một phim có thể đổi thứ dẫn dắt giữa chừng, hoặc được dẫn bởi thứ không có trong bảng, như một ảnh mẫu hay một ràng buộc của người dùng. Lời đọc chỉ thêm khi nó làm phim hay hơn. Phim được dẫn bằng nhạc, câu chuyện, nhân vật hay hình mà tự nhiên có người đọc thuyết minh thường là đã chọn nhầm.

**Phim không lời:** `lines` là các đoạn `{"id":"roi","dur":2.4}`, nối liền nhau, mốc dùng như câu. Đoạn dài ngắn khác nhau theo việc diễn ra trong đó, đừng chia đều.

## 3. Nghĩ ba hướng rồi mới chọn
Ba hướng phải khác nhau cả **cách kể** lẫn **hình ảnh chính**, không phải ba cách nói của một ý. Ý đầu tiên thường là ý ai cũng nghĩ ra. Chọn hướng hợp mục đích ở mục 1 nhất mà tắt tiếng vẫn đáng xem (phim dẫn bằng nhạc thì hỏi: nghe nhạc có thấy đúng hình đó không), rồi nói cho người dùng trong một hai câu. Làm nhiều phim cho cùng một người thì đừng lặp cấu trúc phim trước.

## 4. Mở, nhịp, kết
- **Ba giây đầu** phải có thứ đáng nhìn đang chuyển động.
- **Nhịp cần chỗ nhanh chỗ chậm.** Trước điều quan trọng thì chậm lại hoặc lặng đi. Cả phim đều đều thì không có gì nổi lên.
- **Mỗi đoạn phải đổi một điều**: vị trí, cảm xúc, hiểu biết, hay góc nhìn. Không đổi gì thì gộp hoặc bỏ.

**Kết là một đoạn, không phải một câu** (phim theo một bài nhạc thì kết theo nhạc: dung-chung/theo-nhac.md mục 6). Phim hay bị cụt vì dừng ngay khi hết chuyện để nói. Đoạn kết cần đủ bốn nhịp:
1. *Tới đích:* điều phim hứa đã xong. Mọi thứ mới dừng ở đây.
2. *Nghỉ:* 0,8-1,5 giây để người xem kịp thấm (`gap` nếu có lời).
3. *Khép:* một câu hoặc một hình quay về điều mở đầu, về nhân vật, hay về đời sống người xem. Câu cuối nói chậm hơn chút (`speed` bớt 0,05), đọc lên phải nghe như đã xong.
4. *Dư âm:* 2-3,5 giây hình làm nốt **một việc trọn vẹn**: máy quay lùi ra, vật trở về chỗ, trời đổi sáng. Đừng để khung đứng chờ, đừng tắt chữ rồi cắt.

Phim rất ngắn như logo thì bốn nhịp gộp vào một lần dừng cho đủ nhìn. Vòng lặp thì không có kết: khung cuối nối được vào khung đầu.

## 5. Lời để nghe, không phải để đọc
- Khoảng 2,5 từ mỗi giây. Câu ngắn dài xen nhau; câu nào đọc to phải lấy hơi giữa chừng thì cắt.
- `gap` 0,5-1,5 giây sau chỗ hình cần thời gian để diễn. Im lặng đúng chỗ cũng là lời kể.
- Không nói điều hình đã cho thấy. Nói điều hình không nói được: vì sao, nghĩa là gì, đang nghĩ gì.
- Dùng từ người xem dùng. **Lời thoại** thì mỗi người nói một kiểu, muốn một điều; che tên đi vẫn phải nhận ra ai đang nói.
- Bỏ câu sáo, nhất là khi nó lặp ở nhiều phim: "bạn có bao giờ tự hỏi", "hãy cùng tìm hiểu", "thật ra", "đó chính là lý do", "không chỉ... mà còn", ba vế đều chằn chặn, câu kết khái quát ai cũng nói được.
- Đọc lại một lượt chỉ để hỏi: bỏ câu này đi, phim có mất gì không?

## 6. Khi người dùng muốn duyệt trước
Họ nói "cho tôi xem lời trước", hoặc sở thích đã lưu có `approve`: đưa ý tưởng một câu, rồi bảng ngắn *lời hoặc việc xảy ra | hình* cho từng đoạn, rồi dừng chờ. Chưa chạy `voice`, chưa viết `film.js`. Họ sửa thì sửa đúng chỗ đó và làm tiếp, không hỏi lại từ đầu. Không ai yêu cầu thì làm một mạch.

## 7. Sửa phim theo lời người dùng
Đổi lời nói thường của họ ra câu và mốc: chạy `voice` để xem mốc, `shots` để thấy "đoạn giữa", "chỗ con cáo" là câu nào. Nói lại một câu bạn hiểu chỗ nào, rồi sửa.

| Họ nói | Sửa |
|---|---|
| chậm lại, nhanh lên | `speed`, `gap`, `dur` của đúng đoạn đó; hình bám mốc nên tự giãn theo |
| đổi màu, đổi vật, to lên | hằng số hoặc hàm vẽ vật đó trong `film.js` |
| lời chưa hay, đọc sai | `text`, `say`, `take` của câu đó |
| nhạc, tiếng to nhỏ | `music`, `snd`, `mix`, rồi `render --sound` |
| bỏ đoạn này | xoá câu trong `film.json`, rồi tìm mốc của nó trong `film.js` |

Giữ nguyên mọi thứ họ không nhắc tới. Xem lại chỗ vừa sửa và hai chỗ giáp nó trước khi dựng.
