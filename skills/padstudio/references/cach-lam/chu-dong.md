# Chữ là một phần của hình

Chữ hiện ra, đứng và biến mất thế nào thì đi theo điều nó nói và giọng nói nó. Đổi đoạn, đổi giọng thì cách bày chữ cũng nên đổi.

## Đọc kịp
- Chữ ngắn đứng một mình cần khoảng .15 giây, chữ dài .3. Nhanh hơn thế thì gộp hai ba chữ thành một cụm xếp sẵn chỗ. Khối chữ yên ít nhất .25 giây sau khi chữ cuối vào.
- Chữ bắt đầu hiện đúng lúc được nói hay hát, và đọc được ngay từ đầu cú vào. Hiện dần nửa giây thì tai nghe thành trễ.
- Từng chữ một thì mọi chữ nằm cùng một điểm nhìn, và chữ cũ mất ngay trong khung chữ mới vào.

## To, rõ, có nhấn
- Tính cỡ cho vừa khung chứ đừng chọn một cỡ: `Math.min(420,W*86/width(s,100,800,'Anton'))`. Khổ dọc thì chia hàng, mỗi hàng tự to cho vừa bề ngang. Đừng kéo giãn phông.
- Thử phông với đúng lời của phim và phóng to xem: thiếu dấu, dấu bị cắt ở mép trên, chữ q trông như s.
- To nhỏ theo nghĩa và giọng. Diễn đúng nghĩa của một chữ (chữ "rơi" rơi xuống) thì để dành cho vài chữ đáng, vì chữ nào cũng diễn thì không chữ nào nổi.
- Hình trang trí không đè lên mặt chữ.

```js
// từng chữ một; CHU là [{w,t,e}], lấy từ sung() hoặc tự ghi theo mốc câu
film(t=>{nen(t);const i=CHU.findLastIndex(w=>t>=w.t-1e-3);if(i<0)return;const w=CHU[i];
 txt(w.w,W/2,H/2,Math.min(420,W*86/width(w.w,100,800,'Anton'))*(1+.12*kick(w.t,16)),'#ffffff',{font:'Anton'})});
```
Xem `shots --big` ở .1 và .2 giây sau khi chữ vào, và đọc cả phim một lượt như người chưa biết lời.
