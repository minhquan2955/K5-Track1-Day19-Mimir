# Prototype Feedback Note · Nguyễn Minh Quân · T1

Nguồn: ghi chú tại phiên và [transcript của Quân](transcript_Quan.md). Transcript không ghi thời lượng dừng hay đầy đủ các thao tác trên màn hình.

- **Người điều phối** Nguyễn Minh Quân
- **Mã tester** T1 · **Liên hệ với phiên Day 17**: MSV: 2A202603888
- **Ngày thử / thiết bị** 3/12/2026 · Web.
- **Thứ tự đã thử** A,B,C
- **Tình huống thật tester kể ở đầu phiên** Khó khăn khi cần take notes sau các cuộc họp và phân bổ đúng task đến đúng người sau khi họp xong

## Observed · Hành vi và lời nói

Ghi thao tác, tên nút hoặc nguồn, và thời điểm nếu có. Chỉ đặt lời nói trong ngoặc kép khi ghi được nguyên văn.

| Tiêu điểm                                                                                   | Option A                                            | Option B                                           | Option C                                          |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------- |
| First Action · Thao tác đầu tiên                                                            | Xem biên bản đươc AI sinh ra                        | Đọc giao diện và biên bản                          | Xem bảng việc AI đã tự động điền                  |
| Hesitation · Dừng ở đâu, bao lâu                                                            | Bảng làm việc nhóm để cập nhập đầu việc từ biên bản | Bảng việc nhóm và tính năng đề xuất điền bảng nhóm | Bảng việc mà AI tạo ra và Bảng Cần bạn quyết định |
| Evidence · Nguồn hoặc cảnh báo đã mở hay bỏ qua                                             | Không có                                            | Bỏ qua các việc bị gắn cờ rủi ro                   | Không có                                          |
| Misunderstanding · Tester nói hoặc làm gì cho thấy họ hiểu khác với cách hệ thống hoạt động | Không có                                            | Không có                                           | Không có                                          |
| Help Needed · Số lần và nội dung hỏi, câu điều phối đã dùng                                 | Hỏi cái luồng hệ thống                              | Hỏi AI sẽ tạo task và có tự tạo bảng việc không    | Không có                                          |
| Correction / Recovery · Sửa, bỏ, hoàn tác hoặc dừng ở đâu                                   | Không                                               | Có thể chỉnh sửa các task được AI chốt             | Sửa các việc AI đã tạo trong bảng nhóm            |
| Kết quả cuối                                                                                | T1 xem được toàn bộ bảng việc đã tạo.               | T1 xem được toàn bộ bảng việc đã tạo.              | T1 xem được toàn bộ bảng việc đã tạo.             |

Riêng đầu việc vẽ sơ đồ Use Case, chưa ghi nhận người nhận, hạn bàn giao và trạng thái cuối ở từng option.

- **Selected Option:** C
- **Trade-off · Lý do chọn và điều tester chấp nhận đánh đổi:** T1 chọn C vì AI lọc tin nhắn và chỉ ra phần còn thiếu để T1 tự điền, sửa và quyết định. T1 chấp nhận rà lại bảng kỹ hơn vì AI có thể giao sai việc và người quản lý có thể bỏ sót khi đọc lướt (đoạn 6).
- **Counter-evidence · Hành vi hoặc lời nói đi ngược kỳ vọng ban đầu của nhóm:** Chưa xác định được bằng chứng trái với giả thuyết của nhóm. T1 chọn C, nhưng phiên này chưa ghi nhận T1 kiểm tra đúng người nhận và hạn của sơ đồ Use Case.

## Interpreted · Diễn giải

- **Quan sát làm căn cứ**: Ở option C, tester thích tính tiện lợi của việc AI đã tự điền bảng việc nhóm ngay và chấp nhận có rủi ro có thể bị sai nhưng vẫn có thể tự sửa lại.
- **Diễn giải của người điều phối**: Với T1, điểm hấp dẫn của C có thể là AI làm trước phần tổng hợp, còn T1 vẫn thấy chỗ cần bổ sung và có quyền sửa trước khi chốt.

## Decided — Next Change · Đề xuất từ phiên này

- **Thay đổi cụ thể đề xuất cho vòng sau** Ở option C, hiển thị rõ đoạn tin nhắn gốc mà AI dùng để điền từng đầu việc, để người ghi biên bản dễ đối chiếu và tránh bỏ sót thông tin.
- **Hành vi hoặc lời nói dẫn đến đề xuất** Khi nói về đánh đổi của option C, T1 nhận xét “Thí dụ như là nó có thể là chia sai việc và nếu mà một người quản lý họ không đọc lại kỹ thì họ cũng thể bị miss.” ([đoạn 6 của transcript](transcript_Quan.md#đoạn-6))

## Still Unproven · Điều phiên này chưa trả lời

- **Câu hỏi còn mở và dữ kiện còn thiếu** Khi C điền sai người nhận, tester có tự phát hiện và sửa trước khi chốt không? Ở lượt sau, cho tester làm cùng nhiệm vụ trên C, quan sát họ có mở nguồn đối chiếu và ghi lại người nhận, hạn, trạng thái cuối trước khi hỏi lý do.
