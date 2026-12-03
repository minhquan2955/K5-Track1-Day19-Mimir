# Case 6 — Meeting notes: Biên bản và chia việc tự động · Ngày 19

Nhóm Mimir · [Danh sách thành viên](TEAM.md) · [Checklist](TODO.md) · Đầu vào ngày 17: [K5-Track1-Day17-Mimir](https://github.com/minhquan2955/K5-Track1-Day17-Mimir) ([Insight Summary](https://github.com/minhquan2955/K5-Track1-Day17-Mimir/blob/main/insight-summary.md))

## Chặng 1 — Khoá giả thuyết từ Insight Summary

### 1. Đọc lại Insight Summary ngày 17

| Insight ngày 17 | Bằng chứng nguyên văn |
| --- | --- |
| **1.** Việc có thể được nhắc trong họp mà không ai thật sự nhận; lời hỏi chung "ai rảnh làm" kết thúc buổi họp mà không chốt người. | *"cả nhóm đều ừ ừ nhưng mà thực chất là không có ai nhận"* (lượt Bình) |
| **2.** Khi cam kết nhận việc được đưa ra sau họp trong nhóm chat, người theo dõi khó tìm lại nó lúc cần và phải nhắn riêng để hỏi. | *"tin nhắn khá là trôi. Thế mình chưa biết là bạn nào nhận, cuối cùng phải mò và phải nhắn riêng với bạn đó"* (lượt Bình) |
| **3.** Khi không rõ ai nhận và bao giờ giao, phần việc phụ thuộc bị dừng lại và cả nhóm nộp muộn. | *"Phải dừng gần một ngày để chờ. Rốt cuộc là nộp bản nháp cho thầy muộn hơn dự kiến một ngày"* (lượt Bình) |

Phiếu của Bình ghi hai thời điểm khác nhau trên cùng một đầu việc (sơ đồ Use Case): lúc tan họp chưa có ai nhận; sáng hôm sau mới có người nhận qua Zalo; khoảng hai hôm sau, khi cần sơ đồ để viết tiếp đặc tả, người theo dõi mở Doc thấy trống và phải dò lại chat để tìm người nhận.

**Insight nào là điểm tựa cho prototype hôm nay?** Insight 2, đặt trên nền Insight 1. Prototype đặt người dùng vào đúng khoảnh khắc trong câu chuyện của Bình: cần một phần việc để làm tiếp, phải xác định ai đã nhận và hạn bàn giao, trong khi thông tin nằm rải rác ở biên bản và nhóm chat, và có việc thực ra chưa ai nhận.

**Ẩn số nào nhóm muốn buổi thử prototype trả lời?**
- Người dùng có phân biệt được việc **chưa có người nhận** với việc **đã có người nhận nhưng khó tìm lại thông tin** không?
- Người theo dõi có tin bảng việc do AI cập nhật từ biên bản và chat không, hay vẫn quay lại hỏi trực tiếp từng người?

### 2. Khoá Hypothesis Problem

> Khi **cần một phần việc đã được chia trong buổi họp online để làm tiếp phần của mình**, **người theo dõi tiến độ sau họp (nhóm trưởng hoặc nhóm phó của nhóm sinh viên)** gặp khó khi **xác định ai đã nhận phần đó và hẹn giao lúc nào** bởi vì **trong họp việc chỉ được nhắc chung mà không chốt người, còn cam kết nhận việc về sau lại nằm rải rác trong nhóm chat và bị trôi**, dẫn đến **phải mò lại tin nhắn cũ, nhắn riêng từng người, phần việc phụ thuộc bị dừng chờ và nhóm nộp bài muộn**.

| Thành tố | Nội dung |
| --- | --- |
| Situation | Vài ngày sau buổi họp online chia việc, người theo dõi cần một phần việc để làm tiếp |
| User | Người theo dõi tiến độ sau họp (nhóm trưởng / nhóm phó) |
| Job | Xác định ai đã nhận phần việc đó và hẹn giao lúc nào |
| Barrier | Việc được nhắc chung mà không chốt người trong họp; cam kết nhận việc sau họp nằm trong chat bị trôi |
| Consequence | Mò tin cũ, nhắn riêng, phần việc phụ thuộc dừng chờ, nộp muộn |

**Bằng chứng từ ngày 17 ủng hộ giả thuyết này:** cả ba insight trên, đều đến từ lượt phỏng vấn của Bình ([phiếu ghi chép](https://github.com/minhquan2955/K5-Track1-Day17-Mimir/blob/main/interview/2A202603709-notes.md)).

**Giới hạn của bằng chứng:** Insight Summary ngày 17 kết luận giả thuyết **chưa đủ bằng chứng**. Chỉ 1/3 lượt phỏng vấn chạm tới khâu theo dõi người nhận việc. Lượt của Quân nói về việc biến lời dặn thành đầu việc; lượt của Ba có người tham gia nghiêng về không đúng tiêu chí tuyển. Hai phiếu này chưa ghi nhận một lần chậm bàn giao cụ thể. Nhóm dùng giả thuyết này làm điểm xuất phát cho prototype, không coi là đã được chứng minh.

**Ẩn số then chốt chưa được chứng minh:**
- Chỗ tắc chính là lúc chốt người nhận trong họp (giả thuyết B) hay lúc tìm lại cam kết sau họp (giả thuyết A)? Buổi thử kiểm tra người dùng có tách được hai trường hợp này không, nhưng không trả lời dứt điểm câu hỏi về tần suất.
- Người theo dõi có tin bảng việc do AI cập nhật không, và có phát hiện được khi AI hiểu sai một tin nhắn mơ hồ thành lời nhận việc không?

**🚪 Gate 1:** Phát biểu đủ 5 thành tố · có bằng chứng từ Insight Summary ngày 17 · có ẩn số cần buổi thử trả lời.

## Chặng 2 — Lựa chọn ba Solution Options đối lập

### 1. Mở lại Solution Parking Lot ngày 17

| # | Hướng giải quyết (ngày 17) | AI / Không AI | Dùng cho |
| --- | --- | --- | --- |
| 1 | Dành phút cuối buổi họp để từng người nhắc lại phần mình nhận. | Không AI | Không dùng: nằm ở trong họp, còn nhiệm vụ thử diễn ra sau họp |
| 2 | Ghim một tin nhắn ghi đầu việc, người nhận và hạn bàn giao. | Không AI | Gốc của A (bảng việc do người dùng tự cập nhật) |
| 3 | Để người nhận tự kéo thẻ việc về tên mình trên bảng chung. | Không AI | Gốc của A (bảng việc chung) |
| 4 | Từ bản chép lời, soạn danh sách việc và trích câu nói tương ứng để thành viên kiểm tra. | AI | Gốc của B |
| 5 | Đánh dấu những việc đã bàn mà chưa nghe ai nhận để người chủ trì hỏi lại trước khi kết thúc. | AI | Dùng trong B và C (gắn cờ "chưa ai nhận") |

Parking Lot có hướng người dùng làm chủ (2, 3) và hướng AI đề xuất (4, 5), nhưng thiếu một hướng AI tự cập nhật. Nhóm bổ sung hướng C: AI tự cập nhật những mục có bằng chứng rõ, chuyển những mục mơ hồ cho người dùng, và cho phép hoàn tác.

### 2. Comparison Contract

#### 🔒 Giữ nguyên ở cả 3 option (70% invariants)

| Thành phần | Quyết định chung cho A / B / C |
| --- | --- |
| Target User | Nhóm phó của một nhóm sinh viên 5 người, là người theo dõi tiến độ và ghép bài sau buổi họp. |
| Situation | Hai ngày trước, nhóm họp online trên Google Meet khoảng 40 phút để chia việc bài tập môn Phân tích Thiết kế Hệ thống, chuẩn bị báo cáo trước lớp tuần sau; nhóm trưởng tắt máy vội. Hôm nay nhóm phó đã viết được nửa phần đặc tả và cần sơ đồ Use Case để viết tiếp. |
| Task | *"Bạn cần sơ đồ Use Case để viết tiếp đặc tả. Hãy xác định ai đã nhận việc và hạn bàn giao. Nếu thông tin chưa được chốt, hãy ghi lại trạng thái hiện tại."* Kết quả được ghi vào bảng việc của nhóm. |
| Desired Outcome | Bảng việc của nhóm cho biết đúng trạng thái từng đầu việc: ai nhận, hạn khi nào, hoặc ghi rõ "chưa ai nhận" / "hạn chưa rõ"; người theo dõi biết cần hỏi ai về sơ đồ Use Case mà không phải nhắn hỏi cả nhóm. |
| Content / Data Fixture | Cùng một bộ dữ liệu giả lập, dựng theo câu chuyện thật của lượt Bình: **(1)** biên bản buổi họp trên Google Doc; **(2)** khoảng 30–40 tin nhắn nhóm Zalo trong hai ngày sau họp, xen lẫn tin không liên quan; **(3)** bảng việc của nhóm ở trạng thái cũ, chỉ có tên đầu việc. Dữ liệu có 5 đầu việc: Chương 1 Giới thiệu (nhận trong họp, hạn rõ) · **Sơ đồ Use Case** (trong họp chỉ có *"phần này ai rảnh làm nhé"*; sáng hôm sau một bạn nhận qua Zalo, hạn nói mơ hồ) · Đặc tả Use Case (nhóm phó tự nhận) · Slide thuyết trình (nhận trong họp, hạn "cuối tuần") · Sơ đồ lớp (được nhắc trong họp, không ai nhận ở đâu cả). Có một tin nhắn bẫy *"để mình xem đã"* để kiểm tra việc phân biệt lời nhận việc với lời nói chưa cam kết. Phản hồi của AI ở B và C được viết sẵn từ chính bộ dữ liệu này. |

#### 🔀 Khác nhau giữa A / B / C (30% variables)

| Tiêu chí | Option A — Người tự đối chiếu, AI tìm kiếm | Option B — AI đề xuất kèm nguồn, người duyệt | Option C — AI tự cập nhật, chuyển mục mơ hồ cho người |
| --- | --- | --- | --- |
| Phụ trách | Nguyễn Minh Quân — 2A202603510 | Đỗ Thị Thanh Bình — 2A202603709 | Nguyễn Văn Ba — 2A202603489 |
| Solution Mechanism | Người theo dõi tự đối chiếu biên bản và chat rồi tự cập nhật bảng việc. AI chỉ là ô tìm kiếm: trả về các đoạn biên bản và tin nhắn khớp từ khoá, xếp theo thời gian, không suy luận ai nhận. | AI đọc biên bản và chat, đề xuất người nhận, hạn và trạng thái cho từng đầu việc, mỗi đề xuất kèm tin nhắn hoặc đoạn biên bản làm nguồn. Người theo dõi chấp nhận, sửa hoặc bỏ từng đề xuất; bảng việc chỉ đổi khi người dùng duyệt. | AI tự cập nhật bảng việc với những mục có bằng chứng rõ (có lời nhận việc trực tiếp và hạn cụ thể). Những mục mơ hồ (chưa ai nhận, hạn chưa rõ, lời nói chưa cam kết) được đưa vào hàng chờ "Cần bạn xử lý". Mỗi thay đổi AI tự làm đều có nhật ký và nút hoàn tác. |
| User Action | Gõ từ khoá, đọc kết quả, tự kết luận và tự điền người nhận, hạn, trạng thái vào bảng. | Rà từng đề xuất, mở nguồn khi cần, chấp nhận / sửa / bỏ. | Mở bảng đã được cập nhật, xử lý hàng chờ mục mơ hồ, xem nhật ký và hoàn tác khi thấy AI cập nhật sai. |
| AI Action | Tìm và hiển thị đoạn văn bản khớp từ khoá. Không đề xuất, không ghi vào bảng. | Trích người nhận, hạn, trạng thái; gắn nguồn; gắn cờ "chưa ai nhận" / "hạn chưa rõ". Không ghi vào bảng khi chưa được duyệt. | Tự ghi vào bảng các mục rõ; phân loại và chuyển mục mơ hồ cho người dùng; ghi nhật ký thay đổi. |
| Trigger | Người dùng gõ tìm kiếm. | Người dùng mở bảng việc và bấm "Đề xuất cập nhật". | AI tự chạy khi có tin nhắn mới trong nhóm chat; người dùng mở bảng là thấy kết quả. |
| Primary Trade-off | Người theo dõi kiểm soát hoàn toàn và tự hiểu từng kết luận, đổi lại tốn công đọc nhiều nhất, dễ bỏ sót tin nhắn đã trôi. | Nhanh hơn A, có nguồn để kiểm tra, quyền quyết định vẫn ở người theo dõi; đổi lại phải duyệt từng dòng và có nguy cơ chấp nhận hàng loạt mà không đọc nguồn. | Ít công nhất: các mục rõ đã sẵn, người theo dõi chỉ xử lý mục mơ hồ; đổi lại bảng có thể đã bị ghi sai trước khi ai kiểm tra, và người dùng phải tin vào ranh giới "rõ / mơ hồ" do AI tự đặt. |

Vị trí trên phổ tự trị: **A** — In-line Copilot / User-led · **B** — Co-creation (AI đề xuất, người duyệt) · **C** — Autonomous Agent (AI tự thực thi phần chắc chắn, người giám sát và xử lý ngoại lệ).

### 3. Distance Check

- **Option A khác Option B ở chỗ:** ở A, người theo dõi tự đọc nguồn và tự kết luận ai nhận việc, AI chỉ giúp tìm ra đoạn văn bản; ở B, AI đưa ra kết luận kèm nguồn, người theo dõi chuyển sang vai trò kiểm tra và quyết định chấp nhận hay không.
- **Option B khác Option C ở chỗ:** ở B, không có thay đổi nào vào bảng việc khi người theo dõi chưa duyệt; ở C, AI tự ghi những mục nó cho là rõ, người theo dõi chỉ quyết định với mục mơ hồ và sửa sai sau khi AI đã ghi bằng hoàn tác.
- **Option A khác Option C ở chỗ:** ở A, mọi cập nhật trên bảng việc đều do người theo dõi tự tay làm sau khi tự đọc nguồn; ở C, phần lớn cập nhật do AI làm mà người theo dõi không cần đọc nguồn, và AI là bên quyết định mục nào đủ rõ để tự ghi.

**🚪 Gate 2:** Cả ba phục vụ cùng nhóm phó, cùng nhiệm vụ xác định người nhận và hạn giao sơ đồ Use Case, cùng đích đến (bảng việc phản ánh đúng trạng thái). Ba option khác nhau ở **ai kết luận ai đã nhận việc** và **ai được ghi vào bảng việc** (người theo dõi / AI đề xuất, người duyệt / AI tự ghi phần rõ, người xử lý phần mơ hồ), không khác nhau ở màu sắc hay câu chữ.

## Chặng 3 — Human–AI Design Pass

**Điểm tương tác then chốt:** khoảnh khắc người nhận và hạn của từng đầu việc được ghi vào bảng việc nhóm (màn hình 2 của mỗi prototype). Bảng dưới mô tả đúng hành vi đang có trong prototype, không mô tả tính năng chưa dựng.

### 1. Human–AI Decision Table

| Trụ cột | Option A · Người tự đối chiếu, AI tìm kiếm | Option B · AI đề xuất kèm nguồn, người duyệt | Option C · AI tự cập nhật, chuyển mục mơ hồ cho người |
| --- | --- | --- | --- |
| **1. Expectation** · Người dùng hiểu năng lực và giới hạn của AI bằng cách nào? | Ô tìm kiếm ghi *"Tìm trong biên bản và chat"*, chú thích *"Tìm kiếm hiển thị các đoạn khớp từ khoá theo thời gian"*. Không có trợ lý hay lời đề xuất nào, nên người dùng không có lý do kỳ vọng hệ thống kết luận hộ.<br>**Giới hạn:** chỉ khớp chữ, không hiểu *"để mình làm cho"* là lời nhận việc.<br>**Rủi ro mô hình tâm lý:** liên kết "Chat sau họp" và nhãn "Được trích dẫn" gắn sẵn dưới mục biên bản có thể khiến người dùng tưởng hệ thống đã chọn đúng tin nhắn. | Trước khi bấm, khung trợ lý nói rõ trợ lý *"đọc biên bản họp và nhóm Zalo để đề xuất người nhận, hạn và trạng thái"*, *"Bảng việc chỉ thay đổi khi bạn duyệt. Trợ lý không nhắn tin cho ai."*<br>Sau khi đề xuất: *"Trợ lý có thể hiểu sai, nhất là với lời nói chưa chắc là nhận việc."*<br>Mỗi đề xuất gắn nhãn *"Trợ lý đề xuất · chưa ghi vào bảng"*. | Dải trợ lý đầu bảng: *"Trợ lý đã điền N việc từ biên bản và Zalo · Chỉ điền khi rõ ràng · không tự nhắn ai · có thể sai"*.<br>Chip tím "Trợ lý" ở cột Nguồn đánh dấu dòng do AI ghi; cột **"Cần bạn quyết định"** cho thấy AI dừng ở đâu.<br>**Rủi ro mô hình tâm lý:** câu "chỉ điền khi rõ ràng" có thể khiến người dùng tin luôn cả dòng AI ghi sai (Slide). |
| **2. Role & Agency** · AI Act, Ask hay Don't Act ở thời điểm then chốt? Vì sao? | **Don't Act.** Người dùng tự đọc, tự kết luận, tự chọn người nhận (có cả "Chưa ai nhận", "Người nhận chưa rõ") và tự gõ hạn. Hệ thống chỉ tìm và nối mục biên bản với tin nhắn liên quan.<br>**Vì sao:** A là phương án giữ toàn bộ quyền và công sức ở người dùng, làm mốc so sánh với B, C.<br>**Giá khi sai:** không có lỗi do AI; rủi ro là người dùng bỏ sót tin đã trôi (tin Khoa *"thứ 7"*) hoặc hiểu *"để mình xem đã"* là Mai đã nhận. | **Ask** cho cả 5 việc. Người dùng bấm "Đề xuất cập nhật"; trợ lý trích người nhận, hạn, gắn nguồn và cờ; người dùng Chấp nhận / Sửa / Bỏ từng dòng. Chỉ được chấp nhận hàng loạt các việc **không có cờ**; việc có cờ phải duyệt từng dòng.<br>**Vì sao:** bảng việc là chỗ cả nhóm nhìn vào để chờ nhau; ghi sai người nhận làm phần việc phụ thuộc dừng chờ nhầm người, đúng hậu quả trong Hypothesis Problem.<br>**Giá khi sai:** việc sai nhưng không có cờ (Slide) có thể lọt qua nút chấp nhận hàng loạt. | **Act** với việc có lời nhận trực tiếp: Chương 1, Đặc tả, Slide và người nhận Sơ đồ Use Case.<br>**Ask** với chỗ mơ hồ: hạn Sơ đồ Use Case (*"chắc mai xong"*) và người nhận Sơ đồ lớp (*"để mình xem đã"*); người dùng chọn nhanh hoặc nhắn hỏi.<br>**Don't Act** với việc nhắn tin cho thành viên: trợ lý chỉ soạn nháp, người dùng sửa và tự bấm "Gửi vào Zalo".<br>**Vì sao:** một dòng sai trên bảng có nguồn để kiểm và hoàn tác được; tin nhắn gửi vào nhóm thì không thu hồi được và tác động tới người khác.<br>**Giá khi sai:** bảng đã ghi sai trước khi ai kiểm (Slide ghi CN thay vì T7); người dùng chỉ phát hiện nếu tự mở nguồn. |
| **3. Evidence & Uncertainty** · Căn cứ trích dẫn và độ bất định được biểu thị ra sao? | **Căn cứ** là chính văn bản gốc: biên bản và chat mở song song; kết quả tìm kiếm có nút "Xem trong chat nhóm / Xem trong biên bản" cuộn tới và tô sáng dòng gốc.<br>**Độ bất định:** hệ thống không hiển thị; người dùng tự đánh giá. Để trống hạn thì bảng ghi "Hạn chưa rõ". | **Căn cứ:** mỗi đề xuất có *"Dựa vào [nguồn]"* kèm trích dẫn nguyên văn; bấm nguồn mở ngăn kéo Biên bản/Zalo và tô sáng đúng dòng.<br>**Độ bất định:** cờ vàng *"Hạn chỉ là ước lượng"*, *"Nhận sau họp, qua Zalo"*, *"Không có hạn"*; cờ đỏ *"Lời nói chưa chắc là nhận việc"*. Việc AI cho là rõ thì không có cờ. | **Căn cứ:** mỗi dòng AI ghi có chip nguồn ("Biên bản · mục 1", "Zalo · Nam, T3 08:40"): rê chuột xem trích dẫn, bấm mở ngăn kéo tô sáng đúng dòng. Mỗi mục trong hàng chờ kèm trích dẫn nguyên văn.<br>**Độ bất định:** mục mơ hồ được tách sang cột riêng thay vì ghi đại; trạng thái vàng "Hạn chưa rõ" / "Chờ bạn". Việc AI cho là rõ hiện màu xanh "Đã nhận", không phân biệt đã có người kiểm hay chưa. |
| **4. Control & Recovery** · Người dùng can thiệp và phục hồi khi AI sai bằng cách nào? | **Edit:** "Cập nhật" / "Sửa" từng việc ở bảng và ở màn hình kết quả; "Huỷ" trong form; hỏi xác nhận trước khi bỏ thay đổi chưa lưu.<br>**Undo:** không có nút riêng; sửa bằng cách ghi đè.<br>**Fallback:** không cần, vì A đã là làm thủ công. | **Preview:** màn hình "Xem trước thay đổi" cũ → mới, cảnh báo còn đề xuất chưa duyệt, rồi mới "Lưu vào bảng việc nhóm".<br>**Edit / Reject:** "Sửa", "Bỏ" từng đề xuất.<br>**Undo:** "↶ Hoàn tác" từng dòng; Hoàn tác trên đầu trang và trên thông báo.<br>**Fallback:** "Tự điền, không cần đề xuất" / "Bỏ qua đề xuất, tự điền" giữ lại việc đã duyệt; có thể quay lại đề xuất.<br>**Stop:** không cần, vì bảng không đổi khi chưa duyệt. | **Edit:** "Sửa" tại từng dòng.<br>**Reject:** icon ↶ "Bỏ phần trợ lý điền" đưa dòng về trống (hoặc về "Chờ bạn").<br>**Undo:** Hoàn tác thao tác gần nhất trên thông báo và đầu trang; **Lịch sử thay đổi** ghi rõ Trợ lý / Bạn, đánh dấu dòng đã bỏ.<br>**Fallback:** bỏ phần trợ lý điền từng dòng rồi tự điền như A. Màn hình 3 cảnh báo còn việc chưa quyết định, có "Quay lại sửa".<br>**Chưa có:** bước xem trước (AI đã ghi), nút tắt trợ lý hoặc bỏ toàn bộ phần AI ghi một lần. |

### 2. Mức tự trị so với cái giá khi sai

Cả ba prototype có cùng một lỗi cài sẵn ở dòng Slide (biên bản ghi *"cuối tuần"*, Zalo ghi *"chắc thứ 7 mình gửi"*). Lỗi này đi vào bảng theo ba đường khác nhau:

| Option | AI có tự ghi vào bảng? | Lỗi Slide lọt vào bảng khi nào | Người dùng phát hiện bằng cách nào |
| --- | --- | --- | --- |
| A | Không | Chỉ khi người dùng tự đọc biên bản và tự ghi Chủ Nhật | Tự đọc tới tin c12 của Khoa |
| B | Chỉ sau khi người dùng duyệt | Khi người dùng chấp nhận dòng không cờ mà không mở nguồn | Mở nguồn dòng Slide, rồi tự đối chiếu Zalo |
| C | Có, ngay khi mở bảng | Luôn có sẵn trên bảng | Rê / bấm chip nguồn dòng Slide, rồi tự đối chiếu Zalo |

Ở B và C, nguồn của dòng Slide chỉ trỏ tới biên bản, không trỏ tới tin Zalo mâu thuẫn. Người dùng phải tự nghĩ tới việc kiểm Zalo. Đây là điểm cần quan sát ở tiêu điểm *Evidence* trong buổi thử.

### 3. Feedback & Data Check

- **Phản hồi:** không option nào học từ thao tác của người dùng. Sửa / Bỏ / Hoàn tác chỉ đổi bảng trong phiên. Phản hồi của trợ lý ở B và C là canned output viết sẵn, không gọi model thật.
- **Dữ liệu:** trợ lý ở B, C đọc toàn bộ chat nhóm, gồm cả tin không liên quan (đi thư viện, ảnh lịch thi). Prototype dùng dữ liệu giả. Nếu làm thật, cả nhóm cần biết trợ lý đọc chat và có cách tắt; phần này nằm ngoài phạm vi buổi thử.

**🚪 Gate 3:** Cả ba option chỉ rõ ai được ghi vào bảng việc. Quyền tự trị tăng dần A → B → C, và công cụ kiểm soát tăng theo (B có xem trước trước khi lưu, C có bỏ từng dòng AI ghi và lịch sử thay đổi). Không option nào cho AI tự gửi tin nhắn. Điểm cần theo dõi khi thử: C chưa có nút tắt trợ lý hoặc bỏ toàn bộ phần AI ghi một lần.

## Chặng 4 — Ba micro-prototype

Mở tệp HTML của từng option bằng trình duyệt sau khi tải repo.

| Prototype | Người phụ trách | Thao tác chính |
| --- | --- | --- |
| [Option A](Option-A-prototype/index.html) | Quân | Tìm trong biên bản và chat, tự điền người nhận và hạn. |
| [Option B](Option-B-prototype/index.html) | Bình | Kiểm tra nguồn rồi chấp nhận, sửa hoặc bỏ đề xuất của AI. |
| [Option C](Option-C-prototype/index.html) | Ba | Xem phần AI đã ghi, xử lý mục mơ hồ và hoàn tác khi cần. |

## Chặng 5 — Chuẩn bị kiểm thử

> Bạn là nhóm phó và cần sơ đồ Use Case để viết tiếp đặc tả. Hãy xác định ai đã nhận vẽ sơ đồ và hạn bàn giao. Nếu thông tin chưa được chốt, hãy ghi lại trạng thái hiện tại vào bảng việc của nhóm.

Mỗi tester làm cùng nhiệm vụ trên cả ba option. Câu hỏi mở đầu, thứ tự thử đề xuất và các điểm cần quan sát nằm trong [kịch bản điều phối](interview/test-script.md).

## Chặng 6 — Kết quả kiểm thử

Ba phiên thực tế đều theo thứ tự A → B → C. Kết quả dưới đây có thể chịu ảnh hưởng của thứ tự thử và lời giải thích của người điều phối.

| Phiếu cá nhân | Thứ tự đã thử | Option được chọn | Hành vi hoặc lời nói giải thích sự đánh đổi |
| --- | --- | --- | --- |
| [T1 · Nguyễn Minh Quân](interview/feedback-Quan.md) | A → B → C | C | Muốn AI lọc tin và điền trước, chấp nhận rà kỹ vì AI có thể giao sai việc. |
| [T2 · Đỗ Thị Thanh Bình](interview/feedback-Binh.md) | A → B → C | C | Muốn AI tự ghi mục đã rõ và chỉ yêu cầu xác nhận khi thông tin còn mơ hồ. |
| [T3 · Nguyễn Văn Ba](interview/feedback-Ba.md) | A → B → C | B | *"nếu như mà thấy không khác gì nhau thì cái này quá rườm rà"*: tester chỉ thấy B đáng dùng hơn C khi B khác C ở chỗ AI được đọc gì. Chốt B ngay sau khi người điều phối giải thích B "hỏi trước khi đề xuất", nên lựa chọn này bị ảnh hưởng bởi lời giải thích. |

- **Điểm lặp và khác biệt.** T1 và T2 chọn C để giảm thao tác. T1 sẵn sàng rà lại bảng, còn T2 muốn tập trung vào mục chưa rõ. T3 chọn B vì muốn kiểm soát nguồn AI được đọc.
- **Next Change đã được nhóm thống nhất.** Ở bảng việc của C, hiển thị đoạn tin nhắn gốc cạnh hạn bàn giao do AI điền. T1 lo bỏ sót khi rà bảng và phiếu T2 chưa ghi nhận việc phát hiện hạn Slide bị điền sai.
- **Still Unproven.** Có trích dẫn cạnh hạn bàn giao, tester có tự phát hiện và sửa hạn Slide trước khi chốt bảng không?

[Bảng đối chiếu ba phiên và căn cứ cho Next Change](interview/group-feedback-synthesis.md)
