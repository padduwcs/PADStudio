# Hình, máy quay, chuyển động, dựng

## Bộ luật hình của phim
Phong cách là cách cả phim nhìn thế giới, không phải một lớp màu hay vân phủ lên sau. Chọn nó từ cảm giác phim cần có, rồi ghi vài dòng ở đầu `film.js` để cảnh nào cũng theo:
- mỗi màu làm việc gì, màu nào dành riêng cho thứ phải nhìn;
- nét, tạo hình, phông chữ;
- sáng tối, khoảng trống, chi tiết tới mức nào;
- chuyển động mang chất gì;
- thứ gì không thuộc về phim này, vì phong cách thường mất do lẫn thứ lạ vào.

Tối giản hay dày đặc, phẳng hay sâu, sạch hay thô đều được. Phim trông chỉn chu là nhờ cảnh nào cũng theo cùng bộ luật ấy và được chăm như nhau, từ đầu tới cuối. Các phần của một cảnh làm bằng những cách khác nhau thì càng cần chung một nguồn sáng, một độ kĩ, không thì trông như dán vào.

Dáng hay hoa văn sinh bằng số thì vẽ 25 phương án thành một bảng, chụp một ảnh rồi chọn bằng mắt.

Phông có dấu tiếng Việt: Patrick Hand (viết tay), Charm (cọ), Bangers (truyện tranh), Baloo 2 (tròn), Lora (sách), Anton (áp phích), JetBrains Mono (máy chữ). Phông khác thì lệnh `font` sẽ báo nếu thiếu dấu.

## Một khung hình
Khung nào cũng trôi qua rất nhanh, nên phải dẫn được mắt.
- **Có một chỗ để nhìn trước**, hơn hẳn phần còn lại về cỡ, độ sáng, màu hay chuyển động. Muốn để mắt đi lang thang thì đó phải là chủ ý.
- **Cỡ chênh nhau rõ.** Mọi thứ to ngang nhau thì khung đơ, trừ khi lặp đều chính là hình bạn muốn.
- **Sáng tối đi trước màu.** Chuyển khung sang đen trắng, vật chính vẫn phải tách khỏi nền.
- **Dáng nói trước chi tiết.** Tô đen kín mà vẫn nhận ra vật là được; chưa nhận ra thì sửa dáng.
- **Khoảng trống gom thành mảng**, thường ở phía vật đang hướng tới. Vật nằm trọn trong khung hoặc bị cắt hẳn vào thân; cắt sát mép trông như lỡ tay.

## Cho thấy gì, từ đâu, lúc nào
Một cảnh hay trước hết vì khoảnh khắc nó chọn; bày nhạt thì làm kĩ tới đâu cũng vẫn nhạt. Cảnh có nhân vật thì chọn một việc đang dở: sắp ngã, đang với, vừa nhận ra. Đứng cạnh nhau nhìn ra khung hình chưa phải là việc.

Phim có nhiều cảnh hay máy quay đi thì viết danh sách cảnh trước khi viết mã. Mỗi cảnh một dòng: mấy giây, người xem nhận được gì, cỡ và góc, cái gì chuyển động.
- **Cỡ cảnh:** rộng cho biết đang ở đâu, cho thấy nhỏ bé hay vỡ lẽ; trung cho thấy việc đang làm; cận cho cảm xúc và chi tiết quyết định. Cả phim một cỡ, một góc thì dễ đều đều, trừ khi hình bên trong tự đổi đủ nhiều.
- **Góc máy** là chỗ đứng của người xem: ngang tầm đứa bé, nấp sau bụi cỏ, hay từ rất xa, mỗi chỗ là một cảm giác. Nghiêng thì căng, thẳng băng thì yên, từ dưới lên thì vật to lớn, từ trên xuống thì thấy sự sắp đặt.
- **Máy đi khi có lý do:** tiến vào lúc điều gì đó trở nên quan trọng, lùi ra để lộ bối cảnh, đứng yên khi vật đã động mạnh.
- **Giấu rồi mới lộ:** một phần trước toàn thể, hậu quả trước nguyên nhân, để người xem kịp tự hỏi.
- **Giữ hướng đi và chỗ đứng** qua các cảnh: xe chạy sang phải thì cảnh sau vẫn sang phải, đồ để đâu còn ở đó. Muốn đổi thì cho thấy lúc nó đổi.
- **Dài ngắn theo việc:** hình mới cần khoảng .7 giây để hiểu, chữ cần đủ lâu để đọc hai lần. Sau một chuỗi nhanh thì cho một cảnh dài để thở.

