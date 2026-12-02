Lab ngày 19 · Chặng 4 — Xây dựng Ba Micro-prototype Sẵn Sàng Kiểm Thử · 80 phút

1. Phạm vi chuẩn của một Micro-prototype (Scope: 2–3 Màn hình)

Một nguyên mẫu kiểm thử Người – AI tinh gọn chỉ cần bao gồm 3 trạng thái màn hình liên hoàn:

[MÀN HÌNH 1: COMMON CONTEXT — BỐI CẢNH DÙNG CHUNG]

Hiển thị dữ liệu nền tảng giống hệt nhau ở cả 3 option (ví dụ: đoạn bài giảng, email khiếu nại, bài ghi chú mẫu)

↓

[MÀN HÌNH 2: CRITICAL INTERACTION — TƯƠNG TÁC THEN CHỐT]

Điểm phân kỳ duy nhất: Nơi diễn ra cơ chế Người – AI khác biệt (Copilot gợi ý tại chỗ vs Workspace phân tích vs Agent tự động đề xuất)

↓

[MÀN HÌNH 3: RESULT / USER DECISION — KẾT QUẢ & QUYỀN QUYẾT ĐỊNH]

Nơi người dùng nhìn thấy kết quả xử lý, rà soát minh chứng và thực hiện hành động kiểm soát (Duyệt / Sửa / Hoàn tác / Thoát)

Quy tắc bất biến 70/30: Cả 3 phương án A/B/C bắt buộc phải dùng chung 70% thành phần: cùng chung màn hình bối cảnh (context screen), cùng bộ dữ liệu mẫu (data fixture), cùng phong cách thiết kế giao diện (UI components & colors), cùng nhiệm vụ và kết quả đầu ra. Chỉ có đúng 30% ở bước tương tác then chốt (critical interaction) là được phép khác biệt!

2. Định nghĩa một Prototype đạt chuẩn sẵn sàng kiểm thử (Definition of Test-Ready)

Một micro-prototype chỉ được coi là sẵn sàng đưa cho người dùng kiểm thử khi thỏa mãn đầy đủ các tiêu chí:

Tự vận hành (Self-guided): Người dùng có thể tự cầm chuột, tự đọc màn hình và tự bấm thao tác lần lượt qua A, B, C mà không cần người trong nhóm ngồi bên cạnh “thuyết minh hộ”.
Bắt đầu từ một xuất phát điểm chung: Cả ba option đều khởi đầu từ cùng một tình huống dữ liệu mẫu để người dùng không bị phân tâm so sánh dữ liệu thay vì so sánh cơ chế.
Nội dung chân thực (Realistic Fixture): Dữ liệu mẫu (câu hỏi, văn bản khiếu nại, ghi chú) phải đủ chân thực để người dùng thực sự đọc hiểu và đưa ra quyết định nghiêm túc, không dùng chữ vô nghĩa Lorem Ipsum.
Hiển thị rõ điểm phục hồi (Visible Recovery Point): Người dùng có thể nhìn thấy và bấm được vào nút sửa, nút hủy hoặc nút quay lại khi thấy kết quả mẫu của AI chưa vừa ý.
Có đường quay về xuất phát điểm (Reset Path): Có nút bấm hoặc cơ chế rõ ràng để nhanh chóng đưa prototype về trạng thái ban đầu cho người dùng tiếp theo thử nghiệm.
Các công cụ và kỹ thuật ĐƯỢC PHÉP SỬ DỤNG:

Công cụ vẽ tương tác: Figma, Framer hoặc các công cụ UI tương đương.
Mã nguồn giao diện: HTML/CSS/JavaScript đơn giản chạy trực tiếp trên trình duyệt.
Nguyên mẫu trên giấy ( Paper Prototype): Các tờ giấy phác thảo giao diện rõ ràng, chuyển trang thủ công khi người dùng chạm tay vào nút bấm.
Canned AI Output (Kết quả AI dựng sẵn): Các câu trả lời mẫu, bản tóm tắt mẫu được viết sẵn một cách chân thực trong dữ liệu để giả lập phản hồi của AI mà không cần tốn thời gian gọi mô hình thật.
Wizard of Oz: Kỹ thuật mô phỏng thông minh bằng con người — một thành viên trong nhóm ngồi sau cánh gà đóng vai hệ thống AI (ví dụ: gõ câu trả lời mẫu hoặc đổi màn hình), miễn là không được lên tiếng giải thích giao diện hộ người dùng.
Những thứ TUYỆT ĐỐI KHÔNG CẦN LÀM (Tránh lãng phí thời gian):

