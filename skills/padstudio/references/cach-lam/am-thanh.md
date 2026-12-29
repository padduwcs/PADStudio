# Nhạc và tiếng động

Bạn không nghe trực tiếp được, nên chọn theo mô tả dưới đây rồi kiểm bằng lệnh `audio`: máy đo, vẽ thành ảnh và nghe hộ bạn. Người dùng muốn tự chọn thì chạy `sounds --demo` rồi đưa họ trang nghe thử. Họ bảo không nhạc, hay chỉ muốn nhạc của họ, thì làm đúng vậy.

Mọi thứ ở đây dùng thương mại được: nhạc do skill tự soạn, nhạc cụ thật của VSCO 2 CE (CC0), tiếng thật từ OpenGameArt và Freesound (CC0). Mỗi nhạc cụ, mỗi gói tiếng tự tải một lần khi dùng tới.

## Nhạc nền: `music(tên,{from:0,to:'end',g:1,seed:1,bpm,key,lead:true,ring,env})`
| Tên | Hợp với |
|---|---|
| `em` | êm, ấm: gia đình, sức khoẻ, đời sống |
| `vui` | nhanh, tinh nghịch: trẻ em, mẹo vặt, đồ ăn |
| `to-mo` | khám phá: "vì sao", khoa học thường thức |
| `mo-mang` | bay bổng: bầu trời, thiên nhiên, giấc mơ |
| `bi-an` | đêm, vũ trụ, điều chưa ai biết |
| `hung` | lịch sử, công trình, cao trào |
| `buon` | lắng, mất mát |
| `tap-trung` | đều, gọn: thuật toán, công nghệ, kinh tế |

- Nhạc tự nhỏ lại khi có lời, giai điệu chỉ hát ở chỗ không ai nói, và kết trọn câu khi phim hết: nhịp cuối rơi trước đó tới 3 giây rồi ngân nhỏ dần. Phim còn diễn tới giây cuối thì `ring:1` để nhạc theo tới gần hết. `seed` khác cho bài khác cùng không khí. `lead:false` bỏ giai điệu.
- Đổi không khí giữa phim: `music('bi-an',{to:'lo'});music('vui',{from:'lo'})`. Muốn lặng để nhấn: `env:[['x-1',1],['x',.2],['x$',1]]`.
- Nhạc của người dùng: `music('nhac.mp3')`, tệp để trong thư mục phim, tự lặp cho đủ dài. Chạy `song <phim> nhac.mp3` để máy nghe hộ rồi xem `out/nhac.jpg`: đoạn nào êm, đoạn nào mạnh, chỗ nào ngắt trước khi nhạc vào lại. Phim không lời thì giữ nguyên độ mạnh nhẹ của bài. Không tự tải nhạc có bản quyền: xin người dùng đưa tệp, hoặc dùng bài CC0, CC BY.

