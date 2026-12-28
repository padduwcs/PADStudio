# Hình bám theo một bài nhạc

Dùng chung cho mọi phim có bài nhạc giữ nhịp: hình hóa nhạc, lời bài hát, MV, logo hay sản phẩm cắt theo nhạc. `new <phim> --music` tạo phim không giọng, 60 khung mỗi giây; có lời hát thì dùng `--lyrics`. Tệp này dạy cách nghe và cách khớp; chọn kiểu phim gì thì theo tệp chuyên môn và ý người dùng.

## 1. Có bài, nghe trước, vẽ sau
1. **Bài nào?** Người dùng đưa tệp: chép vào thư mục phim với tên ngắn. Họ nhờ tìm hộ: tìm bài CC0 hoặc CC BY **do người thật làm** (Free Music Archive, incompetech.com, musopen.org, archive.org, trang của nghệ sĩ), đọc giấy phép ngay trên trang của bài, ghi vào `"sources"`; CC BY thì nhắc họ kèm lời ghi công khi đăng. Nghi bài làm bằng AI thì nói ra trước khi đưa. Bài có bản quyền do người dùng đưa thì cứ làm, nhắc một câu là đăng lên mạng có thể bị gỡ hoặc tắt tiếng.
2. **`song <phim> bai.mp3`**, xem `out/nhac.jpg`: nhịp, các đoạn, chỗ ngắt. Nó in sẵn dòng `music(...)` và `lines`.
3. **Chọn đoạn.** Theo độ dài họ cho, làm tròn tới trọn câu nhạc (4 hay 8 ô); họ không nói thì khoảng một phút. Đoạn phải có đường đi: vào đầu câu, có chỗ nhạc đổi hẳn, ra cuối câu, `out` 2-3 giây. Muốn có đoạn kết thật của bài thì ghép hai lần `music()`: `song <phim> bai.mp3 --join 50.4` tìm chỗ nhảy nghe như chưa cắt và in sẵn hai dòng. Nhờ người dùng nghe chỗ nối.
4. Giữ nguyên bài: không ép to nhỏ, và mặc định không thêm tiếng động.

## 2. Bám tiếng nào
Hỏi: nghe bài này, tai người ta đi theo cái gì?

| Tiếng | Lấy bằng |
|---|---|
| trống | `hits('bass')`, `hits('snare')`, `hit(...)`: tiếng trống thật. Bass trượt dài thì tự ghi giây: tìm chỗ `level('bass')` còn cao từ .3 giây trở lên sau một tiếng trống |
| đàn, piano, từng nốt | `notes()`: cao thấp, mạnh nhẹ, dài ngắn. Giai điệu thường là nốt cao nhất của mỗi lúc |
| nhiều nhạc cụ | cả hai: `hits` cho trống, `notes()` cho phần còn lại, chia theo `low`, `high` (bass thường dưới phím 48). Xem trước bằng `song ... --notes` |
| tiếng dài, dày đặc, không tách được | `level` độ to từng dải, `spec` 24 dải trầm tới cao |
| chính sóng âm | `scope()`: dạng sóng thật quanh giây đang vẽ |
| giọng hát | `sung()`, sau khi chạy `lyrics` (chuyen-mon/loi-hat.md) |
| nhịp đều | `beatAt`, `pulse`: để cắt cảnh, đổi thế. Trống đảo phách (drill, trap) thì vật bám `hits`, điểm cắt vẫn theo phách, trừ một hai cú muốn đánh mạnh thì cắt đúng tiếng trống |

`beatAt` đếm theo ô bốn phách: nhạc nhịp ba (valse) hay nhịp co giãn thì đừng dùng, lấy nốt trầm làm mốc. `song` báo CHƯA CHẮC phách 1 thì so với nốt trầm trước khi tin. Máy nghe ra nốt chứ không biết nhạc cụ gì, tên gọi là bạn đoán.

## 3. Nhạc lái thứ gì
Nhạc có nhiều tầng thời gian. Cho mỗi tầng lái một thứ thì hình dày mà không rối:

| Tầng | Hợp để lái |
|---|---|
| từng tiếng (trống, nốt, chữ hát) | vật: nảy, loé, sinh ra, bị đẩy |
| phách, ô nhịp | điểm cắt, đổi thế, máy quay nhích |
| câu nhạc (4-8 ô) | góc nhìn, bố cục, thêm bớt vật |
| đoạn nhạc | màu, ánh sáng, cả thế giới |

Viết bảng *tiếng nào, vật nào, làm gì* trước khi vẽ và giữ nguyên tới cuối: người xem học luật đó trong vài giây đầu, từ đó mắt và tai mới nhập làm một.

## 4. Đúng lúc
- **Hình bắt đầu đổi đúng khung tiếng vang lên**, và đổi mạnh nhất ngay lúc đó. Lỗi hay gặp nhất là làm mềm cả lúc vào: chuyển động đẹp mà không dính gì tới nhạc. Chỉ làm mềm lúc ra. Vật cần đà thì khởi động sớm khoảng .03 giây. Giây của `hits` trễ hơn tiếng thật chừng .01-.02 giây; cắt thật gắt thì trừ đi chừng đó.
- **Phần sau tuỳ chất tiếng.** Tiếng gõ: loé rồi tắt. Trầm nặng: đẩy một làn sóng lan đi. Ngân: giữ theo độ dài nốt (`d`). Tiếng to thì to, nhỏ thì nhỏ.
- Nốt nhanh thì hiệu ứng nhỏ, tắt trước khi nốt sau vào; không thì chúng dính thành một vệt đứng yên.
- **Báo trước được thì báo:** mọi thứ nín lại trước lúc nhạc ập vào. Mắt đã đợi sẵn thì cú rơi trúng nhịp mới sướng.
- **Không chớp hay đổi nền sáng tối quá 3 lần mỗi giây trên mảng lớn**: có người bị co giật vì chớp sáng. Nhạc nhanh hơn thì cho vật động, đổi cỡ, hoặc đổi giữa các màu có độ sáng gần nhau (trừ đỏ rực).

