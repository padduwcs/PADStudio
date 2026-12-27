# Phim có nhân vật

Đọc khi phim sống nhờ một ai đó: kể chuyện, hài, hội thoại, linh vật, hay người dẫn trong phim giải thích. Nhân vật ở góc cho vui thì chỉ cần mục 2 và 3. Áp dụng cho cả 2D lẫn 3D.

## 1. Diễn trước, vẽ sau
- Trả lời: nhân vật **muốn gì, vướng gì, đổi ra sao**. Mỗi đoạn một ý nghĩ, và ý nghĩ phải *thấy được*: nhìn → nghĩ → làm → phản ứng.
- **Mắt đi trước**, rồi đầu, rồi thân. Nhân vật nhìn một thứ thì người xem cũng nhìn thứ đó.
- **Dừng lại sau mỗi khoảnh khắc** 0,3-0,8 giây cho người xem kịp hiểu. Diễn liên tục thì không động tác nào nổi lên.
- Thử thất bại thì lần sau phải khác lần trước: mạnh hơn, tinh ranh hơn, hoặc bỏ cuộc.
- **Cú chốt là thứ to và rõ nhất khung hình lúc đó.** Đưa máy lại gần, dọn những thứ khác, cho mọi người đứng im trước nó một nhịp. Thu ảnh còn bằng ngón tay mà không thấy trò đùa thì phải làm to lên. Mặt đang phản ứng cũng vậy, đừng để vật khác che.
- Đồ vật dẫn chuyện phải đặt sao cho chuyện hợp lý: muốn "với không tới" thì tay và cả đầu lúc nhảy cao nhất vẫn phải cách nó một khoảng rõ.

## 2. Một bộ thông số, một hàm vẽ
Vẽ nhân vật bằng **một hàm** nhận trạng thái `s`, mọi cảm xúc và tư thế là con số: `x y sq lean look up brow smile open eye` và chỗ đặt hai tay. Đừng viết riêng công thức tư thế cho từng cảnh: chỗ nối hai công thức là nơi nhân vật giật, lỗi hay gặp nhất.

```js
const gau=act({x:-260,y:0,sq:0,look:.9,up:0,smile:.5,eye:1},[       // trạng thái đầu
 [0,2.7,{x:520}],['thay+.1',.35,{up:-1,eye:1.25},out],              // [mốc, giây, {đích}, ease]
 ['nhay',.4,{sq:.3}],['nhay+.42',.16,{sq:-.2},out],['nhay+.42',.36,{y:190},out],['nhay+.78',.32,{y:0},u=>u*u],['nhay+1.1',.1,{sq:.26},out],['nhay+1.22',.3,{sq:0}]]);
film(t=>{const s=gau(),tre=gau(-.09);/* thân theo s; tai, đuôi, khăn, tóc theo tre */});
```
| Hàm | Việc |
|---|---|
| `act(đầu,động tác)` → `s(dt)` | động tác mới đi tiếp từ chỗ đang đứng nên luôn liền. `s(-.09)` là tư thế 0,09 giây trước. Giá trị là số hoặc mảng số. Giây 0 là đổi tức thì, dùng để cắt máy quay. Dùng cho cả máy quay, đồ vật |
| `bend(gốc,đích,l1,l2,phía)` | tay chân hai khúc, trả `[gốc,khớp,đầu mút]` |
| `steps(quãngĐường,dàiBước,nhấc)` | chỗ hai bàn chân, chân trụ không trượt. Thân nhún theo cùng quãng đường |
| `blink(k)` | 0 mở, 1 nhắm; mỗi nhân vật một `k`. Tắt khi đang lấy đà, bất ngờ, nhìn chăm chú |
| `talk('id',...)` | độ mở miệng theo giọng đọc thật của câu đó |

## 3. Chuyển động có sức nặng
- **Lấy đà** ngược hướng 0,2-0,5 giây trước động tác mạnh. Càng mạnh càng lâu.
- **Nén và giãn:** `sq` làm thân lùn đi thì phải phình ngang ra. Đầu chỉ chịu khoảng một phần tư, nếu không trông như bột nhão. Chạm đất thì nén trong 0,1 giây rồi trả lại chậm hơn.
- **Nhảy:** lên bằng `out`, xuống bằng `u=>u*u`. Bóng dưới đất nhỏ và nhạt đi khi lên cao.
- **Trễ nhịp:** tai, đuôi, khăn, tóc, tay thả lỏng dùng `s(-.06)` tới `s(-.12)`.
- **Va chạm:** tính điểm chạm **một lần**, từ chính tư thế ở lúc chạm: `gau(at('roi+.6')-HH.t)`, rồi cho cả hai vật dùng nó. Phản ứng bắt đầu đúng lúc chạm, tiếng động cũng vậy.
- **Đứng yên vẫn sống:** thở, chớp mắt, đổi nhẹ trọng tâm.
- **Quay mặt** thì mọi thứ lệch dần theo `look`: mắt mũi, tai, đuôi khăn. Đừng dùng `Math.sign(look)` hay `look>0?..:..`: qua điểm 0 là vật bật sang bên kia. Dùng `cl(look*2.5,-1,1)`.
- **Đổi lớp hay đổi kiểu vẽ** (tay từ ngoài vào trong bể, người thành nước): đổi đúng lúc phần đó đang bị che, hoặc vẽ cả hai rồi cắt bằng `c.clip()` ở mép vật che. Phần nào không có ở kiểu vẽ sau (yếm, khăn) thì cho nhỏ dần, đừng để mất trong một khung. `motion` bắt được lỗi này.
- Độ cao hông phải gần bằng tổng chiều dài chân, không thì lúc đứng chân cứ khuỳnh. Nhìn thẳng thì hai gối gập ra hai phía, nhìn nghiêng thì cùng phía.