## Nhạc cụ khớp hình: `play(nhạc cụ,nốt,mốc,{gap:.14,d:1.2,g:1,pan})`
`piano harp marimba glock violins cellos pizz bass flute horn`. Nốt `C4 F#5 Bb3`, `-` là nghỉ, `C4+E4+G4` là cùng lúc. Đi lên khi có thứ sáng ra, lớn lên; đi xuống khi mất đi. Cho hợp nhạc nền, dùng nốt trong giọng của bài: em Fa trưởng (F G A Bb C D E), vui Sol trưởng (G A B C D E F#), to-mo (D E F# G# A B C#), mo-mang Rê trưởng (D E F# G A B C#), bi-an (A B C D E F# G), hung Rê thứ (D E F G A Bb C), buon Đô thứ (C D Eb F G Ab Bb), tap-trung (E F# G A B C# D).

## Tiếng thật: `snd('nhóm/tên',mốc,{g:1,pan,rate})`
Lệnh `sounds <từ>` in danh sách kèm độ dài. Nhóm: `vat/` cửa, thủy tinh, kim loại, gỗ, giấy, lò xo, công tắc · `nuoc/` bọt, nước bắn, chất nhầy, mưa · `nen/` âm kéo dài: máy, nước chảy, nước sôi, mưa · `do/` sách, xích, đồng xu, đá, ổ khoá, lửa · `go/` chuông gió, chũm choẹ, cồng, tam giác, trống lớn (trống trường), trống con · `thu/` có sẵn không cần tải: chó sủa, rên, gầm, mèo kêu (`meo-con`, thêm `rate` .8 cho mèo lớn; `meo_..` dễ nghe nhầm thành chó), mèo gừ gừ, chim hót, quạ, cừu; bước chân trên gỗ, đá, đất, lá, bùn; người ngáy; nền của một nơi, dài gần một phút, để khẽ (`g` .4-.6): `chim-san` vườn chim buổi sáng, `san-truong` trẻ con chơi ở sân trường, `de-dem` côn trùng đêm.
- Tiếng kéo dài thêm `to`: `snd('nuoc/loop_rain',0,{to:'end',in:1,out:2,g:.8})`, tự lặp.
- Con vật: `rate` 1.15-1.25 thành con non, .8 thành con lớn. `thu/cho-ren` là buồn, xin; `thu/cho-sua` ngắn, gọi hai ba tiếng liền nhau cách .3 giây mới giống sủa.
- **Bước chân** đặt đúng lúc chân chạm đất, tính từ quãng đường vật đi, đổi các tiếng `thu/buoc-...` cùng chất nền xen kẽ, `g` .2-.3, `rate` và khoảng cách lệch nhau một chút.
- **Đừng để im hẳn** giữa các câu (phim theo một bài nhạc thì bỏ qua, chỉ có bài nhạc): luôn có một lớp nền rất khẽ (mưa, gió, đồng hồ) suốt phim, kể cả lúc tắt nhạc để nhấn.
- `rate` .7 nghe trầm và nặng hơn, 1.4 nhẹ và nhỏ hơn.

## Phối cho dễ nghe
- Ít mà đúng: 1-2 tiếng cho mỗi câu, ở đúng lúc vật chạm, mở, vỡ, sáng lên. Hình không động thì đừng có tiếng.
- `pan` theo chỗ của vật: -.6 bên trái, .6 bên phải.
- Chỉ đổi nhạc, tiếng động hay âm lượng: `render <phim> --sound` thay tiếng trong vài giây, không dựng lại hình. Đổi lời làm phim dài ngắn khác đi thì phải `render` lại.
- Âm lượng riêng cho cả phim: `"mix": {"voice":1,"music":.7,"sfx":1}` trong film.json.

## Nghe bằng `audio <phim>`
**Lỗi đo được.** Lỗi nào cố ý thì bỏ qua.
| Báo | Nghĩa là | Sửa |
|---|---|---|
| `NHẠC LẤN GIỌNG` | giọng không đủ to hơn nền | giảm `g` của nhạc, hoặc `mix.music` |
| `TIẾNG CHÌM` | đã tự nâng mà vẫn không nghe ra | dời sang chỗ không có lời, đổi tiếng, hoặc bỏ |
| `TIẾNG BỊ VỠ` `IM LẶNG` | quá to; không có tiếng gì từ 2,5 giây | giảm `g`; thêm tiếng nền |
| `LẶP LỘ` | đoạn thu ngắn có tiếng lẻ (chim, tiếng gõ) phát lại nhiều lần | bản dài hơn, hoặc nền đều rất khẽ rồi rải tiếng lẻ không đều |
| `ĐỌC HỤT` `ĐỌC DƯ` | câu ngắn hay dài hẳn so với câu cùng giọng: bỏ chữ, lặp chữ | tăng `take` để đọc lại |
| `NGẮT LẠ` `LẠC GIỌNG` | im lâu giữa câu; cao độ khác hẳn | tăng `take`, sửa dấu câu |
| `GIỌNG QUÁ NHỎ` `GIỌNG BỊ VỠ` `ĐỌC NHANH` | bản đọc hỏng; nhanh quá | thu hoặc đọc lại; giảm `speed` |

**Ảnh `out/nghe.jpg`.** Một tiếng lẻ trong chuỗi bị chìm thì chỉ tô đỏ ở đây chứ lệnh không báo lỗi. Giọng xanh dương, nhạc vàng, tiếng động xanh lá, cao là to. Nhìn xem: giọng có nổi hẳn trên nhạc không, tiếng động có rơi đúng lúc hình cần không, chỗ cao trào có to hơn chỗ kể thường không, đoạn kết nhạc có tắt dần không. Soi kỹ một đoạn: `audio <phim> --from nong --to 'nong$'`.

**`--listen`** cho máy nghe bản đã trộn, chép lại lời rồi so (phim 2 phút mất khoảng 1 phút; cài một lần: `doctor --listen`, khoảng 2 GB).
- `NHẠC CHE LỜI`: bản đọc rõ nhưng trộn xong thì không nghe ra. Giảm nhạc hoặc tiếng động ở câu đó.
- `ĐỌC THIẾU HOẶC THỪA`: chính giọng đọc bỏ hoặc lặp chữ. Tăng `take`, đổi cách nói, hoặc viết `say`.
- "Máy nghe hơi khác": thường do giọng vùng miền hoặc đọc nối, không cần sửa.
