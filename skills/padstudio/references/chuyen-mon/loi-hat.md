# Lyric Video (lời hát thành hình)

Đọc khi phim có một bài hát và **lời hát là nhân vật chính**: chữ hiện đúng lúc ca sĩ hát, và cách nó hiện làm người xem cảm được câu hát. Đích để nhắm: người không biết bài này vẫn hát nhẩm theo được, và nhớ một hình của phim.

Hình không lời ăn theo nhạc thì đọc nhac-hinh.md. Phim này dùng chung với tệp đó mục 4 (đường đi) và mục 5 (máy quay).

## 1. Có bài, có lời gốc, rồi kiểm lời
1. **Bài hát.** Người dùng đưa tệp: chép vào thư mục phim với tên ngắn (`bai.mp3`) trước khi chạy lệnh nào. Họ nhờ tìm hộ thì tìm bài CC BY hoặc CC0 **do người thật hát** (Free Music Archive, archive.org, trang của chính nghệ sĩ), đọc giấy phép ở trang của bài, và nghi bài có dấu hiệu làm bằng AI thì nói ra trước khi đưa. Bài có bản quyền do người dùng đưa thì cứ làm, nhắc một câu là đăng lên mạng có thể bị gỡ hoặc tắt tiếng.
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
Không dặn làm cả bài thì lấy khoảng một phút trọn ý: một lời và một điệp khúc, vào đầu câu, ra cuối câu. Muốn có đoạn kết thật của bài thì ghép hai lần `music()`, cắt ở chỗ hai đoạn giống hệt nhau (điệp khúc đầu sang điệp khúc cuối). `song <phim> bai.mp3 --join 50.4` tìm giúp: từ giây 50.4 nhảy tới đâu thì nghe như chưa cắt, và in sẵn hai dòng `music`:
```js
music('bai.mp3',{skip:13.2,to:37.2,out:.04});music('bai.mp3',{skip:144.2,from:37.16,in:.04,out:2});
```
`sung()` tự theo cả hai. Nhờ người dùng nghe chỗ nối.

Lời nhắc tới ma túy, tình dục, chửi thề mà phim đăng mạng xã hội: nói trước là nền tảng có thể hạn chế, giữ đúng lời, đừng vẽ ra thứ đó. Muốn nhẹ đi thì để cảnh che chữ ngay sau khi hát.

## 3. Chữ là diễn viên
- **Chữ làm bằng chất liệu của thế giới trong phim**, không phải phụ đề đặt lên trên cảnh. Ví dụ: bài buồn đêm mưa, chữ là vết ngón tay viết trên kính mờ, nhìn xuyên qua thấy đèn phố; bài vui tên "Crazy Glue", chữ là giấy cắt dán bằng keo sữa. Thử bỏ chữ ra: cảnh còn lại phải thấy thiếu.
- **Lấy hình từ một ý của bài**, không minh họa từng danh từ. Mỗi câu nhiều nhất một chữ được diễn đúng nghĩa của nó ("apart" bị kéo rời, "gạt đi hết" bị bàn tay quệt mất); những chữ khác chỉ đi vào thật gọn. Chữ nào cũng diễn thì không chữ nào nổi.
- **To nhỏ theo nghĩa và theo giọng**: chữ được nhấn, được ngân thì to. Chữ nối (thì, là, of, the) nhỏ lại.
- **Thử phông với đúng lời bài này**, phóng to từng chữ. Phông viết tay hay có chữ đọc nhầm (có phông chữ q trông như s) hoặc thiếu dấu tiếng Việt. Chữ hỏng thì đổi phông hoặc tự vẽ lại.
- Sợi, dây, vệt nối các chữ thì vẽ **sau** chữ, đầu nối khuất dưới nét. Đè lên mặt chữ thì vừa khó đọc vừa trông như vật lạ.

