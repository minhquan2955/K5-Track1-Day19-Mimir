Lab ngày 19 · Chặng 3 — Human–AI Design Pass · 30 phút

Ở chặng này, nhóm chỉ tập trung rà soát điểm tương tác then chốt (critical interaction) sẽ đưa vào thử nghiệm. Tuyệt đối không vẽ lan man toàn bộ ứng dụng hay đẻ thêm màn hình cho từng tiêu chí lý thuyết.

1. Bốn Quyết Định Thiết Kế Cốt Lõi (The 4 Design Pillars)

Dưới đây là 4 trụ cột thiết kế bắt buộc phải trả lời chi tiết cho từng phương án:

1. Expectation (Thiết lập kỳ vọng ban đầu cho người dùng):

User Mental Model (Mô hình tâm lý của người dùng): Trước khi bấm nút hoặc kích hoạt tính năng, người dùng có hiểu chính xác hệ thống AI sắp sửa làm gì không, hay họ đang tưởng tượng nó thông minh hơn thực tế?
Capability & Limitations (Năng lực và giới hạn): Giao diện thông báo rõ cho người dùng biết AI làm tốt việc gì và tuyệt đối KHÔNG thể làm được việc gì bằng cách nào (ví dụ: dòng ghi chú dưới thanh nhập liệu, nhãn giải thích ngắn gọn, gợi ý mẫu)? 2. Role and Agency (Phân vai công việc và quyền tự trị của AI):

Task Division (Phân chia công việc): Người dùng trực tiếp làm những bước nào? AI đảm nhận khâu tính toán, trích xuất hay soạn thảo nào?
Triad Rule: Act / Ask / Don’t Act (Quy tắc 3 mức hành động tại khoảnh khắc nhạy cảm):
Act (AI tự động làm luôn): Áp dụng khi độ tin cậy của AI rất cao và hậu quả sai sót rất nhỏ (ví dụ: tự động format lại văn bản, tự động gắn tag phân loại).
Ask (AI hỏi xác nhận trước khi làm): Áp dụng khi thao tác có tác động đáng kể đến quy trình (ví dụ: AI đề xuất gửi email đi, nhưng yêu cầu người dùng bấm nút duyệt trước).
Don't Act (AI tuyệt đối không can thiệp): Áp dụng cho các quyết định sinh mạng, pháp lý, tiền bạc hoặc cảm xúc nhạy cảm — AI dừng lại để con người tự quyết định hoàn toàn.
Cost of Failure (Cái giá khi AI mắc lỗi): Nếu AI đoán sai hoặc đưa thông tin rác (hallucination), người dùng sẽ thiệt hại những gì (mất thời gian, mất tiền, gửi nhầm email cho sếp)? Lỗi sai đó có hiển hiện rõ ràng để mắt người dễ dàng phát hiện ngay không? 3. Evidence and Uncertainty (Minh chứng nguồn dữ liệu và độ bất định):

Evidence & Traceability (Căn cứ minh chứng): Giao diện hiển thị cho người dùng biết AI dựa vào đâu để đưa ra kết quả bằng cách nào? (Ví dụ: trích dẫn nguồn tài liệu tham khảo, highlight đoạn văn bản gốc trong bài đọc, dẫn link đến chính sách liên quan).
Displaying Uncertainty (Hiển thị sự không chắc chắn): Khi AI có độ tin cậy thấp hoặc dữ liệu đầu vào mập mờ, hệ thống thể hiện sự “ngập ngừng” ra sao để cảnh báo người dùng? (Ví dụ: gắn badge “Độ tự tin: Trung bình”, dùng cảnh báo viền vàng, hoặc hiển thị câu nói: “Tôi không tìm thấy thông tin xác thực cho phần này, bạn vui lòng kiểm tra lại”). 4. Control and Recovery (Quyền kiểm soát và cơ chế phục hồi khi AI sai):

User Control Mechanisms (Công cụ kiểm soát trực tiếp): Người dùng có thể can thiệp bằng những thao tác trực quan nào?
Preview (Xem trước): Cho phép người dùng duyệt qua kết quả nháp trước khi lưu hoặc gửi.
Edit (Chỉnh sửa tại chỗ): Cho phép người dùng bấm trực tiếp vào văn bản do AI tạo ra để gõ sửa lại theo ý mình.
Reject / Dismiss (Từ chối): Nút bấm để bỏ qua gợi ý của AI mà không làm gián đoạn luồng làm việc.
Stop / Cancel (Dừng khẩn cấp): Nút dừng ngay lập tức quá trình AI đang sinh nội dung nếu thấy đi chệch hướng.
Undo (Hoàn tác): Phím tắt hoặc nút bấm để khôi phục lại trạng thái dữ liệu trước khi AI can thiệp.
Graceful Fallback & Recovery (Đường thoát hiểm và phục hồi): Khi AI đưa ra câu trả lời hỏng hoàn toàn, người dùng quay lại làm thủ công như thế nào mà không bị xóa mất dữ liệu đã làm từ trước? 2. Human–AI Decision Table (Ma trận quyết định thiết kế)

Cả nhóm hoàn thành bảng quyết định thiết kế cho 3 phương án:

Trụ cột thiết kế Human–AI

Option A

Option B

Option C

1. Expectation (Kỳ vọng): Người dùng hiểu năng lực và giới hạn của AI bằng cách nào?

…………………………………………….

…………………………………………….

…………………………………………….

2. Role & Agency (Phân vai): AI sẽ Act, Ask hay Don’t Act ở thời điểm then chốt? Vì sao?

…………………………………………….

…………………………………………….

…………………………………………….

3. Evidence (Minh chứng): Căn cứ trích dẫn và độ bất định được giao diện biểu thị ra sao?

…………………………………………….

…………………………………………….

…………………………………………….

4. Control & Recovery (Kiểm soát): Người dùng can thiệp (Edit/Undo/Stop) và phục hồi khi AI sai bằng cách nào?

…………………………………………….

…………………………………………….

…………………………………………….

Rà soát Dữ liệu và Phản hồi (Feedback & Data Check — nếu có liên quan)

Nếu giải pháp của nhóm có tính năng ghi nhớ sở thích hoặc học hỏi từ phản hồi của người dùng:

Tác động của phản hồi: Khi người dùng bấm Thích (Like) hoặc Không thích (Dislike), phản hồi đó có làm AI sửa đổi ngay trong phiên hiện tại không, hay lưu lại cho phiên sau, hay chỉ gửi về cho đội ngũ kỹ thuật?
Quyền riêng tư dữ liệu: Dữ liệu cá nhân nào đang được nạp vào mô hình và người dùng có nút bấm để rút lại quyền truy cập hoặc xóa lịch sử học hay không?

🚪 GATE 3 — Human Control (Quyền làm chủ của con người) Điều kiện vượt qua cổng: Cả ba phương án đều chỉ rõ ranh giới con người làm gì, AI làm gì; mức độ tự trị (Agency) phải cân xứng với hậu quả rủi ro khi AI sai; và người dùng luôn có ít nhất một con đường trực quan để kiểm soát, chỉnh sửa hoặc khôi phục lại công việc khi AI đưa ra kết quả hỏng. 🚩 Dấu hiệu cảnh báo: AI tự động thực thi các hành động quan trọng nhưng người dùng không hiểu nguyên nhân, không có nút dừng, không thể sửa chữa và không có cách nào quay lại trạng thái ban đầu.
