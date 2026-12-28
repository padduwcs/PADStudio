# Hình

Đọc trước khi vẽ, cho cả 2D và 3D. Đây là cách nghĩ để hình có gu, không phải khuôn. Người dùng tả phong cách khác hay đưa ảnh mẫu thì theo họ, kể cả khi trái với những điều dưới đây.

## 1. Phong cách là một bộ luật, không phải lớp sơn
Đổi màu hay phủ vân giấy lên cùng một cảnh **không** thành phong cách mới. Trước khi viết mã, chốt bảy luật, mỗi luật một dòng ghi ở đầu `film.js`, rồi mọi cảnh phải theo:

| Luật | Tối giản | Truyện tranh | Thuỷ mặc | 3D điện ảnh |
|---|---|---|---|---|
| Màu | 6 màu phẳng, đỏ chỉ dành cho một vật | đen, giấy, đỏ, vàng; màu nền đổi theo từng cảnh | một màu mực, một màu trăng, một dấu son | cam của đèn đối xanh lạnh, còn lại đen |
| Nét | không có viền | mực dày, phình giữa nhọn đầu | cọ khô, xơ ở cuối nét | không |
| Tạo hình | tròn, vuông, nửa vòng tròn | bóng đen khối lớn, góc nhọn | vài nét gợi, bỏ hết chi tiết | đồ chụp từ vật thật |
| Sáng tối | không bóng | chấm in to dần thay cho bóng | loãng dần vào sương | một ngọn đèn nhìn thấy được trong cảnh |
| Khoảng trống | nhiều, là màu phẳng | gần như không | hơn nửa khung | là bóng tối |
| Chuyển động | trơn, chính xác | nhanh, giật có chủ ý | chậm, trôi | máy quay lướt rất chậm |
| Cấm | vân, bóng đổ, chi tiết thừa | màu chuyển mềm, xám | viền kín, màu rực, vật ở chính giữa mãi | sáng đều cả cảnh |

Bốn cột này chỉ là ví dụ cách điền, phong cách nào cũng điền được: pixel, đất nặn, bản vẽ kĩ thuật, neon, trừu tượng, sơn mài. Dòng **Cấm** quan trọng nhất: phong cách mất vì thêm thứ không thuộc về nó. Loại phim, 2D hay 3D, và phong cách là ba lựa chọn tách rời. Hai phim liền nhau không nên cùng một bộ luật.

Có ảnh mẫu thì nhìn ảnh rồi điền đúng bảng này. Phông chữ cũng theo luật: viết tay Patrick Hand, cọ Charm, truyện tranh Bangers, tròn vui Baloo 2, sách Lora, áp phích Anton, máy chữ JetBrains Mono, đều có dấu tiếng Việt (tải: engine.md mục 9).

## 2. Màu
- 3 tới 6 màu cho cả phim, khai một chỗ. Mỗi màu có việc: nền, khối, tối nhất, sáng nhất, **một màu nhấn**.
- Màu nhấn chỉ đặt lên thứ người xem phải nhìn. Dùng ở chỗ khác là mất tác dụng.
- Sáng tối quyết định trước, sắc màu sau: vật chính phải tách khỏi nền ngay cả khi ảnh chuyển sang đen trắng. Mặt sáng đặt trên nền tối hoặc màu đậm, bóng đen đặt trên nền sáng; không được thì thêm viền.
- Muốn đổi tâm trạng thì đổi cả bảng màu của cảnh, đừng phủ một lớp màu lên trên.

## 3. Bố cục
- Mỗi khung có **một** chỗ để nhìn, và nó hơn hẳn phần còn lại về cỡ, độ tương phản hoặc màu.
- Ba cỡ rõ rệt: một thứ to, một thứ vừa, vài thứ nhỏ. Mọi vật cỡ ngang nhau là khung chết.
- Khoảng trống phải ở phía vật đang nhìn hoặc đang đi tới. Trống có chủ ý thì gom thành một mảng lớn, đừng rải đều.
- Vật chính nằm trọn trong khung, hoặc bị cắt hẳn vào thân; cắt sát đầu, sát mép trông như lỡ tay.
- Trong phim có cảnh, vật phải có chỗ đứng: chân chạm đất, bóng tiếp đất, dây treo.

- **Phim đồ hoạ, trừu tượng** không có mặt đất hay đường chân trời: khung là một mặt phẳng thiết kế. Cái đẹp đến từ lưới, lặp lại rồi phá, đối xứng rồi lệch, chênh nhau thật xa về cỡ, và cắt hình táo bạo ở mép.