Không kết nối API thật, không cần chạy model LLM hay backend phức tạp.
Không dựng luồng đăng ký tài khoản (Sign-up/Login), không làm trang Onboarding, không làm menu Cài đặt.
Không cần tối ưu hiển thị đa thiết bị (Responsive design) — chỉ cần chạy mượt trên 1 chiếc máy tính hoặc 1 chiếc điện thoại đem đi test.
Không sa đà vào việc trau chuốt đồ họa, hiệu ứng chuyển động phức tạp hay căn chỉnh pixel hoàn hảo.
Không cần dựng đầy đủ mọi kịch bản lỗi (failure catalog) phức tạp. 3. Quy trình thực hiện Sprint dựng Prototype (Build Order: 80 phút)

Mốc thời gian

Trách nhiệm thực hiện

Nhiệm vụ cụ thể cần hoàn thành

Phút 0 – 10

Cả nhóm cùng làm

Cùng thống nhất và dựng nhanh khung màn hình bối cảnh chung (Common Context), chốt đoạn dữ liệu mẫu (Content Fixture) và nhiệm vụ chung cho cả ba phương án.

Phút 10 – 55

Chia vai cá nhân

Thành viên 1: Dựng Option A · Thành viên 2: Dựng Option B · Thành viên 3: Dựng Option C. Sử dụng chung bộ linh kiện và dữ liệu mẫu đã chốt ở 10 phút đầu.

Phút 55 – 65

Chia vai cá nhân

Hoàn thiện các điểm tương tác kiểm soát: thêm nút chỉnh sửa (Edit), nút hoàn tác (Undo), hiển thị minh chứng (Evidence) hoặc cảnh báo độ bất định cần thiết.

Phút 65 – 75

Kiểm tra chéo nội bộ

Các thành viên đổi máy cho nhau: Thành viên 1 bấm thử Option B/C, Thành viên 2 bấm thử Option A/C, Thành viên 3 bấm thử Option A/B để bắt lỗi nghẽn tương tác.

Phút 75 – 80

Cả nhóm cùng làm

Chuẩn hóa lại thứ tự luân phiên A/B/C, kiểm tra đường link mở công khai, đảm bảo nút reset về trang chủ hoạt động trơn tru.

4. Ghi chú điều hướng kiểm thử (Prototype Annotation)

Trên mỗi frame thiết kế trong Figma hoặc file prototype, hãy để lại một ghi chú ẩn ở bên ngoài màn hình thao tác (chỉ dành riêng cho người điều phối trong nhóm đọc, không để người dùng nhìn thấy):

THÔNG TIN KIỂM THỬ: OPTION [ A / B / C ]

Kỳ vọng hành vi của Tester (We expect the tester to):

[Mô tả hành động nhóm mong đợi người dùng sẽ tự bấm hoặc tự nhận biết]

Điểm nóng cần quan sát (Watch for):

[Hành vi người dùng do dự, đọc nguồn trích dẫn, hay tìm cách sửa kết quả]

Những thứ CẤM giải thích mớm lời (Do not explain):

[Liệt kê các icon, nút bấm hoặc thuật ngữ mà tester phải tự hiểu lấy]

🚪 GATE 4 — Test-ready (Nguyên mẫu sẵn sàng kiểm thử) Điều kiện vượt qua cổng: Một người hoàn toàn xa lạ không tham gia vào quá trình thiết kế có thể tự mở đường link, tự hoàn thành cùng một nhiệm vụ mẫu lần lượt qua cả 3 phương án A, B, C và quay trở lại màn hình bối cảnh ban đầu mà không cần bất kỳ thành viên nào trong nhóm phải lên tiếng giải thích hay bấm nút hộ. 🚩 Dấu hiệu cảnh báo: Người dùng ngồi nhìn vào màn hình mà không biết bắt đầu từ đâu; hoặc một phương án được chăm chút đồ họa vượt trội làm lu mờ hoàn toàn hai phương án còn lại.
