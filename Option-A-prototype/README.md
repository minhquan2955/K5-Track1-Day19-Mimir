# Option A · Người tự đối chiếu, AI tìm kiếm

Mở [index.html](index.html) trong trình duyệt. Có thể mở trực tiếp từ ổ đĩa và dùng ngoại tuyến. Khi chia sẻ, giữ bốn file `index.html`, `style.css`, `fixture.js` và `app.js` cùng một thư mục.

## Luồng kiểm thử

1. Đọc bối cảnh, mở bảng việc.
2. Mở biên bản hoặc chat nhóm, hoặc tìm từ khóa trong cả hai nguồn. Người dùng tự đối chiếu, điền người nhận và hạn rồi lưu. Có thể ghi nhận việc chưa có người nhận hoặc để trống hạn chưa rõ.
3. Xem kết quả, sửa nếu cần. Trước phiên kế tiếp, chọn **Làm lại từ đầu** để xóa các cập nhật trong lượt và quay lại bối cảnh.

Tìm kiếm được mô phỏng bằng so khớp chuỗi, hỗ trợ từ khóa tiếng Việt có dấu hoặc không dấu. Dữ liệu trong phiên nằm trong bộ nhớ trình duyệt và được đặt lại khi tải lại trang.

## Ghi chú cho người điều phối

- Mở ở màn hình bối cảnh trước khi đưa máy cho tester. Để tester tự chọn cách tìm, tự diễn giải và tự cập nhật.
- Quan sát thứ họ mở trước, cách nhận ra lời nhận việc khác với lời nói chưa cam kết, cách xử lý hạn mơ hồ và cách sửa khi nhận ra mình điền nhầm.
- Trong bộ dữ liệu giả lập, Minh nhận vẽ sơ đồ Use Case qua chat nhưng chưa chốt ngày. Tin nhắn của An chỉ nói sẽ xem. Sơ đồ lớp chưa có người nhận. Chỉ dùng thông tin này để đối chiếu sau khi tester thao tác.
- Dùng [fixture.js](fixture.js) làm bộ dữ liệu đề xuất để nhóm đồng bộ với B/C trước buổi kiểm thử. Bộ mẫu có 6 đoạn biên bản, 34 tin nhắn và 5 đầu việc, dựa trên Comparison Contract.

## Ghi nhận sử dụng AI

Codex hỗ trợ dựng HTML/CSS/JS, tạo bộ dữ liệu giả lập và chuẩn bị ghi chú điều phối. Nhóm điền phần đã tự chỉnh sửa hoặc bác bỏ khi cập nhật [AI Support Log của nhóm](../ai-support-log.md).