## Chuyển động
- Dùng `io` cho mọi thứ thì cái gì cũng nhẹ như nhau. Chọn chất cho phim: `spring` gọn và nảy, `u=>u*u` nặng và rơi, `glide`, `sway` trôi, `lin` đều như máy, giữ dáng 2-3 khung cho chất thủ công.
- Phần gắn vào vật dừng sau thân .06-.15 giây: gọi `s(-.09)` của cùng một `act`. Nhiều món cùng loại thì lệch nhau .03-.09 giây.
- Thứ mới xuất hiện cũng là một động tác: bay tới, mở ra, tách khỏi vật khác, được vẽ nên, hay bật vào đúng nhịp. Cái gì cũng mờ dần rồi hiện thì phim nhạt.
- Mỗi lúc một chuyển động chính, và sau cú lớn thì lắng lại. Một việc thì đi đủ bước: với tới, nắm, nhấc, rồi mới dời; không đủ giây thì bỏ hẳn việc ấy.

## Từ cảnh này sang cảnh kia
Nghĩ chỗ nối cùng lúc với cảnh, vì vẽ xong mới nghĩ thì chẳng còn mấy cách để chọn. Hỏi vì sao người xem muốn sang cảnh kế, rồi chọn cách nối hợp nhịp phim. Cắt thẳng giữa một động tác hay đúng tiếng nhạc thì nhanh, gọn. Máy đi liền trong một thế giới thì chậm, có không khí. Hai cảnh khớp nhau ở dáng và chỗ của một vật, hình tự biến thành hình kế, máy lia, hay một vật quét ngang che khung thì rõ là có sắp đặt. Dùng mãi một kiểu thì người xem đoán trước được.

Phim bị khựng thường vì:
1. **Dừng rồi mới cắt.** Chuyển động phải còn chạy ở cả hai bên điểm cắt. Máy quay và vật chính đừng dùng `io`, `out` trọn cảnh; dùng `.6*u+.4*smooth(u)` hoặc `glide`.
2. **Cắt giữa hai góc gần giống nhau.** Đổi hẳn cỡ và góc, hoặc cho máy đi liền.
3. **Hoà hai bức tranh của cùng một nơi.** Vật bị nhân đôi. Vẽ một thế giới rồi cho máy đi trong đó.
4. **Nền đổi phụt** dù vật chính khớp. Cho cảnh mới lan ra từ vật chính trong .4-.5 giây.
5. **Mắt phải đi tìm.** Chỗ nhìn lúc cảnh mới hiện nằm gần chỗ mắt đang ở.

## Viết trong film.js
**Nhiều cảnh:** mỗi cảnh một hàm, một chỗ duy nhất chọn cảnh.
```js
const CU={ dong(t,u){...}, chay(t,u){...} };       // u: 0..1 trong cảnh này
const TEN=Object.keys(CU);
film(t=>{let i=0;while(i<TEN.length-1&&t>=at(TEN[i+1]))i++;CU[TEN[i]](t,seg(TEN[i],TEN[i]+'$',lin))});
```
Lúc cảnh này lan vào cảnh kia thì vẽ cả hai, mỗi cảnh trong một `c.clip()`, nên mỗi cảnh phải vẽ được cả trước và sau thời gian của nó một chút.

**Một cú máy:** mọi thứ có chỗ cố định trong một thế giới, chỉ máy và vài thông số đổi.
```js
const MAY=[[0,0,-150,Math.log(.27)],['cau+1.9',935,560,0],['end',800,-45,Math.log(.3)]];   // phóng theo ln thì tiến đều mắt
film(t=>{const[x,y,l]=glide(MAY),z=Math.exp(l);c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-x,-y);theGioi(t);c.restore()});
```

**Hay hỏng:**
- Hai công thức riêng cho hai đoạn thì giật ở chỗ nối: gom vào một `act` hoặc `glide`.
- Nhân `t` với một tốc độ đang đổi thì vật giật lùi, vọt tới. Cộng dồn sẵn ở ngoài `film()`:
```js
const DI=[0];for(let i=1;i<=D*60+60;i++)DI[i]=DI[i-1]+tocDo(i/60)/60;      // tocDo nhận giây, trả tốc độ lúc đó
const di=s=>{const x=Math.max(0,s*60),i=Math.floor(x);return lp(DI[i],DI[i+1]??DI[i],x-i)};
```
- Mô phỏng nhớ khung trước thì nhấp nháy, vì khung không được vẽ theo thứ tự. Viết thành công thức theo `t`, ví dụ tổng các cú đẩy đã qua.
- Phóng to mà số nét của vật thay đổi thì lấp loé: giữ số nét, chỉ đổi bề dày.
- Phim lặp vô hạn: mọi thứ về đúng chỗ ở giây `D`, dùng `Math.sin(2*Math.PI*n*t/D)` với `n` nguyên; `lead`, `tail` bằng 0.
