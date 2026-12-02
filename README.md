# Case 6 — Meeting notes: Biên bản và chia việc tự động · Ngày 19

Nhóm Mimir · [Danh sách thành viên](TEAM.md) · Đầu vào ngày 17: [K5-Track1-Day17-Mimir](https://github.com/minhquan2955/K5-Track1-Day17-Mimir) ([Insight Summary](https://github.com/minhquan2955/K5-Track1-Day17-Mimir/blob/main/insight-summary.md))

## Chặng 1 — Khoá giả thuyết từ Insight Summary

### 1. Đọc lại Insight Summary ngày 17

| Insight ngày 17 | Bằng chứng nguyên văn |
| --- | --- |
| **1.** Việc có thể được nhắc trong họp mà không ai thật sự nhận; lời hỏi chung "ai rảnh làm" kết thúc buổi họp mà không chốt người. | *"cả nhóm đều ừ ừ nhưng mà thực chất là không có ai nhận"* (lượt Bình) |
| **2.** Khi cam kết nhận việc được đưa ra sau họp trong nhóm chat, người theo dõi khó tìm lại nó lúc cần và phải nhắn riêng để hỏi. | *"tin nhắn khá là trôi. Thế mình chưa biết là bạn nào nhận, cuối cùng phải mò và phải nhắn riêng với bạn đó"* (lượt Bình) |
| **3.** Khi không rõ ai nhận và bao giờ giao, phần việc phụ thuộc bị dừng lại và cả nhóm nộp muộn. | *"Phải dừng gần một ngày để chờ. Rốt cuộc là nộp bản nháp cho thầy muộn hơn dự kiến một ngày"* (lượt Bình) |

**Insight nào là điểm tựa cho prototype hôm nay?** Insight 1. Thời điểm tan họp là lúc việc "ai nhận, hạn khi nào" bị bỏ ngỏ. Insight 2 và 3 là hệ quả kéo theo: nếu lúc tan họp chưa có người nhận, việc tìm lại cam kết sau đó trở nên khó, và phần việc phụ thuộc bị dừng. Prototype tập trung vào khoảnh khắc ngay sau khi cuộc họp kết thúc, khi danh sách việc được chốt và gửi cho nhóm.

**Ẩn số nào nhóm muốn buổi thử prototype trả lời?** Người theo dõi việc sau họp có tin và dùng một danh sách việc do AI trích ra từ bản chép lời không, hay vẫn quay lại hỏi trực tiếp từng người? Và họ muốn tự tay chốt người nhận đến mức nào?

### 2. Khoá Hypothesis Problem

> Khi **nhóm sinh viên vừa kết thúc một buổi họp online chia việc (thường tắt máy vội)**, **người theo dõi tiến độ sau họp (nhóm trưởng hoặc nhóm phó)** gặp khó khi **cần biết mỗi đầu việc đã có ai nhận và hẹn giao lúc nào** bởi vì **việc chỉ được nhắc chung ("phần này ai rảnh làm nhé") mà không chốt người, còn cam kết nhận việc về sau lại nằm rải rác trong nhóm chat và bị trôi**, dẫn đến **phải mò lại tin nhắn cũ, nhắn riêng từng người, phần việc phụ thuộc bị dừng chờ và nhóm nộp bài muộn**.

| Thành tố | Nội dung |
| --- | --- |
| Situation | Ngay sau một buổi họp online chia việc của nhóm sinh viên, buổi họp kết thúc vội |
| User | Người theo dõi tiến độ sau họp (nhóm trưởng / nhóm phó) |
| Job | Biết mỗi đầu việc đã có ai nhận và hẹn giao lúc nào |
| Barrier | Việc được nhắc chung mà không chốt người; cam kết nhận việc sau họp nằm trong chat bị trôi |
| Consequence | Mò tin cũ, nhắn riêng, phần việc phụ thuộc dừng chờ, nộp muộn |

**Bằng chứng từ ngày 17 ủng hộ giả thuyết này:** cả ba insight trên, đều đến từ lượt phỏng vấn của Bình ([phiếu ghi chép](https://github.com/minhquan2955/K5-Track1-Day17-Mimir/blob/main/interview/2A202603709-notes.md)). Trên cùng một đầu việc (sơ đồ Use Case), lúc tan họp chưa ai nhận (giả thuyết B), sau đó có người nhận qua Zalo nhưng người theo dõi không tìm lại được (giả thuyết A).

**Giới hạn của bằng chứng:** Insight Summary ngày 17 kết luận giả thuyết **chưa đủ bằng chứng**. Chỉ 1/3 lượt phỏng vấn chạm tới khâu theo dõi người nhận việc. Lượt của Quân nói về việc biến lời dặn thành đầu việc; lượt của Ba có người tham gia nghiêng về không đúng tiêu chí tuyển. Nhóm dùng giả thuyết này làm điểm xuất phát cho prototype, không coi là đã được chứng minh.

**Ẩn số then chốt chưa được chứng minh:**
- Người theo dõi có tin một danh sách việc do AI trích ra không, hay vẫn quay lại hỏi trực tiếp?
- Khi AI gán người nhận sai hoặc đánh dấu một việc là "chưa ai nhận", người dùng có phát hiện và sửa được không?
- Chỗ tắc chính là lúc chốt người nhận trong họp (B) hay lúc tìm lại cam kết sau họp (A)? Buổi thử hôm nay chỉ chạm tới phần B ở mức tương tác, không trả lời dứt điểm câu này.

**🚪 Gate 1:** Phát biểu đủ 5 thành tố · có bằng chứng từ Insight Summary ngày 17 · có ẩn số cần buổi thử trả lời.

## Chặng 2 — Lựa chọn ba Solution Options đối lập

### 1. Mở lại Solution Parking Lot ngày 17

| # | Hướng giải quyết (ngày 17) | AI / Không AI | Dùng cho |
| --- | --- | --- | --- |
| 1 | Dành phút cuối buổi họp để từng người nhắc lại phần mình nhận. | Không AI | Gốc của A (người tự chốt) |
| 2 | Ghim một tin nhắn ghi đầu việc, người nhận và hạn bàn giao. | Không AI | Gốc của A (kết quả gửi đi là một danh sách ghim) |
| 3 | Để người nhận tự kéo thẻ việc về tên mình trên bảng chung. | Không AI | Gốc của C (người nhận tự xác nhận) |
| 4 | Từ bản chép lời, soạn danh sách việc và trích câu nói tương ứng để thành viên kiểm tra. | AI | Gốc của B |
| 5 | Đánh dấu những việc đã bàn mà chưa nghe ai nhận để người chủ trì hỏi lại trước khi kết thúc. | AI | Dùng trong B và C |

Parking Lot đã có hướng người dùng làm chủ (1, 2, 3) và hướng AI soạn nháp (4, 5), nhưng thiếu một hướng AI tự hành động. Nhóm bổ sung hướng AI tự gửi danh sách và tự nhắc (C), ghép với ý 3 để người nhận việc là người xác nhận cuối cùng, kèm escalation về nhóm trưởng khi không ai nhận.

### 2. Comparison Contract

#### 🔒 Giữ nguyên ở cả 3 option (70% invariants)

| Thành phần | Quyết định chung cho A / B / C |
| --- | --- |
| Target User | Nhóm phó của một nhóm sinh viên 5 người, là người theo dõi tiến độ và ghép bài sau buổi họp. |
| Situation | Buổi họp online trên Google Meet khoảng 40 phút để chia việc bài tập môn Phân tích Thiết kế Hệ thống vừa kết thúc. Nhóm trưởng tắt máy vội; bản chép lời cuộc họp đã có sẵn. |
| Task | Từ buổi họp vừa xong, chốt danh sách việc (mỗi việc có người nhận và hạn giao) rồi gửi vào nhóm chat. |
| Desired Outcome | Nhóm nhận được một danh sách việc trong đó mỗi việc có đúng một người nhận và một hạn giao, không có việc nào bị bỏ ngỏ; người theo dõi biết hỏi ai về từng phần mà không cần mò lại tin nhắn. |
| Content / Data Fixture | Cùng một bản chép lời giả lập (khoảng 25–30 lượt nói, 5 thành viên) dựng theo câu chuyện thật của lượt Bình. Bản chép lời chứa 5 đầu việc: 3 việc có người nhận rõ ràng kèm hạn, 1 việc có người nhận nhưng hạn mơ hồ ("cuối tuần"), và 1 việc chỉ được hỏi chung *"phần này ai rảnh làm nhé"* rồi cả nhóm "ừ ừ" (sơ đồ Use Case, chưa ai nhận). Câu trả lời của AI ở B và C được viết sẵn từ chính bản chép lời này, có cài sẵn 1 lỗi gán người nhận để kiểm tra khả năng phát hiện và sửa. |

#### 🔀 Khác nhau giữa A / B / C (30% variables)

| Tiêu chí | Option A — Người tự chốt, AI tô sáng | Option B — AI soạn nháp, người duyệt | Option C — AI tự gửi, người nhận tự xác nhận |
| --- | --- | --- | --- |
| Solution Mechanism | Người theo dõi tự lập danh sách việc từ bản chép lời. AI chỉ tô sáng những câu trong bản chép lời có dấu hiệu là đầu việc hoặc lời nhận việc; AI không điền gì vào danh sách. | AI soạn sẵn danh sách việc, mỗi dòng kèm câu nói nguyên văn làm căn cứ. Việc chưa nghe ai nhận và hạn mơ hồ bị gắn cờ. Người theo dõi sửa, điền chỗ trống rồi bấm gửi. | AI tự gửi danh sách việc vào nhóm chat ngay khi cuộc họp kết thúc, tạm gán người nhận theo suy đoán. Mỗi thành viên bấm "Nhận" hoặc "Không phải tôi". Việc không ai nhận sau một khoảng thời gian thì AI nhắc lại, rồi chuyển cho nhóm trưởng quyết. Người theo dõi giám sát trên bảng trạng thái và có thể thu hồi tin. |
| User Action | Đọc bản chép lời, tạo từng dòng việc, chọn người nhận và hạn, bấm gửi. | Rà danh sách nháp, mở căn cứ khi cần, sửa người nhận / hạn, xử lý dòng bị gắn cờ, bấm gửi. | Xem bảng trạng thái sau khi đã gửi; can thiệp khi có cảnh báo (gán lại, thu hồi, hoàn tác). Từng thành viên tự xác nhận phần của mình. |
| AI Action | Tìm và tô sáng câu có dấu hiệu đầu việc. Không suy luận người nhận, không gửi. | Trích đầu việc, người nhận, hạn; gắn trích dẫn nguyên văn; gắn cờ "chưa ai nhận" / "hạn chưa rõ". Không tự gửi. | Trích danh sách, tự gửi vào nhóm chat, gán tạm người nhận, theo dõi xác nhận, tự nhắc và tự chuyển cho nhóm trưởng. |
| Trigger | Người dùng bấm "Tô sáng đầu việc" khi muốn. | Khi cuộc họp kết thúc, AI tự mở bản nháp và chờ người duyệt. | Khi cuộc họp kết thúc, AI tự hành động, không chờ ai bấm. |
| Primary Trade-off | Người theo dõi kiểm soát hoàn toàn và hiểu rõ từng dòng, đổi lại tốn công nhất và vẫn có thể bỏ sót việc "ai rảnh làm". | Nhanh hơn A và có căn cứ để kiểm tra, đổi lại người theo dõi vẫn phải duyệt và có nguy cơ bấm gửi mà không đọc kỹ. | Gần như không tốn công cho người theo dõi và đẩy việc xác nhận về đúng người nhận, đổi lại danh sách có thể sai đã được gửi đi trước khi ai kiểm tra, và người theo dõi ít hiểu AI đã dựa vào đâu. |

Vị trí trên phổ tự trị: **A** — In-line Copilot / User-led · **B** — Co-creation (AI phác thảo, người chỉnh sửa) · **C** — Autonomous Agent (AI tự thực thi, người giám sát).

### 3. Distance Check

- **Option A khác Option B ở chỗ:** ở A, người theo dõi là người tạo ra danh sách việc và quyết định ai nhận việc gì, AI chỉ chỉ ra chỗ cần chú ý; ở B, AI tạo ra danh sách và đề xuất người nhận, người theo dõi chuyển sang vai trò kiểm tra và sửa.
- **Option B khác Option C ở chỗ:** ở B, không có gì đến tay nhóm cho đến khi người theo dõi duyệt; ở C, AI gửi trước và quyền xác nhận chuyển sang chính từng người nhận việc, người theo dõi chỉ can thiệp khi có cảnh báo.
- **Option A khác Option C ở chỗ:** ở A, AI không bao giờ hành động thay người và người nhận việc chỉ được ghi tên; ở C, AI tự gửi, tự nhắc, tự chuyển cho nhóm trưởng, còn người nhận việc phải tự bấm nhận thì việc mới được chốt.

**🚪 Gate 2:** Cả ba phục vụ cùng nhóm phó, cùng nhiệm vụ chốt và gửi danh sách việc, cùng đích đến (mỗi việc có một người nhận và một hạn). Ba option khác nhau ở **ai tạo danh sách** và **ai nắm quyền chốt người nhận** (người theo dõi / người theo dõi sau khi AI đề xuất / chính người nhận việc), không khác nhau ở màu sắc hay câu chữ.
