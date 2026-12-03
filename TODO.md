# TODO · Lab Day 18–19 · Nhóm Mimir

**Case 6 — Meeting notes: Biên bản và chia việc tự động.** Làm theo sáu chặng trong [đề bài Lab ngày 19](guide.md), tổng cộng 240 phút. Bắt đầu từ dữ liệu Day 17.

## Đầu vào từ Day 17

- [x] Xác định case, giả thuyết ban đầu, Conversation Guide và Solution Parking Lot có năm ý tưởng. [README Day 17](https://github.com/minhquan2955/K5-Track1-Day17-Mimir/blob/main/README.md)
- [x] Tìm ba phiếu phỏng vấn của nhóm. [Quân](https://github.com/minhquan2955/K5-Track1-Day17-Mimir/blob/main/interview/2A202603510-notes.md) · [Ba](https://github.com/minhquan2955/K5-Track1-Day17-Mimir/blob/main/interview/2A202603489-notes.md) · [Bình](https://github.com/minhquan2955/K5-Track1-Day17-Mimir/blob/main/interview/2A202603709-notes.md)
- [x] Mở Insight Summary đã chốt của nhóm. [Insight Summary Day 17](https://github.com/minhquan2955/K5-Track1-Day17-Mimir/blob/main/insight-summary.md) Nếu chưa có, đối chiếu ba phiếu và tóm tắt 1–3 insight kèm bằng chứng, nhận định về giả thuyết và ẩn số còn lại.

**Chi tiết cần giữ khi chốt giả thuyết:** Phiếu của Bình ghi hai thời điểm khác nhau. Lúc tan họp chưa có ai nhận vẽ sơ đồ Use Case. Sáng hôm sau mới có người nhận qua Zalo. Khi cần sơ đồ để viết tiếp đặc tả, người theo dõi phải dò lại chat để tìm người nhận. Hai phiếu còn lại chưa ghi nhận một lần chậm bàn giao cụ thể.

## Chặng 1 · Khóa giả thuyết · 15 phút

- [x] Chốt một Hypothesis Problem đủ năm thành tố: tình huống, người dùng, việc cần làm, rào cản và hậu quả.
- [x] Gắn ít nhất một bằng chứng từ Insight Summary Day 17 và nêu một ẩn số để buổi thử trả lời. Có thể kiểm tra liệu người dùng có phân biệt được việc chưa có người nhận với việc đã có người nhận nhưng khó tìm lại thông tin.

[Hướng dẫn chặng 1](chang1-guide.md) · [Bài làm](README.md#chặng-1--khoá-giả-thuyết-từ-insight-summary)

## Chặng 2 · Chọn A/B/C · 20 phút

- [x] Đọc lại Parking Lot, chọn ba cơ chế khác nhau về mức tự trị và phân công một thành viên phụ trách mỗi option.
- [x] Viết Comparison Contract. Giữ chung người dùng, tình huống, nhiệm vụ, kết quả mong đợi và dữ liệu mẫu. Mô tả cơ chế, thao tác của người dùng, phần AI xử lý, điểm kích hoạt và sự đánh đổi của từng option.
- [x] Làm Distance Check cho cả ba cặp A/B, B/C và A/C. Chỉ rõ khác biệt ở thao tác và quyền quyết định.

Gợi ý để nhóm cân nhắc: A cho người dùng tự đối chiếu và cập nhật bảng việc. B để AI đề xuất kèm nguồn, người dùng duyệt. C để AI tự cập nhật mục có bằng chứng rõ, chuyển mục mơ hồ cho người dùng xử lý và cho phép hoàn tác.

[Hướng dẫn chặng 2](chang2-guide.md) · [Bài làm](README.md#chặng-2--lựa-chọn-ba-solution-options-đối-lập) · Phân công: A — Quân, B — Bình, C — Ba

## Chặng 3 · Human–AI Design Pass · 30 phút

- [x] Điền Human–AI Decision Table cho cả ba option ở điểm tương tác chính. Ghi rõ kỳ vọng và giới hạn, người và AI làm gì, ai quyết định, nguồn bằng chứng và điều chưa chắc, cách sửa hoặc khôi phục.

[Hướng dẫn chặng 3](chang3-guide.md) · [Bài làm](README.md#chặng-3--humanai-design-pass)

## Chặng 4 · Dựng ba micro-prototype · 80 phút

- [x] Thống nhất màn hình bối cảnh, dữ liệu mẫu và thành phần giao diện dùng chung. Dữ liệu có thể gồm biên bản và chat giả lập với cả đầu việc đã chốt và đầu việc còn thiếu người nhận hoặc hạn. *Ba bản `data.js` giống nhau. Màu giao diện của A vẫn khác B và C.*
- [x] Mỗi thành viên dựng option của mình với 2–3 màn hình hoặc trạng thái. Giữ chung khoảng 70% trải nghiệm và tập trung khác biệt ở cơ chế tương tác chính. Dùng phản hồi AI giả lập nếu cần.
- [ ] Thêm ghi chú riêng cho người điều phối về hành vi kỳ vọng, điểm cần quan sát và các chi tiết cần để tester tự khám phá. *B và C có ghi chú trong README của prototype; A chưa có.*
- [ ] Bấm thử chéo A/B/C. Kiểm tra link trên thiết bị sẽ dùng, luồng hoàn thành nhiệm vụ và thao tác reset về bối cảnh ban đầu.

[Hướng dẫn chặng 4](chang4-guide.md) · [Bài làm](README.md#chặng-4--ba-micro-prototype)

## Chặng 5 · Chuẩn bị kiểm thử · 15 phút

- [x] Viết một câu hỏi mở về bối cảnh và một nhiệm vụ hướng đến kết quả dùng chung cho A/B/C. Ví dụ “Bạn cần sơ đồ để viết tiếp đặc tả. Hãy xác định ai đã nhận việc và hạn bàn giao. Nếu thông tin chưa được chốt, hãy ghi lại trạng thái hiện tại.” *Xem interview/test-script.md.*
- [x] Chuẩn bị ghi bảy điểm quan sát: thao tác đầu tiên, do dự, đọc hoặc bỏ qua bằng chứng, hiểu sai, cần trợ giúp, thao tác sửa hoặc khôi phục, lựa chọn và đánh đổi. *Mẫu phiếu và thẻ Bingo.*
- [x] Mỗi thành viên hẹn lại người mình đã phỏng vấn Day 17. Chốt thứ tự luân phiên cho ba phiên, ví dụ A–B–C, B–C–A và C–A–B. *Thứ tự luân phiên đã chốt trong test-script, nhưng cả ba phiên thực tế đều thử A → B → C.*

[Hướng dẫn chặng 5](chang5-guide.md) · [Bài làm](README.md#chặng-5--chuẩn-bị-kiểm-thử)

## Chặng 6 · Kiểm thử và tổng hợp · 80 phút

- [x] Quân dẫn một phiên 20 phút, cho tester thử đủ A/B/C và tự viết Feedback Note.
- [x] Ba dẫn một phiên 20 phút, cho tester thử đủ A/B/C và tự viết Feedback Note.
- [x] Bình dẫn một phiên 20 phút, cho tester thử đủ A/B/C và tự viết Feedback Note.
- [ ] Trong mỗi phiên, dành 2 phút xác nhận bối cảnh, 12 phút thử ba option, 4 phút hỏi về lựa chọn và đánh đổi, 2 phút hoàn thiện ghi chép. Để tester tự thao tác, ghi lời nói và hành vi trước khi diễn giải.
- [x] Dành 20 phút tổng hợp ba phiếu thành Group Feedback Synthesis. Chỉ ra điểm lặp hoặc mâu thuẫn, chốt **đúng một Next Change** có dẫn chứng và ghi **Still Unproven**. *Xem interview/group-feedback-synthesis.md.*

[Hướng dẫn chặng 6](chang6-guide.md) · [Bài làm](README.md#chặng-6--kết-quả-kiểm-thử) · [Tổng hợp nhóm](interview/group-feedback-synthesis.md)

## Trước khi nộp repo nhóm

- [x] Gom Hypothesis Problem và bằng chứng Day 17, A/B/C và Comparison Contract, Human–AI Decision Table, ba prototype, Test Prompt và Observation Focus, ba Feedback Notes và Group Feedback Synthesis.
- [ ] Kiểm tra các liên kết, mỗi thành viên rà lại phiếu của mình và tự viết phần đóng góp, reflection.
- [ ] Cập nhật `ai-support-log.md` với công cụ, mục đích, kết quả AI và phần nhóm đã chỉnh hoặc bác bỏ. Ghi cả lượt dùng Codex để rà đề và lập checklist. Dùng ghi chép thực tế cho trích dẫn, hành vi và phản hồi của tester.

[Quy định sử dụng AI](RULES.md)
