# Nhạc và tiếng động

Bạn không nghe được, nên chọn theo mô tả dưới đây và tin vào lệnh `audio`. Người dùng muốn tự chọn thì chạy `sounds --demo` rồi đưa họ trang nghe thử. Họ bảo không nhạc, hay chỉ muốn nhạc của họ, thì làm đúng vậy.

Mọi thứ ở đây dùng thương mại được: nhạc do skill tự soạn, nhạc cụ thật của VSCO 2 CE (CC0), tiếng thật của rubberduck trên OpenGameArt (CC0). Mỗi nhạc cụ, mỗi gói tiếng tự tải một lần khi dùng tới.

## Nhạc nền: `music(tên,{from:0,to:'end',g:1,seed:1,bpm,key,lead:true,env})`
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

- Nhạc tự nhỏ lại khi có lời, giai điệu chỉ hát ở chỗ không ai nói, và kết trọn câu đúng lúc phim hết. `seed` khác cho bài khác cùng không khí. `lead:false` bỏ giai điệu.
- Đổi không khí giữa phim: `music('bi-an',{to:'lo'});music('vui',{from:'lo'})`. Muốn lặng để nhấn: `env:[['x-1',1],['x',.2],['x$',1]]`.
- Nhạc của người dùng: `music('nhac.mp3')`, tệp để trong thư mục phim, tự lặp cho đủ dài.

## Nhạc cụ khớp hình: `play(nhạc cụ,nốt,mốc,{gap:.14,d:1.2,g:1,pan})`
`piano harp marimba glock violins cellos pizz bass flute horn`. Nốt `C4 F#5 Bb3`, `-` là nghỉ, `C4+E4+G4` là cùng lúc. Đi lên khi có thứ sáng ra, lớn lên; đi xuống khi mất đi. Cho hợp nhạc nền, dùng nốt trong giọng của bài: em Fa trưởng (F G A Bb C D E), vui Sol trưởng (G A B C D E F#), to-mo (D E F# G# A B C#), mo-mang Rê trưởng (D E F# G A B C#), bi-an (A B C D E F# G), hung Rê thứ (D E F G A Bb C), buon Đô thứ (C D Eb F G Ab Bb), tap-trung (E F# G A B C# D).

## Tiếng thật: `snd('nhóm/tên',mốc,{g:1,pan,rate})`
Lệnh `sounds <từ>` in danh sách kèm độ dài. Nhóm: `vat/` cửa, thủy tinh, kim loại, gỗ, giấy, lò xo, công tắc · `nuoc/` bọt, nước bắn, chất nhầy, mưa · `nen/` âm kéo dài: máy, nước chảy, nước sôi, mưa · `do/` sách, xích, đồng xu, đá, ổ khoá, lửa · `go/` chuông gió, chũm choẹ, cồng, tam giác.
- Tiếng kéo dài thêm `to`: `snd('nuoc/loop_rain',0,{to:'end',in:1,out:2,g:.8})`, tự lặp.
- `rate` .7 nghe trầm và nặng hơn, 1.4 nhẹ và nhỏ hơn.

## Phối cho dễ nghe
- Ít mà đúng: 1-2 tiếng cho mỗi câu, ở đúng lúc vật chạm, mở, vỡ, sáng lên. Hình không động thì đừng có tiếng.
- `pan` theo chỗ của vật: -.6 bên trái, .6 bên phải.
- Chỉ đổi nhạc, tiếng động hay âm lượng: `render <phim> --sound` thay tiếng trong vài giây, không dựng lại hình. Đổi lời làm phim dài ngắn khác đi thì phải `render` lại.
- Âm lượng riêng cho cả phim: `"mix": {"voice":1,"music":.7,"sfx":1}` trong film.json.

## `audio <phim>` báo gì
`NHẠC LẤN GIỌNG`, `TIẾNG BỊ VỠ`, `GIỌNG QUÁ NHỎ`, `GIỌNG BỊ VỠ`, `ĐỌC NHANH`, `IM LẶNG`. Thêm `--listen` để máy chép lại từng câu: chỉ `NGHE KHÁC` mới đáng xem, vì máy hay nhầm chữ gần âm. Câu đó thì tăng `take`, đổi cách nói, hoặc viết `say`.
