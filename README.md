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

## Chặng 3 — Human–AI Decision Table

Điền theo hành vi của từng prototype tại bước cập nhật bảng việc.

| Quyết định thiết kế | A · Người tự điền | B · Người duyệt đề xuất | C · AI tự cập nhật |
| --- | --- | --- | --- |
| Expectation · Người dùng biết AI làm được gì và giới hạn ở đâu qua chi tiết nào? | … | … | … |
| Agency · Ai đề xuất, ai quyết định và khi nào bảng việc thay đổi? | … | … | … |
| Evidence · Người dùng xem nguồn ở đâu và nhận biết hạn giao còn mơ hồ bằng cách nào? | … | … | … |
| Recovery · Khi bảng ghi sai người nhận hoặc hạn giao, người dùng sửa bằng cách nào? | … | … | … |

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

Mỗi thành viên điền phiếu của mình sau phiên thử. Ghi thứ tự thực tế và một bằng chứng cụ thể cho lựa chọn của tester.

| Phiếu cá nhân | Thứ tự đã thử | Option được chọn | Hành vi hoặc lời nói giải thích sự đánh đổi |
| --- | --- | --- | --- |
| [T1 · Nguyễn Minh Quân](interview/feedback-Quan.md) | … | … | … |
| [T2 · Đỗ Thị Thanh Bình](interview/feedback-Binh.md) | … | … | … |
| [T3 · Nguyễn Văn Ba](interview/feedback-Ba.md) | … | … | … |

Sau khi đối chiếu ba phiếu trong [bảng tổng hợp nhóm](interview/group-feedback-synthesis.md), ghi kết luận chung dưới đây.

- **Điểm lặp hoặc mâu thuẫn** · [Tester nào gặp tình huống nào? Hành vi giống hoặc khác nhau ở đâu?]
- **Next Change** · [Chốt đúng một thay đổi. Ghi rõ option, bước cần sửa và hành vi ở phiên nào dẫn đến quyết định.]
- **Still Unproven** · [Ghi một câu hỏi quan trọng mà ba phiên thử vẫn chưa trả lời.]
