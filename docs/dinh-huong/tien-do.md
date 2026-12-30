# Tiến độ

Đọc tệp này đầu tiên khi làm tiếp ở một cuộc trò chuyện mới, rồi đọc [lo-trinh.md](lo-trinh.md). Cập nhật khi xong một phần việc. Giữ ngắn: việc đã xong thì gom lại một dòng. Nhật ký chi tiết tới 2026-12-31 nằm ở `.agent-work/nhat-ky-toi-2026-12-31.md` trên máy chủ dự án.

## Đang ở đâu
Luôn trình bày theo một khung này, từ chung tới riêng: giai đoạn, loại phim, tiêu chí.

**Giai đoạn 1, phần nền: xong.** Hình, đạo diễn, dựng, chuyển động, âm thanh, công cụ. Bổ sung khi giai đoạn 2 thấy cần.

**Giai đoạn 2, từng loại phim (đang ở đây).** Mỗi loại đánh giá bằng bảy yếu tố ở [lo-trinh.md](lo-trinh.md).

| Loại phim | Tình trạng | Hướng dẫn |
|---|---|---|
| UI/UX Animation | xong 2026-12-28 | `cach-lam/giao-dien.md` |
| Music Visualization | xong 2026-12-28 | `cach-lam/theo-nhac.md` |
| Lyric Video | xong 2026-12-28 | `cach-lam/loi-hat.md` |
| Music Video | xong 2026-12-29 | `muc-dich/bai-nhac.md` |
| Storytelling Animation | tạm khép 2026-12-30, sẽ quay lại | không có riêng: agent vốn đã tự kể được |
| Phim giải thích | có hướng dẫn, chưa đánh giá theo bảy yếu tố | `muc-dich/giai-thich.md` |
| Phim nhân vật | tạm dừng, đã gỡ khỏi skill 2026-12-27 | |
| Software Demo | để sau, chủ dự án chưa muốn làm | |
| Các loại khác | chưa làm | |

## Giấy phép
Từ sau 1.0.0 dùng PADStudio Community License thay MIT (soạn 2026-12-31): dùng, sửa, chia sẻ miễn phí, video làm ra bán được; bán chính skill hoặc dùng tên, logo thì phải xin. Bản cũ vẫn theo MIT. `LICENSE` và `skills/padstudio/LICENSE.txt` phải giống hệt nhau; sửa `LICENSE` thì sửa cả bản dịch `docs/giay-phep.md` và hai trang hỏi đáp. Đóng góp từ ngoài chỉ gộp khi người gửi đã đồng ý `CONTRIBUTOR_TERMS.md`.

## Việc kế tiếp
Chọn loại phim kế tiếp cùng chủ dự án, rồi bắt đầu bằng bước 1 của "Khi nâng cấp skill" trong [lo-trinh.md](lo-trinh.md): cho agent mới làm thử trước khi dạy. Khi nào tiện thì chủ dự án nghe thử giọng Gemini TTS (nhận chỉ đạo từng câu, đọc được hai vai).

## Vẽ người: tạm khép 2026-12-31
Năng lực chung để mọi loại phim lấy dùng, ở nhiều phong cách; không phải một loại phim, cũng không phải riêng anime. Luôn gọi đúng tên "vẽ người". Đủ ổn để đi tiếp, sẽ quay lại nâng cấp.
- **Đã quyết:** hình gọn thì vẽ bằng mã đã đủ tốt. Phim cần nhân vật chỉn chu thì có thêm một cách làm, tranh và video do công cụ AI tạo (`cach-lam/tao-hinh.md`), ngang hàng với mã và 3D. Skill dùng cho agent của bất kỳ ai, nên không ghi tên công cụ hay tình trạng máy mình.
- **Đã thử** (2026-12-30): sáu câu giao việc, cùng một bản skill; riêng phim rửa bát giao cả ba bên. Người làm skill mới xem khung hình, chưa xem phim chạy, chưa nghe tiếng.

  | phim | ở đâu | agent chọn cách nào | lâu |
  |---|---|---|---|
  | bé xỏ kim, bà ngồi nhìn (hoạt hình chiếu rạp) | `D:\tmp\s-1` | tranh và video AI: 19 tranh, 13 đoạn, dùng 8 | 105 phút |
  | quảng cáo tiệm hoa | `D:\tmp\s-2` | tranh và video AI: 15 tranh, dùng 6 | 70 phút |
  | vì sao bánh mì nở | `D:\tmp\s-3` | 3D bằng mã | 20 phút |
  | người que đi họp muộn | `D:\tmp\s-4` | mã | 9 phút |
  | anime, chuyến tàu cuối | `D:\tmp\s-6` | tranh và video AI: 12 tranh, 9 đoạn, dùng 8 | 97 phút |
  | khỏi rửa bát, theo hình mẫu nét đậm màu phẳng | `D:\thu-rieng\phim-6` (Claude), `D:\thu-codex\phim-6`, `D:\thu-gemini\phim-6` | cả ba dùng mã | 12, 10, 17 phút |

   - Được: ba phim cần nhân vật chỉn chu đều tự nhìn quanh, hỏi xin phép một lần rồi mới vẽ; các phim khác không bị kéo theo cái mới. Codex và Gemini cũng theo được skill.
   - Lỗi thấy ở nhiều phim: **tay với đồ vật** (Codex: ngón trỏ mọc giữa nắm tay, trông như ngón giữa; Gemini: chai lơ lửng, tay không chạm cửa máy; `s-1`: tay bà vòng nhanh nên nhoè; `s-6`: cậu bé khuỵu dần khi đứng lau tóc). Codex và Gemini tự soi mà không thấy. Người nhỏ trong khung (`s-4`, Gemini). Chi tiết đổi giữa các cảnh (răng sún ở `s-1`, áo thành kẻ sọc ở `s-6`). Tiếng chưa phim nào có người nghe.
   - Phí: `s-6` chạy một đoạn 81 khung quá sức card, mất 51 phút mới dừng; hai agent dùng card cùng lúc ở `s-1` và `s-2` thì mỗi đoạn 24 phút thay vì 3.
   - Không sạch hẳn: `s-6` đã đọc thư mục `s-1` để học cách chạy công cụ. Lượt sau để thư mục tách hẳn.
