# Gu hình 2D

Đọc trước khi vẽ phim 2D. Đây là cách làm cho hình có hồn, không phải khuôn. Người dùng tả phong cách khác, đưa ảnh mẫu, hay xin tối giản thì theo họ, kể cả khi trái với những điều dưới đây.

## Chọn một thế giới cho phim
Quyết trong một câu trước khi viết mã: *ở đâu, lúc nào, nguồn sáng là gì, chất liệu gì*. Ví dụ "đồi đêm, trăng là nguồn sáng duy nhất, như tranh truyện màu nước", "bàn vẽ kỹ thuật, nét phấn xanh", "giấy cắt nhiều lớp, đèn hắt từ trái". Hai phim liền nhau không nên cùng một thế giới.

- **Có ảnh mẫu:** nhìn ảnh, ghi ra 5-6 màu chính, độ dày nét, có viền hay không, sáng tối mềm hay gắt, bề mặt nhẵn hay có vân, rồi bám theo.
- **Chữ cũng là hình.** Phông phải thuộc về thế giới đó. Có dấu tiếng Việt: viết tay Patrick Hand, chữ thảo Dancing Script, tròn vui Baloo 2, báo và sách Lora, áp phích Anton, máy chữ JetBrains Mono. Cách tải: engine.md mục 9.
- **Tối giản:** ít vật, nhiều khoảng trống, một màu nhấn. Khi đó chuyển động phải thật chuẩn vì không còn gì che.

## Sáu điều làm hình bớt sơ sài
1. **Một nguồn sáng, mọi vật tuân theo.** Cạnh hướng về nguồn có viền sáng, phía kia chìm. Nguồn đổi thì cả cảnh đổi: tính một biến `L` (0..1) rồi trộn màu mọi vật bằng `mix(tối,sáng,L)`.
2. **Ba lớp sâu.** Hậu cảnh nhạt và mờ, trung cảnh, tiền cảnh đậm. Trôi khác tốc độ: `dx*.3`, `dx*.6`, `dx`.
3. **Bề mặt có vân.** Trời, đất, vật lớn không tô một màu: vẽ sẵn bằng `sheet` với `fbm`. Phủ `grain(.1)` cuối khung.
4. **Mọi thứ đều sống.** Cỏ, lá, tóc, khăn theo `sway(x,y)`, lệch nhịp nhau theo vị trí. Thở, chớp mắt, đom đóm, mây.
5. **Có ai đó trong cảnh.** Một nhân vật nhỏ hay con vật cho thấy kích thước và cảm xúc. Quay lưng hoặc bóng dáng là đủ, không cần mặt.
6. **Chuyển động có đà.** Vào nhanh rồi chậm lại (`out`), nảy nhẹ (`back`, `pop`), vật nặng chậm hơn vật nhẹ. Tránh `lin` trừ khi là dòng chảy đều.

## Đồ nghề (thêm vào engine.md)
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
// cỏ: mảng tĩnh ngoài film(), ngọn cong theo gió trong film()
const co=[...Array(500).keys()].map(i=>({x:rnd(i)*W,h:20+50*rnd(i+700)**2,k:rnd(i+99)}));
```

Kiểm nhanh: thu ảnh ghép lại còn bằng ngón tay, vẫn phải nhận ra vật chính. Che hết chữ, cảnh vẫn phải đáng nhìn.
