# Chữ chuyển động (Kinetic Typography)

Dùng chung khi chữ là một phần của hình chứ không chỉ là chú thích: lời hát, câu nói, khẩu hiệu, trích dẫn, tiêu đề, quảng cáo bằng chữ.

## 1. Chọn cách bày chữ
| Cách | Hợp khi | Coi chừng |
|---|---|---|
| **Từng chữ một**, chữ sau thay chữ trước ở cùng chỗ | nhịp nhanh, rap, khẩu hiệu, giọng dứt khoát | nhanh quá không đọc kịp; chữ nào cũng to như nhau thì thành đều đều |
| **Xếp khối**, chữ vào dần thành một mảng đầy khung | câu có ý, muốn thấy trọn câu | thứ tự đọc phải thấy ngay |
| **Dòng đứng yên, sáng dần** | hát theo, bài chậm, đa ngôn ngữ | dễ thành phụ đề, cần nền hoặc phông có cá tính |
| **Chữ trong cảnh**: viết trên kính, dựng thành nhà, dán lên tường | có một thế giới, muốn nhớ một hình | đẹp mà khó đọc |
| **Chữ thành hình**: chữ biến thành vật, vật ghép thành chữ | có một chữ đáng diễn | chữ nào cũng diễn thì không chữ nào nổi |
| **Chữ làm hoa văn**: lặp, cuộn, xoay, tràn khung | điệp khúc, năng lượng, áp phích | chỉ dùng khi người xem đã biết chữ đó |

Trộn được trong một phim: đổi cách khi đổi đoạn, đổi giọng, đổi ý.

## 2. Đọc được đã
- **Thời gian.** Chữ ngắn đứng một mình cần ít nhất khoảng .15 giây, chữ dài .3. Nhanh hơn thế (rap khoảng 5 chữ mỗi giây) thì gộp hai ba chữ thành một cụm xếp sẵn chỗ quanh một điểm nhìn: từng chữ vẫn hiện đúng lúc của nó, cả cụm ra cùng lúc. Khối chữ thì yên ít nhất .25 giây sau khi chữ cuối vào.
- **Chỗ nhìn.** Từng chữ một thì mọi chữ nằm cùng một điểm nhìn. Nhảy khắp khung thì chữ sau phải nằm trên đường mắt đang đi.
- **Cỡ.** Tính cho vừa khung chứ đừng chọn một cỡ: `Math.min(420,W*86/width(s,100,800,'Anton'))`. Khổ dọc, câu dài thì chia hàng, mỗi hàng tự to cho vừa bề ngang. Một chữ ngắn vẫn thấp ở khổ dọc: dùng phông thật hẹp và cao, tự dựng chữ bằng nét, lặp thành nhiều hàng, hoặc để khoảng trống có chủ ý. Đừng kéo giãn phông, nét sẽ méo.
- **Phông** thử với đúng lời của phim, phóng to từng chữ: thiếu dấu, dấu bị cắt ở mép trên, chữ q trông như s. Phông đậm và hẹp cho chữ to nhanh, phông có nét riêng cho chữ chậm. Hai phông là nhiều nhất.
- Hình trang trí, dây, vệt không đè lên mặt chữ.

## 3. To nhỏ và nhấn
- To nhỏ theo nghĩa và theo giọng. Chữ được nhấn, được ngân thì to; chữ nối (thì, là, of, the) nhỏ lại hoặc đi kèm chữ sau.
- Mỗi câu nhiều nhất một chữ được diễn đúng nghĩa ("rơi" thì rơi). Chỉ chữ đó mang màu nhấn.
- Khoảng cách, bề dày, độ nghiêng, viền hay đặc cũng là cách nhấn, không chỉ có cỡ.

## 4. Vào và ra
- **Bắt đầu hiện đúng lúc được nói hay hát**, đọc được trong khoảng .15 giây. Hiện dần nửa giây thì tai thấy trễ dù giờ đúng. Muốn vào cầu kỳ thì chữ phải đọc được ngay từ đầu cú vào.
- Cách vào nói cùng giọng với chữ: đập xuống, trượt vào, bị viết ra, bật lên. Một phim hai ba cách là đủ, mỗi cách có nghĩa riêng.
- Chữ ngân dài: chữ ở lại và biến đổi theo từng phách (nhân hàng, kéo giãn, bị xé), mạnh hơn là thêm chữ khác.
- Từng chữ một thì chữ cũ mất ngay trong khung chữ mới vào. Khối chữ thì ra gọn cả khối, hoặc bị câu sau đẩy đi.

## 5. Viết trong film.js
```js
// từng chữ một; L lấy từ sung(), hoặc tự ghi [{w,t}] theo mốc câu
const CHU=sung().flatMap(l=>l.words),PH='Anton';
film(t=>{nen(t);const i=CHU.findLastIndex(w=>t>=w.t-1e-3);if(i<0)return;
 const w=CHU[i],n=CHU[i+1];if(t>Math.max(w.e+.35,n&&n.t-w.e<.5?n.t:0))return;       // chỗ nghỉ dài thì để khung trống cho hình
 const z=Math.min(420,W*86/width(w.w,100,800,PH))*(1+.12*kick(w.t,16));
 word(w,()=>txt(w.w,W/2,H/2,z,'#ffffff',{font:PH}))});
```
`word(w,...)` chỉ dùng cho lời hát, để `check` xét từng chữ.

## 6. Tự xét
1. `shots --big` ở .1 và .2 giây sau khi chữ vào: đọc được chưa, có dấu nào mất không?
2. Đọc cả phim một lượt như người chưa biết lời. Vấp ở đâu thì chỗ đó quá nhanh hoặc sai chỗ nhìn.
3. Che chữ đi: còn gì đáng nhìn không? Kiểu chỉ có chữ thì hỏi ngược lại: chính chữ đã đủ đẹp để làm áp phích chưa?
