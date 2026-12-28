# Music Visualization (hình hóa nhạc)

Đọc khi bài nhạc là nhân vật chính và hình làm người xem **thấy được tiếng nhạc**: không lời đọc, không cần cốt truyện. Đích để nhắm: tắt tiếng đi vẫn đoán được nhạc lúc đó thế nào.

Đọc [../dung-chung/theo-nhac.md](../dung-chung/theo-nhac.md) trước: nghe bài, bám tiếng nào, khớp giờ, dựng theo nhạc, tự xét. Bắt đầu bằng `new <phim> --music`. Tệp này chỉ nói điều riêng của loại phim này.

## 1. Luôn đúng, dù chọn kiểu nào
- **Tiếng gây ra chuyển động, không phải tô điểm thêm.** Người xem phải thấy vật động *vì* tiếng đó.
- **Mỗi loại tiếng một việc**, giữ từ đầu tới cuối. Việc hợp chất tiếng: trầm thì đẩy, nặng; vỗ thì loé, nứt; bổng thì nhỏ, sáng, ở trên cao.
- **Tiếng nổi nhất giữ vật chính.** Thường là giai điệu hoặc trống. Để tiếng đệm lái vật chính thì người xem thấy phim ăn nhầm nhạc.
- **Nhạc dày bao nhiêu hình dày bấy nhiêu.** Tai nghe rõ một tiếng mà hình không đáp là hụt; nhạc không trống thì mỗi nốt một sự việc. Tiếng mờ phía sau thì bỏ qua được.
- **Thứ động mà không theo nhạc sẽ che nhịp**: mưa, bụi, gió, nền nhiều hoa văn trôi qua khi máy đi. Bỏ đi, hoặc để thật tối, thật chậm.
- **Khung không có mảng lớn bỏ quên**, tiếng nào vang thì vật của nó phải nằm trong khung.

## 2. Chọn kiểu
Kiểu do bài nhạc và ý người dùng quyết. Đây là các họ thường gặp, trộn được và nghĩ thêm được:

| Kiểu | Là gì | Bám | Dựng hợp | Dễ hỏng khi |
|---|---|---|---|---|
| **Sóng và phổ** (waveform, oscilloscope, spectrum) | đường cong giật theo sóng âm, cột, vòng tròn, dãy núi xếp lớp | `scope`, `spec`, `level` | một khuôn đứng yên | để nguyên dữ liệu thô: trông như phần mềm nghe nhạc |
| **Đường và dải** | đường cong, dải lụa, bó sợi giật sang dáng mới theo từng tiếng | `hits` đổi dáng, `scope` làm nứt, `level` lái tốc độ trôi | một khuôn đứng yên | dáng nào cũng giống nhau, hoặc rối thành cuộn |
| **Vật chất** (audio-reactive) | hạt, chất lỏng, vải, khối mềm, mặt đất bị tiếng đẩy | `hits`, `level` | một cú liền hoặc đứng yên | mọi hạt động như nhau, không thấy tiếng nào gây ra |
| **Hình học trừu tượng** (motion graphics) | tròn, vạch, lưới, hoa văn bật ra, biến dạng, đổi chỗ | phách, `hits`, `notes` | cắt theo nhịp | hình rời rạc, không có luật màu và lưới |
| **Mỗi nốt một vật** | nốt là chiếc ô, viên gạch, ngọn đèn; hoặc cuộn phím đàn | `notes` | một cú liền | nốt đi qua không để lại gì |
| **Đường chạy** | vật lăn, nhảy, va đúng từng tiếng | `notes`, `hits` tính trước cả đường | máy theo sát vật | vật chờ tiếng, hoặc chạm lệch tiếng |
| **Một thế giới phản ứng** | cánh đồng, thành phố, căn phòng sống theo nhạc | tất cả, chia tầng | một cú liền | cảnh đẹp nhưng nhạc chỉ làm nó rung rung |

## 3. Cách làm từng kiểu cho ra tác phẩm
**Sóng và phổ: hình phải có dáng của riêng nó, nhạc chỉ làm nó biến đổi.**
- Bẻ dữ liệu vào một dáng: đường sóng quấn thành vòng, thành chân trời, thành sợi chỉ, thành mặt người nhìn nghiêng.
- Giữ lại quá khứ: vẽ 20-40 đường của những giây trước (`scope(160,{s:t-k*.05})`, `spec(i,t-k*.05)`), đường cũ lùi xa và mờ đi.
- Ép hai đầu đường về 0 để không đứt cụt: nhân với `Math.sin(Math.PI*u)`. Phổ thì trầm ở giữa, cao ra hai bên cho cân.
- Sóng thô rất gai và cỡ thất thường: `scope(80,{dur:.01,soft:4,fit:1})`. Đẩy một đường cong theo sóng thì đo dọc theo độ dài thật của đường và tha chỗ ngoặt gấp, không thì sóng dồn cục và rối nút.
- `dur` ngắn (.01-.02) cho đường cong mềm ít sóng, dài (.05) cho đường dày rung. Đoạn êm mà đường gần phẳng thì nhân thêm theo độ to của đoạn.

