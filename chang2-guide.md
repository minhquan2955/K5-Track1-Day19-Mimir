Lab ngày 19 · Chặng 2 — Lựa chọn Ba Solution Options Đối Lập · 20 phút

1. Mở lại Solution Parking Lot (Tái sử dụng kho ý tưởng)

Nhóm đọc lại danh mục các ý tưởng giải pháp đã “gửi tạm” ở ngày 17. Tuyệt đối không tốn thời gian ngồi nghĩ thêm một danh sách ý tưởng mới từ đầu. Nhóm chỉ được bổ sung hướng mới nếu toàn bộ ý tưởng cũ trong bãi đỗ:

Đều có chung một cơ chế vận hành y hệt nhau;
Chỉ khác nhau về mặt đồ họa bên ngoài (UI theme, đổi màu, đổi câu chữ);
Thiếu hẳn một hướng giải quyết mà người dùng nắm toàn quyền chủ động (User-Led / No-Inference) hoặc hướng có sự can thiệp của con người khi AI bế tắc (Human Escalation);
Không thể tạo thành ba phương án đối lập để cùng giải quyết một nhiệm vụ thử nghiệm.

Gợi ý đối chiếu kiến thức: Hãy nhớ lại các bài học Teardown sản phẩm: Có nguyên lý thiết kế nào từ các sản phẩm AI hàng đầu giúp nhóm mở rộng cơ chế phân quyền Người – AI? Nhóm đang kế thừa nguyên lý cốt lõi, chứ không sao chép tính năng bề mặt.

2. Thiết lập Bản Hợp Đồng So Sánh (Comparison Contract)

Ba phương án A, B, C phải xuất phát từ cùng một Hypothesis Problem nhưng đại diện cho ba giả thuyết giải pháp (solution hypotheses) khác biệt rõ rệt.

🔒 Những thành tố BẮT BUỘC GIỮ NGUYÊN (70% Invariants)

Để đảm bảo kết quả thử nghiệm mang tính khoa học, mọi yếu tố nền tảng bên dưới phải giống hệt nhau ở cả 3 nguyên mẫu:

Thành phần giữ nguyên

Mô tả quy định cụ thể

Quyết định thống nhất chung cho cả 3 Option (A / B / C)

Target User (Người dùng mục tiêu):

Cùng một đối tượng cụ thể trải nghiệm bài test, không đổi vai người dùng giữa các option.

…………………………………………………………………………………………..

Situation (Bối cảnh phát sinh):

Cùng một tình huống công việc cụ thể khi vấn đề xảy ra trong thực tế.

…………………………………………………………………………………………..

Task (Nhiệm vụ cần thực hiện):

Cùng một mục tiêu công việc mà người dùng cần thao tác để giải quyết bài toán.

…………………………………………………………………………………………..

Desired Outcome (Kết quả mong đợi):

Cùng một chuẩn đầu ra thành công mà người dùng muốn đạt được sau khi hoàn thành task.

…………………………………………………………………………………………..

Content / Data Fixture (Dữ liệu thử nghiệm mẫu):

Dùng chung một đoạn văn bản mẫu, một email mẫu hoặc một tập dữ liệu thô để người dùng không bị phân tâm bởi nội dung khác nhau.

…………………………………………………………………………………………..

🔀 Những thành tố BẮT BUỘC PHẢI KHÁC BIỆT (30% Variables across A/B/C)

Tiêu chí phân kỳ

Option A

Option B

Option C

Solution Mechanism (Cơ chế vận hành): Cách thức cốt lõi giải quyết bài toán

…………………………………………….

…………………………………………….

…………………………………………….

User Action (Người dùng làm gì?): Phần việc do con người trực tiếp thao tác

…………………………………………….

…………………………………………….

…………………………………………….

AI Action (AI làm gì?): Phần việc do hệ thống tự động hóa xử lý

…………………………………………….

…………………………………………….

…………………………………………….

Trigger (Điểm kích hoạt): Khi nào AI bắt đầu hoạt động (Người bấm gọi hay AI tự gợi ý)?

…………………………………………….

…………………………………………….

…………………………………………….

Primary Trade-off (Sự đánh đổi chính): Điểm mạnh nổi bật đánh đổi lấy hạn chế gì?

…………………………………………….

…………………………………………….

…………………………………………….

3. Distance Check (Kiểm tra khoảng cách giải pháp)

Để chắc chắn rằng 3 option không bị trùng lặp, nhóm hãy hoàn thành 3 câu khẳng định bên dưới mà không được nhắc đến màu sắc, bố cục màn hình hay câu chữ giao diện:

Option A khác Option B ở chỗ: ……………………………………………………………………………………………………………………………….
Option B khác Option C ở chỗ: ……………………………………………………………………………………………………………………………….
Option A khác Option C ở chỗ: ……………………………………………………………………………………………………………………………….
Phổ tự trị Người – AI (Human–AI Autonomy Spectrum)

Nhóm có thể tham khảo phổ phân quyền kinh điển bên dưới để định hình 3 option của mình:

[MỨC TỰ TRỊ THẤP — IN-LINE COPILOT / USER-LED]

Người dùng chủ động tạo tác & ra lệnh → AI chỉ gợi ý bổ trợ tại chỗ khi được yêu cầu

↓

[MỨC TỰ TRỊ TRUNG BÌNH — MODAL WORKSPACE / CO-CREATION]

Người và AI cộng tác song hành: AI phác thảo bản nháp đầu tiên → Người chỉnh sửa chuyên sâu trên không gian riêng

↓

[MỨC TỰ TRỊ CAO — AUTONOMOUS AGENT / AI-INITIATED WITH REVIEW]

AI chủ động phát hiện ngữ cảnh & tự động thực thi → Người dùng đóng vai trò giám sát, phê duyệt hoặc can thiệp khi có cảnh báo

(Lưu ý: Không bắt buộc mọi bài toán đều phải dập khuôn theo 3 mức này, nhưng 3 option phải phân bổ rõ rệt trên trục tự trị. Tuyệt đối không cố tình dựng một option quá tệ để “ép” hai option còn lại giành chiến thắng).

🚪 GATE 2 — Meaningful Options (Phương án khác biệt có ý nghĩa) Điều kiện vượt qua cổng: Ba phương án A, B, C phải phục vụ cùng một người dùng, cùng một nhiệm vụ và cùng một đích đến; nhưng thể hiện rõ rệt 3 cơ chế giải pháp đối lập hoặc 3 cách phân chia công việc và quyền lực khác nhau giữa Người và AI. 🚩 Dấu hiệu cảnh báo: Ba option thực chất chỉ là một ý tưởng nhưng được vẽ lại với 3 màu sắc khác nhau, đổi vị trí nút bấm hoặc viết lại tiêu đề giao diện.
