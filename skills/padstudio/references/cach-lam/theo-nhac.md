# Hình bám theo nhạc

`new <phim> --music` tạo phim không giọng, 60 khung mỗi giây.

## Lấy bài
1. Người dùng đưa tệp thì chép vào thư mục phim với tên ngắn. Nhờ tìm hộ thì tìm bài CC0 hoặc CC BY do người thật làm (Free Music Archive, incompetech.com, musopen.org, archive.org), đọc giấy phép trên trang của bài, ghi vào `"sources"`; CC BY thì nhắc họ kèm lời ghi công. Nghi bài làm bằng AI thì nói ra.
2. **`song <phim> bai.mp3`** rồi xem `out/nhac.jpg`: nhịp, các đoạn, chỗ ngắt. Nó in sẵn dòng `music(...)` và `lines`. Thêm `--notes` để xem từng nốt.
3. Chọn đoạn trọn câu nhạc, có chỗ nhạc đổi hẳn, `out` 2-3 giây. Ghép hai phần của bài: `--join 50.4` tìm chỗ nhảy nghe như chưa cắt, thêm `--to 105` nếu đã chọn sẵn đoạn sau. Nhờ người dùng nghe chỗ nối.
4. Giữ nguyên độ to nhỏ của bài, không thêm tiếng động trừ khi có lý do.

## Hỏi bài nhạc
Gọi `music(...)` trước, rồi dùng cả trong lẫn ngoài `film()`. `s` là giây của phim, bỏ trống là khung đang vẽ; hỏi `s` sớm hơn để có vệt, sóng lan.

| Hàm | Trả về |
|---|---|
| `beatAt(n)` `beatNow()` `pulse(4,k=9)` | giây của phách thứ n (từ 0) · đang ở phách nào · dâng tới 1 ở đầu mỗi 4 phách rồi tắt. Bốn phách một ô, bốn ô một câu |
| `hits('bass',từ,đến)` `hit('bass',k=9,s)` | tiếng trống thật: danh sách `[giây,mạnh]` · nhấn 1 rồi tắt. `bass` trầm, `snare` vỗ, `hat` lách cách |
| `notes(từ,đến,{low,high,min})` | từng nốt `{t,k,v,d}`: giây, phím (60 là đô giữa), mạnh, ngân. Lần đầu tải 2 MB. Giờ rất đúng, phím đúng khoảng 8 trên 10 với piano, kém hơn khi nhiều nhạc cụ; `min:.05` bỏ nốt quá mờ |
| `level('all',s)` `spec(i,s)` | độ to 0..1, hoặc từng dải `bass mid high` (giọng hát ở `mid`) · dải thứ i, 0 trầm nhất tới 23 |
| `scope(n=256,{dur=.03,s,soft,fit})` | dạng sóng thật, n số -1..1. Sóng thô rất gai: `scope(80,{dur:.01,soft:4,fit:1})` cho đường mềm |
| `sung()` | lời hát kèm giây, sau khi chạy `lyrics` (loi-hat.md) |
| `part(s)` `parts()` | đoạn nhạc `{id,i,u,from,to,power,rise}` |
| `follow('tên',danh sách)` | khai tiếng mà hình bám theo, để `motion` đo |

Máy đếm sai nhịp thì tự khai `music('nhac.mp3',{bpm:120,first:.2})`. `song` báo CHƯA CHẮC phách 1 thì tìm phách mà hợp âm hay đổi. `beatAt` đếm ô bốn phách: nhạc nhịp ba hay co giãn thì lấy nốt trầm làm mốc. Trống đảo phách (drill, trap) thì vật bám `hits`, điểm cắt vẫn theo phách. Tai nghe bass trượt dài mà `hits` không có thì tìm chỗ `level('bass')` còn cao từ .3 giây.

## Ghép tiếng với hình
Hỏi: nghe bài này, tai người ta đi theo cái gì? Tiếng đó lái thứ được nhìn. Nhạc có nhiều tầng, mỗi tầng lái một thứ thì hình dày mà không rối: từng tiếng cho vật, phách cho điểm cắt, câu nhạc cho góc nhìn, đoạn nhạc cho màu và cả thế giới. Giữ cặp tiếng và hình đó tới cuối để người xem học được.