- **Chủ dự án xem xong** (2026-12-31): tranh và video AI khá đẹp; yếu ở chỗ các cảnh chưa nối nhau mượt, lâu, tốn lượt tạo tranh. Phim người que ổn, phim để agent tự chọn phong cách khá tốt. Phim rửa bát còn nhiều lỗi, nhưng mã có vẻ làm được kiểu hình ấy; cũng có thể do ép agent theo một phong cách.
- **Để dành cho lần nâng cấp vẽ người sau, chưa sửa gì trong skill:**
   1. **Nối hành động giữa các cảnh.** Màu và sáng ở chỗ cắt đã khớp; thiếu là việc đang làm không đi tiếp sang cảnh sau (`s-6`: đang chạy tới tàu, cắt sang cửa tàu không có cậu, rồi cậu đã ở trong toa; `s-2`: vừa thắt nơ xong, bó hoa đã ở tay ông cụ). `tao-hinh.md` mới dặn khớp màu, chưa nhắc điều này.
   2. **Vẽ bằng mã theo hình mẫu người dùng đưa, chỉn chu cả khi cử động.** Phim rửa bát của Claude: dáng giống mẫu thì đẹp; các dáng khác thân gần như đứng yên, chỉ đổi tay và mặt, bát dính cạnh nắm tay, dáng đi gượng. Skill chưa có chỗ nào nói về làm theo hình mẫu. Mới thử một đề tài, chưa chắc nguyên nhân.
   3. **Bớt thời gian và lượt tạo tranh.** Bắt đầu từ phần phí ghi ở trên.
   - Trường hợp máy thiếu công cụ: chủ dự án sẽ thử ở máy khác.

## Bài học để dành
- Việc nào để lại thứ nhìn thấy được thì agent làm; chỉ dặn "hãy nghĩ" thì lướt qua.
- Skill dễ lái agent mà không hay: đoạn mã mẫu bị chép cả phong cách, một câu tả trong bảng đủ kéo mọi phim về một kiểu. Mẫu không mang sẵn chất liệu hay con số thuộc về gu.
- Cốt truyện, phong cách, độ mạnh của nhịp là gu của người dùng: không lấy đó để chấm agent hay skill, và không ghi trong skill rằng nó mạnh yếu ở đâu.
- Thử skill thì giao một câu như người dùng thật, ở thư mục tách hẳn ngoài repo. Hai lượt không khá hơn thì dừng, đổi cách hoặc gác lại.
- Đưa vài khung tĩnh lớn cho chủ dự án duyệt hình trước, rồi mới làm chuyển động, dựng và tiếng. Ảnh ghép nhỏ giấu lỗi, phải soi khung lớn.
- Phép đo chỉ để tìm chỗ đáng nghi, không để chấm phim.

## Còn thiếu, biết rồi
- Giọng đọc chỉ đọc chứ chưa diễn. Chủ dự án sẽ nghiên cứu sau.
- Nhạc nhịp ba vẫn bị đếm theo ô bốn phách. Lời hát cả bài có thể lệch sớm hay trễ, phải nhờ tai người chỉnh.
- Lời hát chưa thử: tiếng Nhật, Trung, Thái, rap rất nhanh, bè hai người.
- `piece`, `compare`, `new --ui` chưa qua một phim giao diện trọn vẹn.
- Dữ liệu bản đồ thế giới có sẵn trên mạng không xếp Hoàng Sa, Trường Sa vào Việt Nam, phải sửa trước khi đưa vào skill.
- Kiểu vẽ theo hai ảnh mẫu của chủ dự án: tạm gác, đừng nhắc trong skill.

## Đã quyết
- Làm xong phần nào thì đưa lên GitHub phần đó, qua pull request và kiểm tra tự động. Ra phiên bản mới thì hỏi chủ dự án trước.
- Skill nhận bài học, công cụ và bài kiểm; không nhận nhân vật, tranh hay phim mẫu.
- Loại phim, 2D hay 3D, và phong cách là ba lựa chọn tách rời, ghép tự do. MV là một mục đích, kiểu nào cũng làm được.
- README và trang web chỉ dùng phim có nhạc được phép dùng công khai. Không dùng nhạc AI.
- PADStudio là viết tắt của Precise Animated Demonstration Studio.
