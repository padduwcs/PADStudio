# Lyric Video (lời hát thành hình)

Đọc khi phim có một bài hát và **lời hát là nhân vật chính**: chữ hiện đúng lúc ca sĩ hát, và cách nó hiện làm người xem cảm được câu hát. Đích để nhắm: người không biết bài này vẫn hát nhẩm theo được, và nhớ một hình của phim.

Đọc trước hai tệp dùng chung: [../dung-chung/theo-nhac.md](../dung-chung/theo-nhac.md) (chọn bài, chọn đoạn, dựng theo nhạc) và [../dung-chung/chu-dong.md](../dung-chung/chu-dong.md) (cách bày chữ, đọc được, nhấn). Tệp này nói phần riêng: lời đúng, giờ đúng, và lời hát sống trong phim thế nào.

## 1. Có bài, có lời gốc, rồi kiểm lời
Đã có sẵn `loi-<bài>.json` thì để cạnh tệp nhạc rồi sang mục 2.

1. **Bài hát:** theo-nhac.md mục 1.
2. **Tự tìm lời gốc, đừng để máy chép lời.** Máy nghe hát hay sai và bịa cả câu. Tìm theo tên bài và tên ca sĩ: lrclib.net (có sẵn giờ từng câu, tiện để đối chiếu), trang của nghệ sĩ, trang lời bài hát, trang hợp âm (tiếng Việt: Hợp Âm Chuẩn, hopamviet.vn). So hai nguồn nếu có. Tên tệp thường cho biết đây là bản gốc, remix hay hát lại: ba bản có thể khác lời, khác thứ tự. Không tìm thấy thì xin người dùng.
3. Ghi vào `loi.txt`, mỗi dòng một hơi hát, khoảng 4-10 chữ (dòng dài hơn thì cắt ở chỗ ca sĩ nghỉ), **theo đúng thứ tự được hát**: điệp khúc hát hai lần thì chép hai lần. `[Điệp khúc]`, `[Am]` tự bị bỏ qua. Chỉ dùng cho phim, đừng chép cả lời bài có bản quyền ra câu trả lời.
4. **`lyrics <phim> bai.mp3 loi.txt --lang vi`** (khoảng 1-2 phút, cần `doctor --listen`). Chạy cả bài một lần để biết bản này hát những gì; chọn đoạn xong (mục 2) thì chỉ để lại lời của đoạn đó và chạy lại với `--from`, `--to`, kết quả sạch hơn. Nó so lời với tiếng hát, rồi dò giây của từng chữ vào `loi-<bài>.json`. Đọc kỹ những gì nó in:

| In ra | Làm gì |
|---|---|
| KHÔNG KHỚP | sai bài, sai bản hoặc sai `--lang`. Tìm lời khác, đừng dùng tạm |
| LỜI CÒN THIẾU | có hát mà lời chưa có, thường là đoạn lặp lại. Nằm trong đoạn làm phim và đúng là có câu hát ở đó thì chép thêm rồi chạy lại |
| CÓ THỂ NGÂN HOẶC LẶP | chữ cuối câu ngân dài làm máy nghe thành câu khác. Giữ nguyên lời |
| KHÔNG CÓ TRONG ĐOẠN NÀY | bản này không hát những câu đó, hoặc chúng nằm ngoài đoạn. Đã bỏ |
| NGẮN BẤT THƯỜNG, KÉO GIÃN | chữ hay câu bị đặt sai chỗ, hay gặp nhất là do vừa chép thêm một câu mà ca sĩ không hát. Bỏ câu đó ra |
| HÁT KHÁC LỜI | ca sĩ hát khác bản in. Viết theo tiếng hát, và nói với người dùng |
| KHÔNG RÕ, KHÔNG NGHE RA, chưa chắc | nhờ người dùng nghe đúng chỗ đó ở trang nghe thử |

   Hết cảnh báo chưa có nghĩa là đúng: sửa lời để máy im mà các chữ bên cạnh ngắn lại hay dạt đi thì trả lời về như cũ. Một chữ sai giờ thì sửa thẳng trong `loi-<bài>.json`: `"words":[["chữ",giây bắt đầu,giây hết],...]`, giây của bài hát, chưa tính `shift`.