Thứ động mà không theo nhạc sẽ che nhịp: mưa, bụi, hoa văn trôi. Bỏ, hoặc để thật tối, thật chậm.

## Đúng lúc
- **Đổi mạnh nhất ngay khung tiếng vang lên**, chỉ làm mềm lúc ra. Làm mềm cả lúc vào là lỗi hay gặp nhất: chuyển động đẹp mà không dính gì tới nhạc. `hits` trễ hơn tiếng thật .01-.02 giây; cắt gắt thì trừ đi.
- Vật cần đà thì khởi động sớm khoảng .03 giây. Vật lướt qua máy thì mắt thấy cú đập lúc nó ra khỏi mép khung.
- Tiếng to thì hình to, tiếng ngân thì giữ theo `d`. Nốt nhanh thì hiệu ứng tắt trước khi nốt sau vào.
- **Không chớp hay đổi sáng tối quá 3 lần mỗi giây trên mảng lớn**: có người bị co giật vì chớp sáng. Muốn nhanh hơn thì đổi vị trí, cỡ, hình.

**Nhịp mạnh hay nhẹ** là một nút vặn theo ý người dùng. Mạnh lên bằng cách tăng chênh lệch: đổi gần hết ngay khung đầu, tắt trong .1-.2 giây, nhiều thứ cùng đáp một tiếng (vật chính, máy quay, nền), đổi cả dáng hay góc máy thay vì chỉ cỡ. Nhưng dòng chảy của phim (máy đi, vật đi) vẫn chạy bên dưới, tắt nó đi thì phim thành chuỗi hình đứng. Tiếng nào cũng hết cỡ thì lại thành nhẹ: chọn vài cú lớn, các tiếng khác dưới nửa mức đó.
```js
// mỗi tiếng trống một dáng: nhấc lên ngay trước tiếng, đập xuống đúng khung, đi tiếp trong dáng mới
const K=hits('bass').filter(h=>h[1]>.6).map(h=>h[0]-.012);
const the=t=>{const i=K.findLastIndex(x=>t>=x-1e-4);return{i,nhac:cl((t-(K[i+1]??1e9)+.15)/.15)**2,dap:i<0?0:Math.exp(-14*(t-K[i]))}};
```

## Dựng theo nhạc
Một cú máy liền, cắt theo nhịp, hay một khuôn đứng yên với hình biến đổi bên trong đều được, và đổi cách ở đúng chỗ nhạc đổi thì chính nó là điểm nhấn.

Cắt theo nhịp: đúng phách không sớm trễ quá một khung, cú cũ còn đang động khi bị cắt, cú mới động và đọc được ngay từ khung đầu. Cắt mọi phách suốt phim thì tai quen sau bốn lần: đoạn êm 8-16 phách, đoạn mạnh 2-4, dồn nhanh ngay trước chỗ nhạc ập vào rồi giữ một cú lâu.
```js
const CAT=[0,8,16,20,24,26,28,29,30,31,32].map(beatAt);          // giây từng điểm cắt; CU là mảng hàm vẽ từng cú, giây tính từ lúc cắt vào
film(t=>{const i=Math.max(0,CAT.findLastIndex(x=>t>=x-1e-3));CU[i%CU.length](t-CAT[i],i)});
```
Giật khung theo trống 1-3% cỡ hình là đủ. Máy 3D của `g.look` tự đung đưa: thêm `still:1`. Kết đáp đúng câu nhạc cuối, hình cuối ở lại tới khi tiếng tắt.

## Kiểm
Khai `follow('trống',hits('bass'))`, `follow('cắt',CAT)` ngoài `film()` rồi chạy `motion`: nó in HÌNH ĐÁP LẠI NHẠC theo từng tiếng, từng đoạn. YẾU hay KHÔNG THEO thường do vào muộn, vào mềm, nền động nhiều, hiệu ứng nhỏ. Hình đổi liên tục theo `scope`, `spec`, hay sóng lan dần thì con số thấp là thường. Con số tìm chỗ đáng nghi, không chấm phim. Nó bỏ qua chỗ đổi vọt trùng tiếng nhạc và in giây ra: xem lại vài chỗ, lỗi thật hay nấp ở đó.