## 5. Dựng theo nhạc: chọn một cách chính
| Cách | Hợp khi | Giữ cho tốt |
|---|---|---|
| **Một cú máy liền** | nhạc chảy, có không khí, một thế giới | đổi góc khi nhạc sang câu, đáp xuống đúng tiếng mạnh; ôm sát chỗ đang vang |
| **Cắt theo nhịp** | nhạc có trống rõ, năng lượng, nhiều hình | xem dưới |
| **Một khuôn đứng yên** | hình tự nó đủ động: sóng, vòng, hoa văn, lưới | mọi biến đổi nằm trong khuôn, đổi khuôn khi sang đoạn |

Trộn được: lời một cú liền, điệp khúc cắt nhanh. Đổi cách ở đúng chỗ nhạc đổi thì chính nó là một điểm nhấn.

**Cắt theo nhịp:**
- Cắt đúng `beatAt(n)` hay đúng tiếng trống, không sớm trễ quá một khung. Khung đầu của cú mới phải **đang động** và đọc được ngay.
- Đừng cắt mọi phách suốt phim, tai quen sau bốn lần. Đoạn êm mỗi 8-16 phách, đoạn mạnh 2-4 phách, ngay trước chỗ nhạc ập vào thì dồn 1 rồi 1/2 phách, rồi một cú giữ lâu. Đếm theo nhịp tai thấy: drill, trap 140 nghe như 70, nên nhân đôi các số này. Lúc dồn nhanh thì các cú có độ sáng gần nhau, đổi hình chứ đừng đổi sáng tối.
- Hai cú liền nhau khác hẳn cỡ, hình hay màu, nhưng chỗ nhìn nằm gần nhau, vì không ai kịp đi tìm.
- Tiếng ngân dài qua nhiều phách thì hình ở lại và tự biến đổi theo từng phách, đừng bỏ đi.
- Các cú có họ với nhau: cùng bộ màu, một hình lặp lại và biến dạng. Không thì thành trình chiếu ảnh.
```js
const CAT=[0,8,16,20,24,26,28,29,30,31,32].map(beatAt);          // giây của từng điểm cắt; CU là mảng hàm vẽ từng cú, giây tính từ lúc cắt vào
film(t=>{const i=Math.max(0,CAT.findLastIndex(x=>t>=x-1e-3));CU[i%CU.length](t-CAT[i],i)});
```

**Máy quay nghe nhạc:** làm mềm đường đi, chặn tốc độ xoay (khoảng 40° mỗi giây khi nhìn phẳng), nhanh hơn thì phải có nhoè. Máy 3D của `g.look` tự đung đưa: thêm `still:1`. Giật khung theo trống thì 1-3% cỡ hình là đủ.

## 6. Đường đi cả phim
- Chỗ nhạc đổi hẳn thì cả phim đổi theo, và thứ mạnh nhất dành cho chỗ đó. Muốn mạnh ở đó thì trước đó phải giữ lại.
- Lặp thì phải lớn lên: điệp khúc lần hai thêm một điều mới so với lần một.
- Kết đáp đúng câu nhạc cuối; hình cuối ở lại, chỉ còn lắng dần theo tiếng ngân tới khi tắt. Cách kết này thay cho bốn nhịp kết ở noi-dung.md.

## 7. Làm và tự xét
Khai những tiếng phim đang bám, viết ngoài `film()`: `follow('trống',hits('bass'));follow('giai điệu',NOI)`.
1. **Thử 8-10 giây chỗ nhạc dày nhất trước**, xem được rồi mới làm cả phim. Cần duyệt sớm thì đưa đoạn này kèm tiếng; ảnh tĩnh không cho biết có ăn nhạc không. Đừng xét nhịp bằng `--draft`, bản đó chỉ 15 khung mỗi giây.
2. **`motion`** in HÌNH ĐÁP LẠI NHẠC cho từng tiếng, từng đoạn. Tiếng nổi nhất nên "rõ". "YẾU" hay "KHÔNG THEO" thì tìm theo thứ tự: vào muộn hoặc vào mềm, nền động quá nhiều, hiệu ứng nhỏ quá, tiếng trước chưa tắt. Sóng lan dần, và hình đổi liên tục theo `scope` hay `spec`, thì con số thấp là thường: tự nhìn `motion <phim> <giây>`. Con số này tìm chỗ đáng nghi, không chấm phim hay dở. Nó cũng bỏ qua những chỗ đổi vọt trùng lúc có tiếng nhạc và in giây ra: xem lại vài chỗ, lỗi thật hay nấp ở đó.
3. Chỉ vào từng thứ đang động và hỏi: nó theo tầng nào của nhạc? Không trả lời được thì bỏ.
4. Sửa hai lần mà vẫn "chưa ăn nhạc" thì đừng vá thêm: quay lại mục 2 xem đã bám đúng tiếng và đủ tiếng chưa.
