# Tiến độ

Đọc tệp này đầu tiên khi làm tiếp ở một cuộc trò chuyện mới, rồi đọc [lo-trinh.md](lo-trinh.md). Cập nhật mỗi khi xong một phần việc hoặc trước khi nghỉ. Giữ ngắn: việc cũ đã xong thì gom lại một dòng.

## Đang ở đâu
Luôn trình bày theo một khung này, từ chung tới riêng: giai đoạn, loại phim, tiêu chí.

**Giai đoạn 1, phần nền: xong.** Gồm hình, đạo diễn, dựng, chuyển động, âm thanh và công cụ. Bổ sung thêm khi giai đoạn 2 thấy cần.

**Giai đoạn 2, từng loại phim (đang ở đây).** Mỗi loại được hoàn thiện như một skill con nằm trong PADStudio, và được đánh giá bằng bảy tiêu chí ở [lo-trinh.md](lo-trinh.md).
- Phim nhân vật: **tạm dừng, đã gỡ khỏi skill** (2026-12-27). Làm nhiều vòng cả 2D lẫn 3D, chủ dự án vẫn chưa ưng; sẽ quay lại sau.
- Phim giải thích: có hướng dẫn từ trước, chưa đánh giá theo bảy tiêu chí.
- **UI/UX Animation: xong** (2026-12-28), chủ dự án duyệt đủ bảy tiêu chí. Hướng dẫn: `references/cach-lam/giao-dien.md`.
- **Music Visualization: xong** (2026-12-28), chủ dự án duyệt cả ba phim. Hướng dẫn: `references/cach-lam/theo-nhac.md`. Lyric Video và Music Video dùng chung phần nghe nhạc.
- **Lyric Video: xong** (2026-12-28), chủ dự án duyệt cả ba phim. Hướng dẫn: `references/cach-lam/loi-hat.md`.
- **Music Video: xong** (2026-12-29), chủ dự án duyệt cả ba phim do một agent mới làm chỉ bằng hướng dẫn. Hướng dẫn: `references/muc-dich/bai-nhac.md`.
- **Storytelling Animation: tạm khép, sẽ quay lại** (2026-12-30): chủ dự án nghĩ cách làm vòng này có thể có vấn đề, sẽ nghiên cứu lại sau. Đã làm cùng kiểu hình Storybook Illustration (`references/cach-lam/tranh-ve.md`). Không có hướng dẫn kể chuyện riêng, vì agent mới vốn đã tự kể được; phần cải thiện nằm ở tiếng động, máy kiểm và vài ý trong phần nền. Hai điểm yếu còn lại đều đang gác: vẽ người, giọng diễn.
- Software Demo: để sau, chủ dự án chưa muốn làm (2026-12-28).
- Các loại khác: chưa làm.

## Việc kế tiếp

**Đọc đoạn này trước, phần sau là nhật ký** (2026-12-30).
- **Đang ở:** giai đoạn 2, tạm dừng giữa các loại phim để nâng **vẽ người**: người trong phim đẹp và hoàn thiện hơn, ở nhiều phong cách, để mọi loại phim lấy dùng.
- **Đã quyết với chủ dự án:**
   - Hình của phim lấy từ đâu cũng được: mã, 3D, ảnh, đoạn video. Sinh ảnh chính rồi cho máy diễn phần giữa chỉ là một trong số đó, dùng được cho mọi thứ chứ không riêng người, ngang hàng với các cách khác.
   - Skill giúp agent suy nghĩ để tự chọn, không dắt tay. Phần mới không được viết nổi hơn phần cũ, không khen, không kèm phong cách mẫu; lần thêm sách tranh trước đó đã làm agent đổ theo nó.
   - Không khoá vào Codex hay Wan, không coi như máy nào cũng có. Làm cho mình dùng trước, thiết kế vẫn mở.
   - Không ghi số đo của vài lần thử (4 giây, 5 phút, hình mềm) vào skill như nhược điểm: chúng đến từ cài đặt đã chọn.
- **Đã lưu ở máy, nhánh `skill-path`, chưa đẩy lên GitHub (chủ dự án dặn vậy):** phim nhận đoạn video (`"videos"` trong film.json, `clip('a.mp4',giây)`, `scripts/doan-video.mjs`, bài kiểm `tests/clip.mjs`); `SKILL.md` bước 2 và `engine.md` nói rộng ra; `tranh-ve.md` viết lại cả tệp để đúng với mọi nguồn hình. Không thêm tệp hướng dẫn, không thêm dòng vào bản đồ. Đọc lại cả skill rồi dời phần chọn khoảnh khắc, chỗ đứng của người xem, chung nguồn sáng từ `tranh-ve.md` sang `lam-phim.md`, vì phim 3D cũng cần mà không mở `tranh-ve.md`.
- **Đã thử, chủ dự án xem: quá tệ, đúng cái tệ cần cải thiện** (2026-12-30): ba phiên mới hoàn toàn, mỗi phiên một câu, không gợi ý cách làm. `D:\tmp\m-1` ông bố tết tóc cho con (người ở gần, tay và mặt diễn), `m-2` vì sao ngáp lây (giải thích, có người), `m-3` ổ khoá chìa (không cần người). Xem: có tự chọn cách hợp hay đổ theo cái mới, và người đã đẹp hơn chưa. Không ai nghĩ tới cách ngoài mã mà người vẫn xấu thì mới đáng thêm ý khảo sát máy; hình đẹp mà cử động giả thì dồn sức vào cử động. Ba phim chỉ đủ để chọn hướng.
   - Kết quả, người làm skill xem qua khung hình: cả ba tự chọn cách riêng (tranh màu bột, mảng phẳng, 3D), phim không cần người không bị kéo lệch. Nhật ký không thấy agent nào xem máy có công cụ tạo hình nào khác; hai phim có người đều vẽ bằng mã. `m-1`: chuyện và mặt diễn tốt, tay có ngón, nhưng ngón tay kẹt trong bím dài như que, tay với lược chưa ăn nhau. `m-2`: tay như ống, bàn tay là cục tròn, gần như chỉ mặt diễn.