5. **Tai người dùng quyết định sớm hay trễ.** Máy dò các chữ rất đều nhau, nhưng cả bài có thể cùng lệch tới .2 giây, mỗi bài mỗi khác, và không phép đo nào của máy tự biết. Đưa `out/nghe-loi.html` cho người dùng: họ kéo thanh trượt tới khi khớp rồi báo con số, bạn chạy `lyrics <phim> bai.mp3 --shift -.17`. Làm việc này trước khi dựng phim. Chưa ai nghe thì nói rõ là chưa ai nghe.

## 2. Chọn đoạn
Người dùng không nói độ dài thì lấy khoảng một phút trọn ý: một lời và một điệp khúc. Ghép hai đoạn bằng `song --join` (theo-nhac.md mục 1) thì `sung()` tự theo cả hai.

Lời nhắc tới ma túy, tình dục, chửi thề mà phim đăng mạng xã hội: nói trước là nền tảng có thể hạn chế, giữ đúng lời, đừng vẽ ra thứ đó. Muốn nhẹ đi thì để cảnh che chữ ngay sau khi hát.

## 3. Chọn kiểu
Chọn theo giọng hát và nhịp bài, đừng mặc định một kiểu. Phân vân thì nhìn tốc độ hát: hát dày thì mắt chỉ kịp đọc, để chữ dẫn; hát thưa thì còn chỗ cho hình.

| Kiểu | Hợp với | Chữ | Dựng |
|---|---|---|---|
| **Chữ dẫn, hình phụ** (kinetic lyric) | rap, pop, điện tử, hát nhanh | từng chữ một hoặc xếp khối, đầy khung | cắt theo nhịp, đổi nền theo câu |
| **Chữ trong một thế giới** | ballad, indie, bài có một hình ảnh mạnh | làm bằng chất liệu của cảnh: vết ngón tay trên kính mờ, giấy cắt dán keo sữa | một cú liền |
| **Chữ là vật chất** | bài có nhạc và lời ngang nhau, muốn hoà làm một | chính là mực, cát, khói, ánh sáng của cảnh: tụ thành chữ đúng lúc hát rồi tan về khối | khuôn đứng yên hoặc một cú liền; kiểu Vật chất của nhac-hinh.md |
| **Chữ trên hình theo nhạc** | nhạc có tiếng đàn, trống nổi bật | gọn, giữ một chỗ | theo kiểu của nhac-hinh.md |
| **Hát theo** (karaoke) | bài chậm, ngoại ngữ, cộng đồng | dòng đứng yên, sáng dần theo từng chữ | khuôn đứng yên |
| **Chữ đi cùng câu chuyện** | bài kể chuyện | xen vào chỗ trống của cảnh | như phim ngắn, chữ không che hành động |

**Đúng với mọi kiểu:**
- **Lấy hình từ một ý của bài**, không minh họa từng danh từ.
- Bỏ lời đi thì phim mất hẳn thứ chính. Còn nguyên thì chữ mới chỉ là phụ đề.
- Đoạn không lời cũng phải có việc: dẫn tới chữ đầu tiên, hoặc nhường khung cho nhạc.
- Khung cuối gom được cả bài: hình, chữ cuối, hoặc câu đáng nhớ nhất, giữ tới khi nhạc tắt.

