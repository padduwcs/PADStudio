# Lời bài hát

Xong phần đầu thì `sung()` cho từng câu, từng chữ kèm giây trong phim. Chỉ dùng lời để hiểu bài và đặt mốc cho hình thì không cần phần sau.

## Lấy lời, dò giờ
1. **Tìm lời gốc**: lrclib.net, trang của nghệ sĩ, trang lời, trang hợp âm (tiếng Việt: hopamchuan.com, hopamviet.vn). So hai nguồn nếu có; bản gốc, remix, hát lại có thể khác lời. Không thấy thì hỏi người dùng. Vẫn không có thì `lyrics <phim> bai.mp3` cho bản máy nghe, ở `out/loi-nghe.txt`: đủ để hiểu bài và đặt mốc, nhưng hay sai chữ nên đừng cho hiện lên phim khi chưa có người đối chiếu.
2. Ghi vào `loi.txt`, mỗi dòng một hơi hát 4-10 chữ, đúng thứ tự được hát, điệp khúc hát hai lần thì chép hai lần. Lời có bản quyền chỉ dùng trong phim, đừng chép cả bài ra câu trả lời.
3. **`lyrics <phim> bai.mp3 loi.txt --lang vi`** (1-2 phút, cần `doctor --listen`). Chạy cả bài một lần; chọn đoạn xong thì chỉ để lời của đoạn đó và chạy lại với `--from`, `--to`.

| In ra | Làm gì |
|---|---|
| KHÔNG KHỚP | sai bài, sai bản hoặc sai `--lang` |
| LỜI CÒN THIẾU | có hát mà lời chưa có, thường là đoạn lặp: đúng là có hát thì chép thêm |
| CÓ THỂ NGÂN HOẶC LẶP | chữ cuối ngân dài; giữ nguyên lời |
| NGẮN BẤT THƯỜNG, KÉO GIÃN | chữ đặt sai chỗ, thường do chép thừa một câu ca sĩ không hát |
| HÁT KHÁC LỜI | viết theo tiếng hát, và nói với người dùng |
| KHÔNG RÕ, chưa chắc | nhờ người dùng nghe đúng chỗ đó |

   Một chữ sai giờ thì sửa thẳng trong `loi-<bài>.json`: `"words":[["chữ",bắt đầu,hết],...]`, giây của bài hát.
4. **Sớm hay trễ do tai người quyết.** Cả bài có thể cùng lệch tới .2 giây mà máy không tự biết. Phim hiện lời thì đưa `out/nghe-loi.html` cho người dùng kéo thanh trượt trước khi dựng, rồi `lyrics <phim> bai.mp3 --shift -.17`. Chưa ai nghe thì nói rõ.

## Hiện lời lên phim
`new <phim> --lyrics` tạo sẵn mẫu. Cách bày chữ: chu-dong.md.
```js
const L=sung();                        // từng câu {text,t,e,words:[{w,t,e}]}, giây của phim
film(t=>{ for(const l of L)for(const w of l.words)if(t>=w.t)word(w,()=>veChu(w,t-w.t)); });
```
- Vẽ mỗi chữ bên trong `word(w,()=>{...})`, kể cả khi vẽ qua canvas phụ, để `check` xét từng chữ: LỜI KHÔNG HIỆN, HIỆN SỚM, bị che, khó đọc. Mới làm một đoạn thì `check <phim> --from --to`.
- Giọng hát quyết chữ nào hiện lúc nào; trống lái phần còn lại: nền, đèn, điểm cắt. Trống làm rung cả khung thì được, làm riêng chữ đang hát nhảy khỏi chỗ thì mắt mất dấu.
- Chữ và tiếng trống cách nhau dưới .08 giây thì gộp vào một khung. Điểm cắt rơi giữa một chữ đang ngân thì dời sang đầu chữ kế.
- Câu cũ tan hết trước khi câu mới hiện ở cùng chỗ. Đầu câu mới có một hai chữ thì khung dễ trống: cho máy vào sát rồi lùi dần, hoặc giữ một vật chính ở phần còn lại.
- Lớp phủ lên chữ (vết xoá, tuyết) thì vẽ cùng chữ đó, trước các chữ sau. Dây, vệt nối các chữ thì vẽ sau chữ.
- Bỏ lời đi mà phim còn nguyên thì chữ mới chỉ là phụ đề.