**Vật chất: mỗi tiếng là một cú đẩy, vật ở xa nhận trễ hơn.** Không mô phỏng từng khung, tính bằng tổng các cú đẩy đã qua:
```js
const DAY=hits('bass');
const day=(s,tre=0)=>{let v=0;for(const[x,m]of DAY){const u=s-x-tre;if(u>0&&u<2)v+=m*Math.exp(-4*u)*Math.cos(9*u)}return v};
// hạt thứ i ở cách tâm d: bán kính d+90*day(t,d/1400), càng xa càng trễ, thành làn sóng lan ra
```
Tốc độ chảy theo độ to thì phải cộng dồn (chuyen-dong.md mục 4).

Chất lỏng, khói, khối mềm dính vào nhau thì vẽ bằng `shader` (engine.md mục 11): cả khối là một trường khoảng cách, `smin` làm các giọt hút dính nhau, độ dốc của trường cho ra ánh bóng. Vị trí giọt, độ cao mặt nước tính trong JS theo nhạc rồi truyền vào:
```js
const long=shader(`uniform vec3 giot[12];uniform float mat[33];uniform vec2 khung;uniform vec3 mau;
float M(int i){return mat[clamp(i,0,32)];}
float f(vec2 p){float x=clamp(p.x/khung.x,0.,.9999)*32.,u=fract(x);int i=int(x);float a=M(i-1),b=M(i),c=M(i+1),e=M(i+2), // cong mềm qua 4 điểm, nối thẳng thì ánh bóng bị chia khúc
  h=b+.5*u*(c-a+u*(2.*a-5.*b+4.*c-e+u*(3.*(b-c)+e-a))),k=.5*(c-a+u*(4.*a-10.*b+8.*c-2.*e+3.*u*(3.*(b-c)+e-a)))*32./khung.x,d=(h-p.y)/sqrt(1.+k*k);
 for(int k=0;k<12;k++)d=smin(d,length(p-giot[k].xy)-giot[k].z,70.);return d;}
vec4 draw(vec2 p){float d=f(p);vec2 g=vec2(f(p+vec2(2,0))-d,f(p+vec2(0,2))-d)/2.;float day=clamp(-d/60.,0.,1.);
 vec3 n=normalize(vec3(g*(1.-day),.35+day));float bong=pow(max(dot(n,normalize(vec3(-.4,-.7,.6))),0.),24.);
 return vec4(mau+bong*.9,smoothstep(1.,-1.,d));}`);
// trong film(): c.drawImage(long({khung:[W,H],mau:'#0b0d14',mat:MAT(t),giot:GIOT(t)}),0,0,W,H);  giọt không dùng thì cho bán kính -999
// mặt nước không có vách: sóng lan phải dâng dần, nhân với smooth((t-giờ_sóng_tới)/.12)
```

**Đường và dải: dáng là vài số, tiếng trống đổi sang bộ số khác.** Một đường cong khép kín bằng tổng vài sóng sin (cỡ, pha), mỗi trống trầm cho cả bộ số đi sang dáng kế bằng một `act` rất nhanh rồi lắng. Nhiều sợi song song, sợi sau trễ hơn sợi trước vài phần trăm giây thì thành dải lụa.

**Hình học trừu tượng: đặt luật rồi mới phá.** Một lưới, ba bốn hình gốc, bộ màu ít. Mỗi câu nhạc một biến thể của cùng luật đó: đổi cỡ, đổi số lượng, đổi pha, đảo màu. Chỗ nhạc đổi hẳn mới phá lưới.

**Mỗi nốt một vật, đường chạy:** cao thấp là chỗ đứng, mạnh nhẹ là cỡ, dài ngắn là thời gian sáng. Dấu vết của tiếng đã qua ở lại, và khung cuối cho thấy cả bài đã vẽ nên gì.

**Một thế giới phản ứng:** chọn việc mà thứ đó làm thật: trống trầm đẩy sóng qua đồng lau, vỗ là chớp đèn, bass trượt là cả đồng rạp xuống.

## 4. Tự xét thêm
1. Thay bài nhạc khác vào mà phim vẫn hợp y như cũ thì nhạc chưa thật sự lái phim.
2. Chụp `shots` ở đoạn êm và đoạn mạnh: đặt cạnh nhau có thấy ngay đoạn nào mạnh không?
3. Dừng ở một khung bất kỳ: có đẹp bằng một tấm bìa đĩa không?