- **Vì sao tệ** (nhật ký m-1 tới m-3, hỏi lại m-1 và m-2): agent chưa hề nghĩ tới cách ngoài mã, bỏ qua việc cân nhắc vài hướng và bước vẽ thử, viết gần trọn phim rồi mới chụp lần đầu nên chỉ còn vá. Việc nào để lại thứ nhìn thấy được (luật hình đầu film.js) thì chúng làm, việc chỉ dặn "hãy nghĩ" thì lướt qua. Skill nhiều câu "cách nào cũng được" nên mơ hồ.
- **Đã giữ: chủ dự án thấy quy trình "được cải thiện nhiều", agent "có suy nghĩ hơn"** (2026-12-30): chỉ viết lại phần quy trình của `SKILL.md` thành bốn chặng, mỗi chặng để lại một thứ và có chỗ gọi là xong; đẹp là làm trọn điều kiểu hình ấy hứa; thử chỗ khó nhất trước khi viết phim. Bản trước cất ở `.agent-work/skill-truoc-duong-di/`. Bốn phiên mới: `D:\tmp\r-1` tới `r-3` cùng câu với `m-1` tới `m-3`, `r-4` quảng cáo quán phở khuya. Chủ dự án so từng cặp phim. Đẹp hơn thì giữ; đúng đường mà người vẫn xấu thì dồn vào khả năng vẽ; không khác gì thì trả bản cũ.
   - Người làm skill thấy: cả bốn đều ghi ba hướng rồi mới chọn, tả kiểu hình làm tới nơi ra sao và gọi tên chỗ khó nhất. `r-1`, `r-2`, `r-4` thử riêng chỗ khó rồi mới viết phim; `r-3` viết luôn phần lớn phim. Không ai so mã 2D, 3D với tranh hay video tạo sẵn. `r-1` đổi sang rối nỉ 3D tóc len, kiểu không đòi bàn tay đúng giải phẫu, hơn hẳn `m-1`; `r-2` mặt đẹp hơn `m-2` nhưng không có bàn tay nào. Phần lớn vẫn mở tài liệu mã khá sớm.
- **Đã bàn** (2026-12-30): không ghi vào skill là máy có Codex CLI (tạo ảnh) hay Wan 2.2 (`D:/tmp/cong-cu/`, lệnh mẫu `.agent-work/ve-nguoi/wan-1/wan.sh` và `ve-nha/xong.py`). Nếu cần thì viết mở: xem máy có gì, thiếu thì dùng thứ khác hoặc tải về, hỏi người dùng khi đáng hỏi. Chưa thêm, chờ kết quả lượt thử.
- **Việc tiếp:** quay lại việc chính là **vẽ người**. Lượt vừa rồi mới sửa cách tổ chức skill, chưa làm agent vẽ người giỏi hơn: chúng đẹp lên nhờ chọn kiểu hợp sức, tay và thân vẫn yếu, và chưa agent nào nghĩ tới tranh hay video tạo sẵn. Bàn hướng với chủ dự án trước khi làm.
- **Đừng:** sửa tiếp phim "Về nhà", đi sâu vào riêng anime, lập bảng phong cách nào dùng cách nào.