## 4. Đúng lúc
`new <phim> --lyrics` tạo sẵn một phim nhỏ đã nối `sung()` với `word()`.
```js
const L=sung();                        // từng câu {text,t,e,words:[{w,t,e}]}, giây của phim
film(t=>{ for(const l of L)for(const w of l.words)if(t>=w.t)word(w,()=>veChu(w,t-w.t)); });
```
- **Chữ bắt đầu hiện đúng `w.t`** và đọc được trong khoảng .15 giây. Hiện dần cả nửa giây thì tai thấy trễ dù giờ đúng.
- **Giọng hát lái chữ, trống chỉ lái cảnh vật** (đèn thở theo tiếng trầm, giọt mưa rơi theo tiếng vỗ). Chữ nảy theo trống khi đang được hát thì mắt mất dấu lời.
- **Đọc xong mới đi**: từ cuối câu đứng yên ít nhất .25 giây rồi máy mới rời hay chữ mới tan. Hai câu sát nhau thì cho câu sau vào khi máy còn đang tới, đừng cắt cụt câu trước.
- Câu cũ tan hết trước khi câu mới hiện ở cùng chỗ.
- **Khoảng không lời cũng phải có việc.** Đoạn dạo đầu làm một việc dẫn thẳng tới chữ đầu tiên (chai keo chạy một đường, chữ dán xuống đúng đường đó).

## 5. Khung hình và máy quay
- **Đầu câu mới có một hai chữ, khung dễ trống.** Xếp chữ trước cho cả câu, rồi cho máy vào sát hàng đang hát và lùi dần khi có thêm hàng; hoặc giữ một vật chính luôn ở phần còn lại của khung.
- Mỗi câu 2-4 hàng, mỗi hàng tự to cho vừa bề ngang. Thứ tự đọc phải thấy ngay: trái sang phải, trên xuống dưới.
- Máy lướt nhanh giữa hai câu thì nhoè theo hướng đi. Lướt chéo thì cho chiều ngang tới trước, nếu không chữ đầu câu bị mép khung cắt.
- Cả phim là một nơi, có thứ thay đổi từ đầu tới cuối (người đi xa dần, trời sáng dần, bức tường đầy dần), và **khung cuối gom cả bài lại**: chữ cuối đứng yên 2-3 giây tới khi nhạc tắt.

## 6. Làm và tự xét
1. Loại phim này không viết trọn phim trong một lượt. Ba khung tĩnh cỡ lớn trước (`shots <phim> <giây> --out khung-1.jpg`): câu đầu, câu đắt nhất, khung cuối. Hình chưa đẹp thì chưa làm chuyển động. Cần duyệt sớm thì đưa ba khung này cùng trang `out/nghe-loi.html`.
2. Làm 8-10 giây chỗ hát dày nhất, xem được rồi mới làm cả bài.
3. **Vẽ mỗi chữ bên trong `word(w,()=>{...})`**, kể cả khi ghép từ từng chữ cái hay vẽ lên canvas phụ. Nhờ đó `check` xét từng chữ đúng lúc vừa được hát: LỜI KHÔNG HIỆN, LỜI HIỆN SỚM, ra ngoài, bị che, đè, khó đọc. Vẽ lên canvas phụ thì cả lúc vẽ lên canvas đó phải nằm trong `word`; `check` so khung có chữ với khung bỏ chữ để biết chữ có rõ không, còn đè hay bị che thì phải tự nhìn. Chữ có thứ phủ lên (tuyết lấp, vết xoá) thì vẽ chữ đó và lớp phủ **trước**, các chữ khác sau, để lớp phủ không lem sang chữ bên cạnh. Bỏ sót `word` thì chữ đó bị báo KHÔNG HIỆN. Mới làm một đoạn thì `check <phim> --from --to`.
4. `motion` để tìm chỗ nhảy. Dùng `follow` cho trống và đàn, **đừng khai chữ hát**: chữ dày quá nên con số đo ra vô nghĩa, giờ của chữ đã có `check` lo.
5. `shots --big` (bốn khung dọc hay hai khung ngang một hàng) ở `w.t+.2` của những chữ đầu câu, cuối câu, và mọi chữ được diễn nghĩa. Đọc từng khung như người chưa biết lời.
6. Khi đưa phim, nói rõ: chỗ nối nhạc nếu có, câu nào viết khác bản in, con số sớm trễ đã có ai nghe chưa.