## 4. Nói chuyện
- Mặt đổi **trước** lời 0,2-0,3 giây. Mỗi câu chỉ một hai cử chỉ, rơi vào từ quan trọng.
- **Người nghe cũng diễn**: nhìn người nói, và phản ứng ngay trong lúc nghe.
- Khoảng lặng trước câu trả lời thường đắt hơn câu trả lời (`gap`).
- Mỗi người một giọng, một dáng, một kiểu cử động. Câu của ai thì `talk` đúng id câu đó.
- **Khung hình:** toàn cảnh một lần để biết ai ở đâu, rồi cận người nói, và cận người nghe đúng lúc họ phản ứng. Khổ dọc mà để hai người đứng cạnh nhau suốt thì cả hai đều bé. Khi cắt cảnh, ai ở bên trái vẫn ở bên trái. Phụ đề không đè lên mặt.

## 5. Nhân vật 3D
Đọc 3d.md để dựng cảnh. Nhân vật có sẵn khung xương và động tác: `find people --type actors` để xem tên, `get <phim> knight` để tải (KayKit, CC0). Mô hình khác, tệp `.glb` có khung xương, thì bỏ vào phim rồi gọi bằng tên tệp; nó phải cho dùng thương mại.
```js
let g,ks;
setup3d(async q=>{g=q;ks=await g.actor('knight',{high:1.8,hold:[]})});   // tay không; ks.props là đồ cầm được, ks.clips là động tác
const A=act({x:-5,ry:90,dau:0},[['di',3,{x:0},lin],['di$+.3',.35,{dau:-42}],['quay',.45,{ry:-90,dau:0}]]);
film(t=>{const a=A();
 ks.position.x=a.x;ks.rotation.y=a.ry*Math.PI/180;                      // ry 0 là nhìn về máy quay, 90 là sang phải
 ks.play([[0,'Walking_A',{dist:a.x+5}],['di+3','Idle'],['quay','Hit_A',{once:1,fade:.12}],['quay+.9','Idle']]).turn('head',a.dau);
 g.look([[0,10,7,12,[0,1.1,0],32],['end',4,6,9,[0,1.1,0],32]]);g.render();
 const p=g.P3(...ks.spot('head',1.1));                                  // chỗ gắn bong bóng, dấu chấm than
});
```
- `play` nhận cả danh sách động tác của phim, tự hoà từ động tác trước sang trong `fade` giây (mặc định .25). `once` diễn một lần rồi giữ tư thế cuối, `speed` nhanh chậm.
- **Đi và chạy thì đưa `dist`**, quãng đường đã đi tính từ lúc nào cũng được: chân sẽ bám đất. Không có `dist` thì chân trượt. Riêng hai động tác chạy ngang (`Strafe`) vẫn còn trượt, nên tránh. Đi thẳng đều, đừng lấy đà êm ở hai đầu quá dài, và chuyển sang đứng ngay khi dừng.
- `turn('head',ngang°,dọc°)` gọi sau `play`: dương là sang trái của nhân vật và cúi xuống. Ngoái đầu trước rồi mới xoay người. Khi đứng nghiêng, ngoái về phía máy quay để thấy mặt.
- Động tác có sẵn chỉ là nền. Diễn xuất đến từ lúc nào dừng, nhìn ai, giật mình bao lâu: vẫn theo mục 1 và 2.
- Mặt KayKit là mặt vẽ, không mở miệng được. Thoại thì gật nhẹ đầu theo `talk`, kèm bong bóng hoặc phụ đề.
- Khổ dọc rất hẹp: hai người thì máy quay phải lùi xa hơn tưởng. `check` báo `MẶT BỊ CẮT` khi mặt nằm nửa ngoài khung.
- Nhân vật tự ghép khối thì dùng `act` rồi gán vào `position`, `rotation`, `scale`. Tự dùng AnimationMixer thì đặt thời điểm từ `t`, không dùng đồng hồ của three.js.

## 6. Kiểm
`motion` cả phim, rồi xem từng nhịp với `--step .07` ở: lúc lấy đà và bật lên, lúc chạm đất, lúc va chạm hay cầm nắm, một đoạn đi bộ, một câu thoại. Nhìn xem: có đà không, vật có thật sự chạm nhau không, chân có trượt không, khăn hay cằm có che miệng không, mắt có nhìn đúng thứ cần nhìn không. Che hết chữ và tắt tiếng, người lạ có hiểu chuyện gì xảy ra không?