Nhật ký:
**Vẽ người, đang tìm hiểu** (2026-12-30, chủ dự án mở lại). Ba agent sạch, mỗi agent một câu giao việc, làm đoạn 8 giây không tiếng, ở `D:\tmp\n-1` (cô gái khựng lại khi đọc tin nhắn), `n-2` (ông cụ xâu kim), `n-3` (hai đứa bé giành bánh). Người làm skill thấy: nét mặt và diễn khá, hơn hẳn các phim trước; còn yếu ở cổ tay, cẳng tay. Chưa thử người đủ toàn thân, đi lại, nói chuyện, phim dài. Cả ba đều chọn kiểu tranh vẽ. Chủ dự án: nhân vật có hồn, điểm yếu là chất lượng hình ảnh.
- Cùng ba câu ấy giao cho Codex (`D:\tmp\x-1` tới `x-3`) và Gemini (`g-1` tới `g-3`); xem cạnh nhau ở `D:\tmp\so-sanh-nguoi\`. Người làm skill thấy hình của Codex hơn hẳn: có khối, ánh sáng, tay cầm chắc. Cả chín phim đều vẽ bằng mã, không dùng ảnh. Khác biệt đo được: Codex không dùng bộ `paint`, vẽ thẳng bằng đường cong Bézier với 170-229 mã màu mỗi phim; Claude và Gemini đều dùng `paint`, 53-131 mã màu. Thử tiếp (`n-4`): Claude mới, cùng câu ông cụ, skill bỏ hẳn bộ `paint`: hình vẫn phẳng (40 mã màu, không chuyển màu), tự ghi luật "mảng phẳng, một lớp bóng". Vậy bộ `paint` không phải nguyên nhân chính (mới một phim). Chưa biết Claude không chọn vẽ kĩ hay không vẽ được.
- Chủ dự án (2026-12-30): không lấy Codex làm chuẩn, mỗi phim một chất liệu; giữ bộ vẽ; skill chỉ hỗ trợ cho hình tốt hơn, kiểu hình để agent tự chọn, agent chọn màu bột vì thấy hợp thì không phải lỗi.
- **Việc 1, gỡ chỗ skill kéo về sách tranh: đã sửa, chưa lưu lên GitHub.** `tranh-ve.md` giờ là vẽ người, vật và cảnh cho mọi kiểu hình; chất liệu và nhịp vẽ từng tờ tách sang `chat-lieu.md`. Bài học: đoạn mã mẫu dễ bị chép cả phong cách, nên mẫu không mang sẵn chất liệu hay con số thuộc về gu. Phim thử, vẫn ba câu cũ: `n-5` tới `n-7` (bản sửa đầu), `n-8` tới `n-10` (bản tách tệp).
- **Việc 2, độ hoàn thiện và độ đẹp khi vẽ người: đã chốt đích, đang thử cách làm** (2026-12-30).
   - **Định hướng, chủ dự án xác nhận lại (đọc trước khi làm tiếp):** vẽ người là năng lực chung ở nhiều phong cách để các thể loại video khác lấy dùng, không phải một loại phim, cũng không phải riêng anime. Cần biết phong cách nào hợp cách làm nào (mã, tranh, hay kết hợp) và làm cách đó cho tốt. Hiện có: anime điện ảnh thử chuyển động nhiều, còn lỗi; đồ hoạ không viền có một đoạn bằng mã do Codex làm; nét dày và sơn màu mới có tranh đứng yên; sách tranh có phim, người còn cứng. Đừng đi sâu vào một phong cách mà quên các phong cách khác.
   - Đích, chủ dự án xác nhận: hình chỉn chu như tranh anime hay hoạt hình làm kỹ, không còn cảm giác chắp vá. Là năng lực chung cho nhiều loại phim, phim nào vẫn có phong cách riêng. Cách làm để mở, mỗi phần của phim làm bằng cách hợp với nó, ghép lại phải liền thành một bức tranh; có thể phải tự nghĩ ra cách. Anime và các repo chỉ là ví dụ. Nâng bộ dựng người bằng mã thì để sau. Không cần thử thêm để chứng minh vẽ người còn yếu.
   - Đã xem năm repo (ảnh mẫu và hướng dẫn, chưa chạy thử), ảnh so ở `.agent-work/ve-nguoi/tham-khao/`. `sanskarprajapati/claude-2D-animation`: hình do công cụ tạo ảnh AI vẽ, mã chỉ cho cử động; hoàn thiện nhất, mới một kiểu hình. `itsdep/dedraw`: vẽ hoàn toàn bằng mã, công cụ có sẵn xương, tay, bàn tay; tốt nhất trong nhóm vẽ bằng mã.
   - Tranh tĩnh thử lượt đầu (2026-12-30), `.agent-work/ve-nguoi/tranh-1/` (`xem-chung.jpg`), chờ chủ dự án xem. Công cụ tạo ảnh trong Codex CLI (`codex exec`, chỉ một câu tả, có đưa ảnh tham chiếu và nền trong suốt được, ra 1672x941, khoảng 1-2 phút một tranh). Bốn kiểu hình khác nhau đều chỉn chu, mỗi tranh lấy ngay lượt đầu; đổi dáng trong cùng cảnh thì người và nền giữ được gần như nguyên. Người là tranh đặt lên nền vẽ bằng mã thì như miếng dán; nền cũng là tranh, còn mã lo mưa, đèn, viền sáng, máy quay thì liền. Chưa thử: giữ nhân vật qua nhiều cảnh, cử động, giới hạn lượt dùng, máy người dùng không có Codex. Chưa đưa gì vào skill.
   - Thử cử động (cùng ngày, chủ dự án thấy tranh tĩnh "tạm ổn"), `.agent-work/ve-nguoi/dong-1/phim/`: 8 giây, cô gái hạ điện thoại, quay ra cửa sổ, chớp mắt rồi cười. Cách làm chạy được: vẽ dáng đầu và dáng cuối, lấy tranh này làm tham chiếu để vẽ dáng giữa (nền không xê dịch), mọi tranh dùng chung một vùng cắt trên một nền không người, dáng đổi 6-8 lần mỗi giây, mã lo mưa, xe, đèn. RIFE (miễn phí, ở `D:/tmp/cong-cu/rife`) sinh khung chen sạch cho mặt và động tác nhỏ, nhoè đôi khi tay đi nhanh; các tranh phải cùng cỡ tuyệt đối, lệch 1 điểm ảnh là nó sập. Chủ dự án dặn tiết kiệm: tranh AI chỉ cho dáng chính. Gợi ý chưa thử: nhiều dáng trong một lượt vẽ (Gemini), mắt đi trước đầu theo sau (Codex).
   - Chủ dự án xem bản một: "đẹp, có hồn", nhưng hơi khựng, người áo mưa đi kì và mất thân. Bản hai ở `phim2/`: vẽ thêm 4 dáng ở chỗ tay đi xa (cả cảnh 19 lượt vẽ), RIFE chèn 1/4 khoảng, chọn khung theo quãng đường đo được (`day.py`) thay vì đếm đều số khung; hơi thở và tóc bằng `shader`; vật chạy ngoài nền phải đi theo hướng nó đang quay mặt, có bóng, nhoè theo chiều chạy; bóng trên kính là lớp trong suốt nằm trước xe.
   - Xem bản hai: cô gái "đủ hiểu chuyển động nhưng chưa mượt thật", xe máy giả vì chỉ là một tranh trượt đi. Đã tìm hiểu cách các hãng làm. Kiểu anime vẽ kỹ: vẽ hai tranh đầu cuối rồi để mô hình tạo video sinh cả đoạn (Wan 2.2 14B có khung đầu và khung cuối, Apache 2.0, bản nén khoảng 25 GB cả bộ; LTX-2.5 nhanh hơn, dễ méo hơn; ToonComposer cần 57 GB VRAM nên loại). Xe cộ: dựng 3D tô phẳng. Kiểu phẳng, nét dày: con rối có khớp bằng mã. Codex làm cô đưa thư kiểu đồ hoạ không viền hoàn toàn bằng mã, giữ mặt từ tranh mẫu, không tốn lượt vẽ, chuyển động đủ 24 khung mỗi giây: `.agent-work/ve-nguoi/doi-chieu/`. Máy có RTX 5070 12 GB, RAM 31 GB. Chủ dự án đã đồng ý tải.
   - **Wan 2.2 chạy tại máy** (2026-12-30, `.agent-work/ve-nguoi/wan-1/`, công cụ ở `D:/tmp/cong-cu/wan`, `phong-to`): chỉ từ tranh đầu và tranh cuối, máy tự diễn cả động tác liền mạch, mặt tay tóc sạch, 3 trên 3 lượt; hơn hẳn cách ghép 19 tranh. `wan.sh` sinh đoạn (stable-diffusion.cpp, bản nén Q4 kèm LoRA 4 bước; 832x464, 65 khung mất 290 giây; 960x544 mất 881 giây vì tràn bộ nhớ card), `xong.py` giữ màu theo mảng đứng yên, RIFE lên 24 hình mỗi giây, Real-ESRGAN lên 1080p (16 giây). Bài học: vật có trong cả hai tranh thì đứng hình, nên bỏ khỏi tranh đầu vào; thứ chỉ tả bằng lời thì hỏng (người đi xe không mặt); màu trôi ở giữa đoạn nên phải chỉnh. Cần card mạnh; chủ dự án quyết: PADStudio làm cho chính mình dùng trước, máy người khác không phải lý do để bỏ một cách làm.
   - **Phim thử "Về nhà"** (`.agent-work/ve-nguoi/ve-nha/ve-nha.mp4`, 18 giây): cùng nhân vật qua 4 bối cảnh, có chạy về phía máy quay, hai mẹ con quàng khăn ôm nhau, gắp ăn; mỗi cảnh sinh đúng một lượt, thêm 5 tranh. Cảnh chỉ có tranh đầu (bữa cơm) vẫn ổn. Động tác nhanh bị diễn chậm nên tăng tốc sau (1,3 lần). Màn hình điện thoại và tiếng do PADStudio làm; ghép đoạn bằng ffmpeg vì phim PADStudio chưa nhận tệp video. Chưa thử: kiểu nét dày, không viền, chuyển động máy quay, cảnh dài hơn 4 giây, khớp miệng.
   - **Chủ dự án xem "Về nhà"**: còn nhiều lỗi, chuyển cảnh chưa mượt và giả, đoạn trùm khăn giả, chậu cây tự di chuyển. Chậu cây: hai tranh đầu và cuối vẽ chậu ở hai chỗ khác nhau mà không ai so trước khi chạy. Cách này mới là hướng có triển vọng, chưa phải cách đã xong. Chủ dự án muốn chậm lại, nói rõ mục tiêu trước khi làm tiếp.
   - Còn yếu ở `n-8` tới `n-10` (người làm skill xem qua khung hình; chủ dự án chưa nhận xét ba phim này): tay áo như khúc rời gắn vào thân, bàn tay thành cục vuông, dáng cứng nên chỉ có mặt diễn. So bản cũ và mới: `D:\tmp\so-sanh-nguoi\moi-*.mp4`.
   - Vẽ người là kỹ năng chung cho mọi kiểu hình; Storybook Illustration chỉ là một kiểu hình. Vài câu riêng của sách tranh (chừa trống, ít màu) đã bỏ khỏi `tranh-ve.md`, chưa thêm lại; phim sách tranh nào làm ra yếu thật thì mới xét.
   - Khi nói với chủ dự án thì gọi đúng tên "vẽ người", trả lời ngắn.

Chưa chọn loại phim kế tiếp, bàn với chủ dự án. Bắt đầu bằng bước 1 của "Khi nâng cấp skill" trong [lo-trinh.md](lo-trinh.md): cho agent mới làm thử trước.

**Storytelling Animation, bốn chặng, đã xong** (chủ dự án chốt 2026-12-29). Storybook là cả một kiểu hình, không phải một nhánh của nó; vẽ người chỉ là một phần trong đó.
1. **Khám phá Storybook: xong, chủ dự án duyệt** (2026-12-29). Bốn nhánh trên truyện "Con cò một chân": màu bột, mực với màu nước, in ít màu, sơn. Bốn đoạn chuyển động ở `.agent-work/storybook/dong/out/` (`bot`, `muc`, `in`, `son` .mp4).
   - Còn yếu trong các đoạn ấy: bàn tay ít thấy ngón, cổ cò như cái ống, mặt bé quá nhỏ ở bản in, bản sơn diễn còn ít.
2. **Đưa Storybook vào skill: xong** (2026-12-29).
   - Có gì: một cách làm `references/cach-lam/tranh-ve.md` và bộ công cụ `engine/tranh.js`, chỉ nạp khi film.json có `"libs":["paint"]`. Không đưa nhân vật hay tranh mẫu vào. Bài kiểm: `tests/paint.mjs`.
   - Đã thử: một agent phụ mới, chỉ đọc skill, nhận một câu giao việc (và câu báo rằng không hỏi lại được) làm phim "Cái khăn của cây bàng", 35 giây, có giọng kể: `.agent-work/storybook/thu-agent-moi/out/phim.mp4`. Bà cụ vẫn là một người qua mọi trang và góc nhìn. Chủ dự án xem rồi (2026-12-29): khá ổn, đủ để đi tiếp, có thể nâng cấp thêm sau.
   - Từ chỗ nó vướng, đã sửa trong công cụ: `wash` trong suốt nên không che trắng lớp dưới; trong `every`, `seg`, `win`, `act` tự đúng giờ; `outline` nhận nhóm hình chung viền và nét trong lòng hình; `motion` hiểu kiểu vẽ giữ hình, hết báo oan hàng loạt mà vẫn bắt được vật hiện ra đột ngột. Chưa có agent nào làm phim bằng bản đã sửa này.
   - Chưa biết: agent ấy chỉ chọn màu nước với nét mực. Màu bột, in ít màu, sơn mới chỉ người làm skill dùng. Nó viết cả phim một lượt, bỏ qua bước vẽ thử hai ba khung và làm trọn một đoạn ngắn trước.
   - Chưa thêm công cụ nặn người thành khối (đã dùng ở chặng 1): agent giữ được nhân vật mà không cần nó.
3. **Khám phá Storytelling: xong.** xem phim ngắn hay, làm hai phim có cách kể khác hẳn nhau, sửa tới khi ưng, rút thành mục đích "kể chuyện". Bài học phải đúng cả khi phim không dùng Storybook. Dừng cho xem khi có hình.
   - Hai chuyện đã bàn với chủ dự án (2026-12-29), ở `.agent-work/storytelling/`. `o-nha/` "Con đang ở nhà": hai mẹ con gọi điện nói dối là đang ở nhà, thật ra đang đi thăm nhau; kể bằng lời thoại trái với hình, câu nói dối cuối phim thành thật; màu bột. `con-muoi/` "Con muỗi": không lời, chuyện xảy ra lúc tắt đèn, mỗi lần đèn sáng phòng lại nát hơn; hình kiểu truyện tranh in ba mực, vẫn dùng chất in (`riso`) của phần tranh vẽ.
   - Mỗi phim đã vẽ ba khung lớn (`1-*.jpg`, `2-*.jpg`, `3-*.jpg`). Chủ dự án thấy tạm ổn về chuyện, hỏi về độ đẹp và độ hoàn thiện; đồng ý nâng cấp Storybook ngay trên phim này.
   - Khung hai cánh cửa đã thử vẽ lại thật kĩ (`o-nha-ky/`, so trước sau ở `so-sanh.jpg`): chủ dự án thấy chưa ổn, điểm yếu có lẽ ở **vẽ người**. Gác riêng phần vẽ người và độ hoàn thiện của tranh, chủ dự án sẽ nâng cấp sau. Hai phim giữ mức hình ban đầu.
   - Bản đầu của hai phim (`con-muoi/`, `o-nha-phim/`): chủ dự án thấy ý chuyện ổn nhưng triển khai chưa đạt, chắp vá, máy móc, lời thoại chưa tự nhiên (2026-12-29). Nguyên nhân: phim kể việc xảy ra mà không cho người xem sống cùng nhân vật.
   - Cách làm mới, chủ dự án đồng ý: Claude, Codex và Gemini cùng làm, viết riêng rồi bắt bẻ nhau, xem như khán giả lần đầu; người làm skill kiểm lại từng lời chê và tự quyết. Chủ dự án chỉ xem bản cuối, trừ khi thật sự cần hỏi. Codex nghe được tiếng; Gemini chỉ đáng tin ở phần hình và kịch bản.
   - "Con đang ở nhà" làm lại ở `o-nha-2/` (sửa các tệp `*.js.txt` rồi chạy `ghep.py`): xong sau ba vòng nhận xét, `out/con-dang-o-nha.mp4`, 105 giây (các sửa sau vòng ba chỉ người làm skill soi lại). Chủ dự án xem (2026-12-29): có hồn hơn, nhưng vẫn hơi máy móc, chưa chạm được người xem, vì giọng đọc và cách vẽ người. **Gác cả hai:** vẽ người chủ dự án đã có kế hoạch, giọng đọc chủ dự án sẽ nghiên cứu sau (VieNeu chỉ đọc chứ không diễn, chọn trong nhiều lượt đọc đã gần tới giới hạn). Xong thì làm lại "Con muỗi" theo cùng cách.
   - "Con muỗi" làm lại ở `con-muoi-2/` (chạy `tieng.py` rồi `ghep.py`): xong sau ba vòng nhận xét, `out/con-muoi.mp4`, 65 giây. Vòng cuối Codex 8,5, Gemini 7,5 (vòng đầu 7,3 và 6,5). Mỗi trò vui một cơ chế và trò trước gây ra trò sau; tiếng kèn thay giọng người, vì tiếng rên lấy từ máy đọc nghe như đọc chữ. Sau vòng cuối còn sửa chiếc dép, cú văng khỏi giường và tiếng rè ở giây 53, chưa ai ngoài người làm skill soi lại. Chủ dự án xem (2026-12-29): cũng ổn.
   - Giọng đọc: Gemini TTS bản miễn phí đọc được tiếng Việt, nhận chỉ đạo từng câu và đọc hai vai trong một lượt. Codex nghe so không biết trước: 7 so với 6,5 của giọng cũ; điểm yếu là giọng mẹ chưa thuần Bắc. Mẫu ở `.agent-work/storytelling/agy-giong/`. Chưa đưa vào skill, chờ chủ dự án nghe.
   - Hướng dẫn kể chuyện: **đã bỏ** (2026-12-30, chủ dự án đồng ý), vì thi ở mục 4 không cho thấy nó giúp thêm: agent vốn đã tự kể chuyện được. Bản cuối cất ở `.agent-work/storytelling/ke-chuyen-da-bo.md`. Vài ý dùng cho mọi phim nằm trong `lam-phim.md`, `xem-va-sua.md`, `giong-doc.md`. Bài học: cho agent làm thử trước rồi mới dạy, đã thành bước 1 của "Khi nâng cấp skill".
   - Lỗi engine lộ ra khi làm, đã sửa kèm bài kiểm: `snd('file')` ngắn bị vào dần nên mất cú chạm, bị lờ `rate`, bị gộp mất hai tai; tệp nền ngắn hơn đoạn cần phát không tự lặp nên phim im bặt mà máy không báo.
   - Theo người làm skill (chủ dự án chưa xác nhận, chưa ghi vào skill), những thứ có ích ở lần thử ấy: ánh sáng có chỗ chiếu, chỗ chừa và nói cùng ý với chuyện; mỗi khối có màu thật, bóng ngả màu khác và viền đón nắng; nóng lạnh đối nhau; tay hai người đều đang làm việc; vân cọ rõ ở nền, gần như trơn trên người; chi tiết dồn ở mặt, tay, đồ vật chính.
4. **Thi:** agent mới làm phim từ một truyện khác, chỉ bằng skill; chấm theo bảy tiêu chí.
   - Lượt đầu (2026-12-29), hai agent mới, cùng một câu "con mèo hoang và ông bảo vệ trường học", ở `.agent-work/storytelling/thi/`. `a/` skill cũ: "Trễ một phút", có giọng kể. `b/` skill có `ke-chuyen.md`: "Bảy giờ đúng", không lời. Codex và Gemini chấm giấu tên bốn lượt (`cham/`): ba lượt chọn phim của skill cũ, một lượt chọn phim của skill mới, trung bình khoảng 7,9 và 7,3. Mỗi bên mới một phim, lại khác nhau ở chỗ có giọng kể, nên chưa kết luận được bản mới tệ hơn, nhưng cũng không có bằng chứng nó giúp thêm.
   - Lỗi có thật ở cả hai phim, thuộc về skill: `thu/chim-san` chỉ dài 12 giây nên lặp lộ; không có tiếng trống, tiếng trẻ con; `check` in SẠCH dù chưa kiểm hình nào. Đã sửa (2026-12-30): `check` báo CHƯA KIỂM HÌNH và nói đoạn nào, `audio` báo LẶP LỘ, tiếng nền dài qua cảnh sau thì phát tiếp thay vì quay lại từ đầu. Kho tiếng có thêm vườn chim 50 giây (thay bản 12 giây), sân trường, đêm côn trùng, người ngáy, bước chân năm chất nền, trống lớn, trống con; Codex nghe không biết trước vẫn nhận ra từng nơi. Cả hai agent đều tự dựng khớp người, tay hay che mặt hoặc gập sai. Người chấm cũng chê ở cả hai phim: đám đông nhân bản, đoạn chờ quá dài.
5. **Thử lại bằng agent sạch** (2026-12-30), chạy ở thư mục riêng ngoài repo, một câu giao việc về chiếc ô bị quên trên xe buýt. Agent hỏi trước rồi làm cả ba hướng nó nêu, khoảng 20 phút: `D:\tmp\chiec-o\phim\` (`ngay-nang`, `mot-ghe`, `that-lac`). Chủ dự án chưa đánh giá, vì lúc đó skill còn lái phong cách.
   - Chủ dự án nghi skill lái mọi phim kể chuyện về tranh vẽ tay, và đúng vậy: bảng ở `SKILL.md` tả sẵn vẻ đẹp "như sách tranh". Chỉ cho agent nêu hướng: 9 trên 9 agent dùng bản cũ chọn sách tranh (hai đề tài), 0 trên 5 khi bỏ hẳn phần ấy, nhưng khi đó chúng chỉ nói "phim 2D".
   - Đã sửa dòng trong bảng cho trung tính, và `y-tuong.md` coi kiểu hình là một phần của ý. 10 agent mới trên hai đề tài: không ai mặc định sách tranh, hầu hết hướng có kiểu hình riêng; hướng được chọn chia đều giữa mảng phẳng và nét vẽ tay. 3D mới được nêu một lần. Chưa có agent nào làm trọn phim bằng bản đã sửa này.
   - Dò tiếp cả skill xem còn lái ở đâu (2026-12-30): 8 agent mới, 8 đề tài (giải thích, lịch sử, logo, quảng cáo app, số liệu), mỗi agent vẽ thử 3 khung bằng bản đã sửa, ở `D:\tmp\q-1` tới `q-8`. Tám phim ra tám vẻ khác nhau, lấy từ đề tài; không phim nào giống mẫu nền tối, quầng sáng có sẵn. Chưa thử: phim giao diện, lời hát, MV. Để ý: ba phim có giọng đều đang để giọng Hải Đăng sẵn trong mẫu, dù mới là nháp; 3D chỉ một phim dùng.

Khám phá thì mở rộng, chỉ lọc khi ghi vào skill. Bí thì đổi cách làm trước khi bỏ; hai lượt không khá hơn thì báo chủ dự án.

**Tạm gác riêng kiểu vẽ theo hai ảnh mẫu của chủ dự án** (2026-12-29), vốn là phần bàn thêm ngoài lề. Đã thử: nhánh thứ năm của chuyện con cò, vẽ bằng nét (`net/`, hơi rợn, thiếu gu), chuyện chờ mẹ tám khung phác rồi ba khung vẽ kỹ (`cho/`, không ổn lắm); đều ở `.agent-work/storybook/`. Vẽ kỹ thêm chi tiết không tự làm hình có gu. Bài học còn dùng được cho mọi nhánh: chốt nhân vật đang làm gì và góc máy kể gì trước khi lo chất liệu; gộp cả chi thành một hình rồi mới viền; bóng theo một hướng nắng.

Cách làm một vòng thi, dùng cho mọi loại phim:
- Chọn một phim thật chủ dự án muốn có. Thiếu kiểu vẽ nào thì chốt kiểu đó trên vài khung trước.
- Agent mới làm phim, chủ dự án trao đổi thẳng với nó. Người làm skill không nhắn, không gợi ý.
- Ưng thì xong, không thêm gì vào skill. Chưa ưng thì sửa chính phim đó cho tới khi ưng, rồi so bản đầu với bản cuối: gu riêng của phim ở lại phim, chỗ phim khác cũng sẽ vấp thì vào skill, ghi một lần.
- Đã sửa skill thì một agent mới khác làm một phim đề tài khác hẳn để thử lại.
- Hai lượt không khá hơn thì dừng, báo chủ dự án, đổi cách hoặc gác lại.

Skill viết lại từ đầu (2026-12-29), đã thử đạt bằng MV:
- Ba phần: nền, cách làm, mục đích; cách đặt kiến thức ghi ở [lo-trinh.md](lo-trinh.md). Khoảng 82 nghìn ký tự, trước là 143 nghìn. Bản cũ để so: `.agent-work/skill-ban-28-12/`.
- Phim thử: bài "OK" của Binz (có bản quyền, bài hát và phim chỉ để trên máy), ở `D:\tmp\ok-binz\phim\`: `ok-1-thung-lung`, `ok-2-tin-nhan`, `ok-3-hom-qua`. Agent chỉ nhận một câu giao việc, đưa ba hướng, cho xem khung cả ba rồi mới làm; chủ dự án muốn cả ba và không yêu cầu sửa gì. Skill không phải sửa thêm.
- Mới thử với một bài hát. Các cách làm và mục đích khác chưa qua phim nào kể từ lần viết lại.
- Phim Music Video đã duyệt trước đó (2026-12-28), ở `.agent-work/music-video/`: `cat/`, `hai-muc/`, `xe/`. Không đạt, làm bằng hướng dẫn cũ: `thu-agent-moi/` ("Thềm nhà") và `.agent-work/mv-tet/` ("Cái bát úp"): hình chắp vá, không bàn hướng trước.

Chốt cùng chủ dự án:
- MV là một mục đích, không phải một kiểu phim. Kiểu nào cũng làm được MV, ví dụ phim "Một ngày" kể bằng một hình tròn.
- Cốt truyện và ý nghĩa là chuyện gu, mỗi bài một khác: không lấy đó để chấm agent hay skill. Agent bàn với người dùng trước khi làm.
- Không ghi trong skill rằng nó mạnh hay yếu ở đâu. Không mặc định 2D.
- Độ mạnh của nhịp là lựa chọn của người dùng.
- Hình trông tạm bợ ở hai phim Tết là vì PADStudio chưa có gì cho kiểu tranh cảnh vật, sinh hoạt như vậy. Để phát triển sau, chưa bàn tới, và không nhắc trong skill (2026-12-29).
- Thử skill thì giao việc bằng một câu như người dùng thật, ở một phiên và thư mục riêng, không kèm ghi nhớ hay gu của chủ dự án.

Lyric Video đã xong, ghi lại để dùng cho Music Video:
- Phần 1, chủ dự án đã duyệt: `keo/out/crazy-glue.mp4` ("Crazy Glue" của Josh Woodward, CC BY) và `kinh/out/thuong-thi-thoi.mp4` (bài Việt chủ dự án đưa, có bản quyền: bài hát, lời, phim chỉ để trên máy), đều ở `.agent-work/lyric-video/`.
- Phần 2, xong: hướng dẫn `references/cach-lam/loi-hat.md`; lệnh `lyrics` (kiểm lời gốc có đúng bài không, dò giây từng chữ, trang nghe thử có thanh kéo sớm trễ); `sung()` và `word()` trong phim; `check` xét từng chữ đúng lúc được hát; ghép hai đoạn của một bài không còn nhảy to nhỏ. Bài kiểm: `tests/lyrics.mjs`. Đã thử với lời sai bài: máy báo KHÔNG KHỚP.
- Phần 3, đã duyệt: một agent mới làm trọn phim cho bài rap Việt "Buông Hàng" (có bản quyền, chỉ để trên máy) bằng hướng dẫn: `thu-agent-moi/phim/out/phim.mp4`. Agent không sửa gì trong repo. Sau đó người làm skill sửa ba lỗi hình trong phim: chữ đen chìm trên nền xanh đậm, bóng người lộn ngược, người đi bị mép khung cắt.
- Từ chỗ agent vướng, đã sửa trong skill: báo lời thiếu và lời ngân rõ hơn, `song --join` tìm chỗ nối nhạc, `check` xét được chữ vẽ qua canvas phụ (lần đầu đặt ngưỡng tương phản 1,5 quá lỏng nên báo sạch khi chữ đang chìm, nay 2,2 như chữ thường), `check --from --to`, `shots --big --out`, báo trùng tên hàm, mẫu `new --lyrics`.
- Cả bài có thể lệch sớm hay trễ, mỗi bài một khác. Đã thử hai cách để máy tự đo (so với lúc tiếng hát vào; cho nghe chậm lại) và đều không tin được, nên con số này do tai người quyết định.
- Ngưỡng 2,2 đã thử trên phim kính mờ đã duyệt (bản khai `word`): sạch, không báo oan. Còn báo oan ở phim keo: máy chỉ so sáng tối nên chữ khác màu nhưng gần độ sáng với nền bị coi là khó đọc.
- Chưa thử: tiếng Nhật, Trung, Thái; rap rất nhanh; bài hát bè hai người.
- Chủ dự án không dùng nhạc AI. Kho mở hầu như không có bài Việt do người thật hát với giấy phép rõ ràng.

Music Visualization đã xong, ghi lại để dùng cho hai loại sau:
- Phần 1, xong: hai phim thử đã duyệt, đều ở `.agent-work/music-viz/`. "Kẻ chạy trốn" (3D, tối, nhạc drill "Fugitive" của Beat Mekanik, CC BY 4.0): `fugitive/out/ke-chay-tron-2.mp4`. "Valse dưới mưa" (2D, sáng, piano không trống, Chopin Op. 64 No. 2, CC0): `valse-2/out/valse-may-linh-hoat.mp4`, duyệt ở bản năm.
- Phần 2, xong: `references/cach-lam/theo-nhac.md`; bộ nghe từng nốt mới `scripts/nghe-not.mjs` (tải 2 MB lần đầu, thay hẳn bộ cũ); `motion` đo hình có đáp lại nhạc không, `follow` để phim khai tiếng nó bám.
- Cách lọc bài học: đo lại cả bảy bản đã làm rồi so với lời nhận xét. Chỉ phép đo "hình đổi đúng lúc tiếng vang" xếp đúng thứ tự: tính theo từng tiếng chính hoặc từng đoạn, chỗ yếu nhất của các bản valse bị chê là 1-10%, bản valse được duyệt 29%, phim đầu 25%. Mới chỉ dựa trên hai phim, và tiếng trống đẩy sóng lan dần có đoạn chỉ 8-17% dù phim được duyệt, nên con số chỉ dùng để tìm chỗ đáng nghi, không để chấm phim. **Đã bỏ vì sai:** "bao nhiêu phần khung phản ứng" (bản bị chê lại cao nhất), "dải nổi phải mạnh hơn dải chìm ở mọi đoạn" (bản được duyệt không như vậy), "cấm mọi thứ không phải nốt nhạc" và "đừng sắp sẵn góc máy" (phim đầu có cả hai mà vẫn được duyệt).
- Bộ nghe nốt trên bản Chopin thật: đúng 85% số nốt báo ra, bắt được 82% số nốt, 97% những lúc có tiếng (bộ cũ: 53, 68, 86). Với dàn nhiều nhạc cụ thì phím sai nhiều hơn, giờ vẫn đúng. Dựng lại phim valse chỉ bằng bộ nghe này, không cần bản nhạc in: `thu-not/out/tai-moi.mp4`.
- Phần 3, xong, đã duyệt: "Tòa tháp swing" (3D, nhạc "Hot Swing" của Kevin MacLeod, CC BY 4.0): `thu-agent-moi/out/thu-agent-moi.mp4`. Agent không sửa gì trong repo. Từ chỗ nó vướng, đã sửa: ban nhạc nhiều nhạc cụ thì dùng cả `hits` và `notes`, chia theo âm vực; mẫu `new --music`; cảnh báo chưa chắc phách 1 nhạy hơn (nhạc swing từng bị đếm lệch một phách mà không báo); `motion` không còn báo đổi vọt ở đúng lúc tiếng đã khai vang lên; `still` để tắt đung đưa của `g.look`; chỗ tìm nhạc miễn phí và lời ghi công; giới hạn chớp sáng. Đã thử tách nhạc cụ theo trái phải: không được, gần như mọi nốt đều nằm giữa.
- Còn thiếu: nhạc nhịp ba vẫn bị đếm theo ô bốn phách.

Cách làm đã chạy tốt với UI/UX Animation, chia ba phần vừa phải, xong mỗi phần thì dừng cho chủ dự án xem:
1. Làm một hai phim thử thật khác nhau, chủ dự án nhận xét.
2. Rút bài học đúng cho mọi phim thử, viết hướng dẫn và công cụ vào skill.
3. Một agent mới làm phim chỉ bằng hướng dẫn, sửa chỗ nó vướng, chủ dự án duyệt theo bảy tiêu chí, rồi gộp vào bản chính.

Còn để ngỏ từ UI/UX Animation: phim Squoosh làm trước khi có `piece`, `compare`, `new --ui`, nên các công cụ này chưa qua một phim trọn vẹn. Khi làm Software Demo hay phim giao diện khác thì xem chúng có đủ không.

Với loại nào cũng vậy:
1. Đọc lại từ đầu `SKILL.md` và phần nền trước khi vẽ, đừng làm theo trí nhớ.
2. Đưa vài khung tĩnh lớn cho chủ dự án duyệt hình trước, rồi mới làm chuyển động, dựng và tiếng.
3. Rút ra cách làm chung rồi mới ghi vào skill.

## Đã quyết
- 2026-12-27: chốt đích và lộ trình.
- 2026-12-27: làm xong phần nào thì đưa lên GitHub phần đó, qua pull request và kiểm tra tự động. Ra phiên bản mới thì hỏi chủ dự án trước.
- 2026-12-27: chốt ba phần của nền và thứ tự ở trên. Chưa thêm cảnh và khối dựng sẵn: 60 phim thật hầu như không dùng tới, agent tự vẽ.
- 2026-12-27: vòng đầu tiên là phim nhân vật.
- 2026-12-27: chủ dự án xem phim thử nhân vật 2D và 3D, diễn xuất và chuyển động đạt.
- 2026-12-27: làm phong cách hình trước đồ hoạ chuyển động. Loại phim, 2D hay 3D, và phong cách là ba lựa chọn tách rời, ghép tự do.
- 2026-12-27: phần nền còn thiếu hình, đạo diễn, dựng; bổ sung cả ba trong một lần, không chia nhỏ.
- 2026-12-27: chủ dự án duyệt hình và đạo diễn của bốn phim nền; dựng chưa đủ mượt. Nguyên nhân: cú nào cũng chậm dần rồi dừng nên mỗi điểm cắt bị khựng.
- 2026-12-27: chủ dự án duyệt cả ba phần hình, đạo diễn, dựng qua bốn phim ngắn, sau hai lần sửa dựng. Bài học nay nằm ở `references/nen/lam-phim.md`.
- 2026-12-27: đưa vào skill cách làm (hướng dẫn, công cụ, bài thử), không đưa bốn phim mẫu.
- 2026-12-27: mỗi loại phim phải đủ bảy yếu tố mới coi là xong; kiến thức chia ba mức: nền, dùng chung, riêng. Ghi ở lo-trinh.md.
- 2026-12-27: chủ dự án đồng ý cho một agent mới làm thử phim nhân vật chỉ bằng hướng dẫn.
- 2026-12-27: dừng phim nhân vật, gỡ hướng dẫn, `g.actor`, bộ tải KayKit và bài thử của nó để không ảnh hưởng loại phim khác. Giữ các hàm dùng chung (`act bend steps blink talk`), tiếng con vật và `pitch`. Bản trước khi gỡ nằm ở commit `adb5fe8`.
- 2026-12-28: chọn UI/UX Animation rồi Software Demo, làm từng cái. Khi nói về thể loại thì dùng tên gốc trong danh sách khả năng.
- 2026-12-28: chủ dự án thấy cả ba kiểu của phim Toa đều đạt mức, không cần chọn một. Skill nhận bài học và kĩ năng, không nhận mẫu.
- 2026-12-28: chủ dự án duyệt phim "Lò Gốm" cả bốn mặt: hiểu, nhịp, đẹp, nhạc nền.
- 2026-12-28: chủ dự án duyệt phim Squoosh do một agent mới làm chỉ bằng hướng dẫn, đủ bảy tiêu chí. UI/UX Animation coi là xong.
- 2026-12-28: chủ dự án chưa muốn làm Software Demo, chuyển sang loại khác ở cuộc trò chuyện mới.
- 2026-12-28: chọn Music Visualization, Lyric Video, Music Video, làm từng cái theo thứ tự đó. Chủ đề và phong cách hình do từng phim tự chọn theo bài nhạc và ý người dùng; skill chỉ giữ cách làm.
- 2026-12-28: chủ dự án duyệt phim "Tòa tháp swing" do một agent mới làm chỉ bằng hướng dẫn. Music Visualization coi là xong.
- 2026-12-28: chủ dự án duyệt phim "Buông Hàng" do một agent mới làm bằng hướng dẫn. Lyric Video coi là xong.
- 2026-12-28: chủ dự án đồng ý sắp xếp lại skill cho bài bản trước khi làm Music Video; gộp phần 2 và phần 3 của mỗi loại phim thành một lượt.
- 2026-12-28: chủ dự án duyệt ba phim thử sau khi sắp xếp lại skill.
- 2026-12-28: PADStudio là viết tắt của Precise Animated Demonstration Studio. README có hình động của nhiều loại phim; chỉ dùng phim có nhạc được phép dùng công khai.
- 2026-12-28: chủ dự án duyệt ba phim thử Music Video (cát, hai màu mực, chuyến xe đêm).
- 2026-12-29: chủ dự án đồng ý lộ trình: viết lại skill theo ba phần, thử bằng một MV có bàn hướng trước, rồi đi tiếp các loại khác. Phần nào nên giữ hay bỏ thì người làm skill tự quyết, không trình duyệt từng thứ.
- 2026-12-29: chủ dự án duyệt ba phim cho bài "OK" do một agent mới làm bằng skill viết lại. Music Video coi là xong.
- 2026-12-29: chọn Storytelling Animation, phát triển Storybook Illustration đi cùng, làm nhiều nhánh một lúc. Xây cái mới, không chỉ bám vào thứ skill đã có.
- 2026-12-29: tạm gác kiểu vẽ theo hai ảnh mẫu; Storybook và Storytelling vẫn làm tiếp.
- 2026-12-29: chủ dự án duyệt bốn nhánh Storybook và cho làm chặng 2. Trước khi thêm gì vào skill thì hỏi: thiếu nó agent có làm sai không, đúng cho nhiều phim hay một phim, đã có chỗ nào nói chưa (có thì sửa chỗ đó). Công cụ làm vướng thì sửa công cụ trước, đừng thêm lời dặn.

## Đang chờ chủ dự án
Chọn loại phim kế tiếp. Khi nào tiện thì nghe thử giọng Gemini TTS.

## Đã xong
- Phần 1: lệnh `motion` tìm chỗ nhảy, nháy và ghép dải khung liền nhau cho agent xem; `check` không còn báo nhầm cảnh tối giản là khung trống; `tests/old-films.mjs` so phim cũ trước và sau khi sửa bộ máy.
  - Còn thiếu: vật tự vẽ đè lên nhau vẫn phải khai bằng `mark` thì `check` mới biết; chuyển động gượng, thiếu sức nặng thì agent phải tự nhìn dải ảnh.
- Phần 2: `noi-dung.md` dùng cho mọi loại phim, có bước chọn thứ dẫn dắt; `giai-thich.md` là chuyên môn đầu tiên được tách riêng. Phim không lời viết bằng các đoạn `{id, dur}`. Hình bám phách nhạc bằng `beatAt`, `beatNow`, `pulse`. `check` không còn báo nhầm khi trình duyệt làm tròn màu.
  - Chưa thử: agent chưa quen skill đọc hướng dẫn mới rồi tự làm phim nhân vật, logo, dữ liệu. Các vòng sau sẽ thử bằng phim thật.
- Phần 3: chuyên môn nằm ở `references/chuyen-mon/`, có bảng chỉ mục trong `SKILL.md`. Lệnh `font` tải phông Google Fonts vào phim; `"libs"` trong film.json nạp thư viện (rough, d3-array, d3-geo, topojson) hoặc tệp `.js` riêng của phim. Đã dựng lại hai mẫu phấn bảng và bản đồ bằng cách này, giống mẫu gốc.
  - Để dành cho vòng có bản đồ: dữ liệu thế giới có sẵn trên mạng không xếp Hoàng Sa, Trường Sa vào Việt Nam, phải sửa trước khi đưa vào skill.
- Còn lại từ vòng nhân vật, dùng cho mọi phim: `act` (trạng thái luôn nối liền), `bend`, `steps`, `blink`, `talk`, ghi ở mục 1 của `engine.md`; nhạc kéo quá cuối phim không còn làm phách của hình lệch với tiếng.
  - Mẫu của `new` luôn có lời đọc, phim không lời phải tự thay.
- Nền, hình và đạo diễn và dựng: làm bốn phim thật trước rồi mới viết hướng dẫn. Lõi 3D có thêm nhoè ống kính (`g.lens`, `render({lens})`), 2D và 3D có máy quay lướt liền (`glide`, `flow`), giữ bằng `tests/lens.mjs`. Lỗi hay gặp nhất khi làm: ảnh ghép nhỏ giấu lỗi, phải soi khung lớn.
- Âm thanh, bổ sung khi làm phim nhân vật: nhóm tiếng con vật `thu/` có sẵn trong skill, và `pitch` để nâng hay hạ giọng cho hợp nhân vật. Chủ dự án chưa duyệt riêng phần âm thanh.
