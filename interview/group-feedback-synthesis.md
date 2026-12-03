# Group Feedback Synthesis · Nhóm Mimir

Cả ba tester thử theo thứ tự A → B → C. Các phiếu dưới đây ghi riêng hành vi quan sát được và lời người điều phối.

- [T1 · Phiếu của Nguyễn Minh Quân](feedback-Quan.md)
- [T2 · Phiếu của Đỗ Thị Thanh Bình](feedback-Binh.md)
- [T3 · Phiếu của Nguyễn Văn Ba](feedback-Ba.md)

| Nội dung đối chiếu | T1 | T2 | T3 | Điểm lặp hoặc mâu thuẫn |
| --- | --- | --- | --- | --- |
| Thao tác đầu tiên | A xem biên bản, B đọc giao diện và biên bản, C xem bảng AI đã điền. | A hỏi ai phân việc, B đọc nhiệm vụ, C hỏi AI có tự phân việc. | A hỏi có phải cập nhật tay, B đọc nút đề xuất, C hỏi AI có tự đọc Zalo. | T2 và T3 hỏi về vai trò của mình ngay ở A. Hai phiếu ghi được lời nói đầu tiên, chưa xác định cú bấm đầu tiên. |
| Điểm vướng | Ở B, hỏi AI tạo task hay tự tạo cả bảng việc. | Ở A, hiểu nhiệm vụ là tự phân việc. Ở B, hỏi có thể xem biên bản và Zalo để kiểm tra ngữ cảnh không. | Ở B, hỏi cần thao tác gì. Sang C, ban đầu thấy B và C giống nhau. | Cả ba đều có câu hỏi ở B. T1 và T3 vướng ở cơ chế duyệt, T2 cần tìm căn cứ cho đề xuất. |
| Đối chiếu nguồn | Ở B, bỏ qua các việc gắn cờ rủi ro. | Ở B, nhận ra biên bản và Zalo khác nhau. Ở C, đọc tin của Mai trong hàng chờ. | Ở C, hỏi AI được đọc dữ liệu nào. Chưa ghi nhận thao tác mở nguồn. | T2 nhận ra mâu thuẫn ở B. Khi sang C, cả phiếu T2 và T3 đều chưa ghi nhận việc phát hiện lỗi hạn Slide. |
| Sửa hoặc lấy lại quyền kiểm soát | Sửa việc AI đã tạo trên bảng C. | Ở C, chọn Nam cho Use Case và nhận ra trường hợp của Mai cần hỏi lại. | Chưa ghi nhận thao tác sửa hoặc hoàn tác. | T1 sửa mục đã ghi, T2 xử lý mục còn chờ. Đây là hai thời điểm người dùng can thiệp vào C. |
| Phương án chọn | C | C | B | Cả ba đều thử C sau cùng. T3 chọn B sau khi được giải thích sự khác biệt giữa B và C. |
| Đánh đổi | Muốn AI lọc tin và điền trước, chấp nhận rà kỹ vì có thể giao sai. | Muốn AI ghi mục đã rõ và chỉ hỏi lại khi thiếu căn cứ. | Chấp nhận thêm bước ở B nếu có quyền chọn nguồn AI được đọc. | T1 và T2 muốn giảm thao tác sau khi AI đọc tin. Với T3, quyền quyết định trước khi AI đọc cũng quan trọng. |

## Quyết định cho vòng tiếp theo

**Next Change đã được nhóm thống nhất.** Ở bảng việc của C, hiển thị cạnh hạn bàn giao do AI điền đoạn tin nhắn gốc liên quan, để người ghi biên bản có thể đối chiếu ngay trên dòng đó.

**Căn cứ.** T1 chọn C nhưng nêu rủi ro AI chia sai việc khi người quản lý đọc lướt. T2 nhận ra biên bản và Zalo khác nhau khi thử B. Khi T2 thử C, phiếu chưa ghi nhận việc T2 phát hiện hạn Slide bị điền sai. Hiển thị trích dẫn ngay cạnh hạn là cách thử hỗ trợ việc rà soát mà vẫn giữ được cách làm T2 thích. T3 ưu tiên quyền chọn nguồn trước khi AI đọc và chọn B. [Phiếu T1](feedback-Quan.md) · [Phiếu T2](feedback-Binh.md) · [Phiếu T3](feedback-Ba.md)

**Still Unproven.** Khi nhìn thấy tin nhắn gốc cạnh hạn bàn giao, tester có tự phát hiện và sửa hạn Slide trước khi chốt bảng không? Ở lượt sau, ghi lại hạn cuối cùng và thao tác đối chiếu trước khi người điều phối gợi ý.