## 4. Đúng lúc
`new <phim> --lyrics` tạo sẵn một phim nhỏ kiểu xếp khối đã nối `sung()` với `word()`; kiểu từng chữ một thì thay bằng đoạn mã ở chu-dong.md mục 5.
```js
const L=sung();                        // từng câu {text,t,e,words:[{w,t,e}]}, giây của phim
film(t=>{ for(const l of L)for(const w of l.words)if(t>=w.t)word(w,()=>veChu(w,t-w.t)); });
```
- **Chữ bắt đầu hiện đúng `w.t`** và đọc được trong khoảng .15 giây.
- **Giọng hát quyết chữ nào hiện lúc nào; trống lái phần còn lại**: nền, đèn, cỡ khung, điểm cắt. Trống được làm rung cả khung, nhưng đừng làm riêng chữ đang hát nhảy khỏi chỗ, mắt sẽ mất dấu lời.
- Chữ và tiếng trống cách nhau dưới .08 giây thì gộp vào cùng một khung, lấy tiếng trống: hai cú sát nhau trông như lỡ nhịp.
- Điểm cắt rơi giữa một chữ đang ngân thì dời sang đầu chữ kế, hoặc giữ chữ đó nguyên chỗ qua điểm cắt.
- Khối chữ: từ cuối câu yên ít nhất .25 giây rồi máy mới rời hay chữ mới tan, và câu cũ tan hết trước khi câu mới hiện ở cùng chỗ. Hai câu sát nhau thì cho câu sau vào khi máy còn đang tới, đừng cắt cụt câu trước.

## 5. Khi chữ nằm trong một thế giới
- **Đầu câu mới có một hai chữ, khung dễ trống.** Xếp chữ trước cho cả câu, rồi cho máy vào sát hàng đang hát và lùi dần khi có thêm hàng; hoặc giữ một vật chính luôn ở phần còn lại của khung.
- Mỗi câu 2-4 hàng, mỗi hàng tự to cho vừa bề ngang.
- Máy lướt nhanh giữa hai câu thì nhoè theo hướng đi. Lướt chéo thì cho chiều ngang tới trước, nếu không chữ đầu câu bị mép khung cắt.
- Có thứ thay đổi từ đầu tới cuối: người đi xa dần, trời sáng dần, bức tường đầy dần.
- Sợi, dây, vệt nối các chữ thì vẽ **sau** chữ, đầu nối khuất dưới nét.

## 6. Làm và tự xét
1. Loại phim này không viết trọn phim trong một lượt. Ba khung tĩnh cỡ lớn trước (`shots <phim> <giây> --out khung-1.jpg`): câu đầu, câu đắt nhất, khung cuối. Hình chưa đẹp thì chưa làm chuyển động. Cần duyệt sớm thì đưa ba khung này cùng trang `out/nghe-loi.html`; kiểu cắt nhanh thì bỏ qua bước này, làm thẳng bước 2 rồi đưa đoạn đó có tiếng, vì ảnh tĩnh không nói được gì về nhịp.
2. Làm 8-10 giây chỗ hát dày nhất, xem được rồi mới làm cả bài.
3. **Vẽ mỗi chữ bên trong `word(w,()=>{...})`**, kể cả khi ghép từ từng chữ cái hay vẽ lên canvas phụ. Nhờ đó `check` xét từng chữ đúng lúc vừa được hát: LỜI KHÔNG HIỆN, LỜI HIỆN SỚM, ra ngoài, bị che, đè, khó đọc. Vẽ lên canvas phụ thì cả lúc vẽ lên canvas đó phải nằm trong `word`; `check` so khung có chữ với khung bỏ chữ để biết chữ có rõ không, còn đè hay bị che thì phải tự nhìn. Chữ có thứ phủ lên (tuyết lấp, vết xoá) thì vẽ chữ đó và lớp phủ **trước**, các chữ khác sau, để lớp phủ không lem sang chữ bên cạnh. Bỏ sót `word` thì chữ đó bị báo KHÔNG HIỆN. Mới làm một đoạn thì `check <phim> --from --to`.
4. `motion` để tìm chỗ nhảy. Dùng `follow` cho trống và đàn, **đừng khai chữ hát**: chữ dày quá nên con số đo ra vô nghĩa, giờ của chữ đã có `check` lo.
5. `shots --big` (bốn khung dọc hay hai khung ngang một hàng) ở `w.t+.2` của những chữ đầu câu, cuối câu, và mọi chữ được diễn nghĩa. Đọc từng khung như người chưa biết lời.
6. Khi đưa phim, nói rõ: chỗ nối nhạc nếu có, câu nào viết khác bản in, con số sớm trễ đã có ai nghe chưa.
