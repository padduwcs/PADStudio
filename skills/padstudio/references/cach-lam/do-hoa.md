# Hình khối, đường, sóng, hạt, chất lỏng

Vẽ bằng `c`, các hàm nét trong engine.md, hoặc `shader` ở dưới. Hình trừu tượng không có mặt đất hay chân trời: khung là một mặt phẳng thiết kế, và cái đẹp thường đến từ một luật rõ ràng rồi phá nó đúng chỗ: đang lặp thì lệch, đang nhỏ thì thật lớn. Thứ gì lái hình cũng được: thời gian, dữ liệu, hay tiếng nhạc (theo-nhac.md).

- **Hình biến thành hình.** Tả mỗi dáng bằng cùng một bộ số (cỡ, góc, số cạnh, bán kính từng điểm) rồi cho `act` đi từ bộ này sang bộ kia. Hai đường viền thì lấy cùng số điểm, cùng điểm xuất phát, rồi nội suy từng điểm.
- **Đường cong khép kín:** tổng vài sóng sin quanh vòng tròn, đổi cỡ và pha là ra dáng khác. Nhiều sợi song song, sợi sau trễ hơn vài phần trăm giây thì thành dải lụa.
- **Sóng:** ép hai đầu về 0 bằng `Math.sin(Math.PI*u)` để đường không đứt cụt. Đẩy một đường cong theo sóng thì đo dọc theo độ dài thật của đường và giảm ở chỗ ngoặt gấp, không thì sóng dồn cục.
- **Hạt:** vị trí tính từ `t` và `rnd(k)`. Tiếng hay cú đẩy lan từ tâm thì vật xa nhận trễ hơn:
```js
const DAY=[1,2.5,4];                                              // giây của từng cú đẩy; theo nhạc thì hits('bass').map(h=>h[0])
const day=(s,tre=0)=>{let v=0;for(const x of DAY){const u=s-x-tre;if(u>0&&u<2)v+=Math.exp(-4*u)*Math.cos(9*u)}return v};
// hạt cách tâm d: bán kính d+90*day(t,d/1400)
```

## `shader(mã,{w=W,h=H})`: vẽ bằng card đồ hoạ
Cho thứ phải tính từng điểm ảnh ở mỗi khung: chất lỏng, khói, biến dạng. Gọi ngoài `film()`, trả về một hàm; trong `film()` thì `c.drawImage(ve({...}),0,0,W,H)`.
- Mã là GLSL ES 3, viết `uniform` và hàm `vec4 draw(vec2 p)`: `p` là toạ độ của phim (y đi xuống), trả màu và độ đục. Có sẵn `hash noise fbm smin`.
- Truyền giá trị theo tên: số, mảng 2-4 số, mảng của các mảng cho `vec3 a[12]` (thiếu thì là 0), màu `'#rrggbb'` cho `vec3`, ảnh hay canvas cho `sampler2D`. Mảng phải khai đủ dài, số vòng lặp cố định.
- Đưa chữ vào: vẽ chữ lên một canvas rồi truyền làm `sampler2D`.
- Nặng thì `shader(mã,{w:W/2,h:H/2})` rồi phóng lên khi vẽ, lúc đó `p` chạy tới `W/2`.

Chất lỏng là một trường khoảng cách: `smin` làm các giọt hút dính nhau, độ dốc của trường cho ra ánh bóng.
```js
const long=shader(`uniform vec3 giot[12];uniform vec3 mau;
float f(vec2 p){float d=1e4;for(int k=0;k<12;k++)if(giot[k].z>0.)d=smin(d,length(p-giot[k].xy)-giot[k].z,70.);return d;}
vec4 draw(vec2 p){float d=f(p);vec2 g=vec2(f(p+vec2(2,0))-d,f(p+vec2(0,2))-d)/2.;float day=clamp(-d/60.,0.,1.);
 vec3 n=normalize(vec3(g*(1.-day),.35+day));float bong=pow(max(dot(n,normalize(vec3(-.4,-.7,.6))),0.),24.);
 return vec4(mau+bong*.9,smoothstep(1.,-1.,d));}`);
// trong film(): c.drawImage(long({mau:'#0b0d14',giot:GIOT(t)}),0,0,W,H);   giọt là [x,y,bán kính], bán kính 0 thì không vẽ
```
Mặt nước thì truyền độ cao vài chục điểm và nối cong mềm (spline); nối thẳng thì ánh bóng bị chia khúc.