## 4. Tạo hình
- Nhân vật và đồ vật phải nhận ra được khi tô đen kín. Chưa nhận ra thì sửa dáng, đừng thêm chi tiết.
- Phóng đại một đặc điểm (nón thật rộng, khăn thật dài), bỏ bớt những thứ còn lại.
- **Hình sinh bằng số thì chọn bằng mắt.** Dáng trừu tượng, hoa văn, bố cục ngẫu nhiên: vẽ 25 phương án theo 25 hạt giống `rnd` thành một bảng ô, đánh số, chụp một ảnh rồi chọn những cái đẹp. Lấy bừa hạt giống đầu tiên là bỏ phí.
- Cả phim dùng chung một ngôn ngữ hình: đã tròn thì tròn hết, đã góc cạnh thì góc cạnh hết.

## 5. Tranh có không khí
Dành cho phong cách vẽ có chiều sâu. Tối giản và truyện tranh thì **bỏ qua mục này**, thêm vào là hỏng.
1. **Một nguồn sáng, mọi vật tuân theo.** Cạnh hướng về nguồn có viền sáng, phía kia chìm. Nguồn đổi thì cả cảnh đổi: tính một biến `L` (0..1) rồi trộn màu mọi vật bằng `mix(tối,sáng,L)`.
2. **Ba lớp sâu.** Hậu cảnh nhạt và mờ, tiền cảnh đậm, trôi khác tốc độ: `dx*.3`, `dx*.6`, `dx`.
3. **Bề mặt có vân.** Trời, đất, vật lớn vẽ sẵn bằng `sheet` với `fbm`; phủ `grain(.1)` cuối khung.
4. **Mọi thứ đều sống.** Cỏ, tóc, khăn theo `sway(x,y)`, lệch nhịp nhau theo vị trí.
5. **Có ai đó trong cảnh**, dù chỉ là một bóng nhỏ, để thấy kích thước và cảm xúc.

## 6. Đồ nghề (thêm vào engine.md)
| Hàm | Việc |
|---|---|
| `noise(x,y,k)` `fbm(x,y,k,n=5)` | nhiễu mềm 0..1; `k` là số hạt giống |
| `sheet(w,h,(u,v,i,j)=>[r,g,b,a])` | tranh vẽ từng điểm ảnh, gọi ngoài `film()`, rồi `c.drawImage(tranh,x,y,rộng,cao)` |
| `sway(x,y,nhanh=1)` | gió, khoảng -1..1 |
| `grain(a=.12,cỡ=2)` | hạt giấy, vẽ gần cuối |

```js
// trời loang như màu nước, tính một lần ở cỡ nhỏ rồi phóng lên cho mềm
const M=['#070b22','#1f3a6c','#5b87a0'].map(q=>[1,3,5].map(i=>parseInt(q.slice(i,i+2),16)));
const troi=sheet(270,480,(u,v)=>{const q=cl(v*1.1+(fbm(u*4,v*8,2)-.5)*.5)*1.999,i=q|0,g=.98+.04*fbm(u*26,v*46,9,3);return M[i].map((m,k)=>lp(m,M[i+1][k],q-i)*g)});
// chấm in: to dần từ trên xuống, thay cho màu chuyển
const cham=(mau,b=28)=>{c.fillStyle=mau;c.beginPath();for(let j=0;j*b<H+b;j++)for(let i=0;i*b<W+b;i++){const x=i*b+(j%2)*b/2,y=j*b,r=b*.7*y/H;c.moveTo(x+r,y);c.arc(x,y,r,0,7)}c.fill()};
// nét cọ nhọn hai đầu, phình giữa: p là dãy điểm dày (lấy từ `bez`, ít điểm sẽ ra góc gãy), w là bề dày nhất
const co=(p,w,mau)=>{const n=p.length-1,A=[],B=[];p.forEach((q,i)=>{const e=p[Math.max(0,i-1)],f=p[Math.min(n,i+1)],d=Math.hypot(f[0]-e[0],f[1]-e[1])||1,k=w/2*Math.max(.1,Math.sin(Math.PI*i/n));A.push([q[0]-(f[1]-e[1])/d*k,q[1]+(f[0]-e[0])/d*k]);B.unshift([q[0]+(f[1]-e[1])/d*k,q[1]-(f[0]-e[0])/d*k])});c.fillStyle=mau;c.beginPath();[...A,...B].forEach(q=>c.lineTo(...q));c.fill()};
// mảng mực loang: chồng 6 lớp thật mỏng, mỗi lớp méo mép một chút; mép tự nhiên đậm nhạt
```

## 7. Tự xét hình
1. Thu ảnh ghép còn bằng ngón tay: vẫn nhận ra vật chính của từng khung?
2. Che hết chữ: cảnh còn đáng nhìn không?
3. Đặt một khung bất kỳ cạnh bảng luật: có gì phạm dòng Cấm?
4. Xem **từng khung lớn** của cảnh có mặt người và cảnh cuối (`shots` với một mốc). Ảnh ghép giấu lỗi: mặt lẫn vào nền, vật lơ lửng, đầu bị cắt, thiếu miệng.
