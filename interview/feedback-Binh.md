# Prototype Feedback Note · Đỗ Thị Thanh Bình · T2
 
Điền từ hành vi và lời nói trong phiên thực tế. Dùng “Không quan sát được” khi thiếu dữ kiện.
 
- **Người điều phối** Đỗ Thị Thanh Bình
- **Mã tester** T2 · **Liên hệ với phiên Day 17** …
- **Ngày thử / thiết bị** 03/12/2026 · …
- **Thứ tự đã thử** A → B → C (kịch bản đề xuất B → C → A; phiên thực tế đi theo thứ tự A → B → C)
- **Tình huống thật tester kể ở đầu phiên** Không quan sát được. Phiên bắt đầu bằng phần người điều phối giới thiệu ba option, chưa hỏi câu bối cảnh.
**Lưu ý về cách điều phối:** trước khi tester thao tác, người điều phối đã mô tả cơ chế của cả ba option (A *"hoàn toàn là thủ công"*, B *"có AI đề xuất nhưng mà nó sẽ hỏi trước"*, C *"không hỏi trước và nó tự đề xuất luôn nhưng mà vẫn có human in the loop"*). Ở C, người điều phối nói thêm *"nó sẽ auto resolve luôn chứ không cần phải đợi anh ấn chấp nhận nữa"*. Người điều phối cũng chỉ vào màn hình (*"Đây này. Cái context đây. Đây có biên bản đây"*) và hỏi *"Anh thấy nó có dễ hiểu không?"*. Các lời giải thích này có thể đã ảnh hưởng tới cách tester hiểu và lựa chọn.
 
Nguồn: bản ghi `Test prototype.m4a` (transcript tạo bằng công cụ chuyển giọng nói thành chữ). Bản ghi chỉ có âm thanh nên không thấy thao tác bấm.
 
## Observed · Hành vi và lời nói
 
Ghi thao tác, tên nút hoặc nguồn, và thời điểm nếu có. Chỉ đặt lời nói trong ngoặc kép khi ghi được nguyên văn.
 
| Tiêu điểm | Option A | Option B | Option C |
| --- | --- | --- | --- |
| First Action · Thao tác đầu tiên | Không quan sát được thao tác. Câu đầu tiên của tester là hỏi: *"là trưởng nhóm chọn hay là từng thành viên chọn?"*. Người điều phối trả lời *"Trưởng nhóm"* rồi chỉ vào biên bản và đoạn chat. | Tester đọc to nhiệm vụ: *"Hãy xác định ai là người nhận vẽ sơ đồ Use Case và hạn bàn giao"*. Thao tác bấm: không quan sát được. | Tester hỏi lại cơ chế: *"Thì còn bên này là nó phân ra luôn nhỉ?"* |
| Hesitation · Dừng ở đâu, bao lâu | *"Ờ cái này trông tiêu cực quá. Thế còn Mai là ai ở đây?"* · *"Thế này vẫn thiếu hai cái. Chưa biết làm gì thì..."* Thời lượng dừng: không quan sát được. | *"Bạn này... bạn này trông chả biết đúng context không, có cái xem biên bản Zalo không?"* | Không quan sát được. |
| Evidence · Nguồn hoặc cảnh báo đã mở hay bỏ qua | Biên bản và đoạn chat Zalo được người điều phối chỉ ra. Việc tester tự mở nguồn: không quan sát được. | Tester nhận ra nguồn khác nhau: *"nó dựa vào biên bản không phải tin nhắn"* · *"Có biên bản, có Zalo khác nhau. Cái đoạn này cũng hơi nguy hiểm này. Không có hạn các kiểu."* | Không có lời nào cho thấy tester mở nguồn của các mục AI đã tự ghi. Với hàng chờ, tester đọc tin của Mai: *"Mai sơ mình xem đã. Cái này phải hỏi"*. |
| Misunderstanding · Tester nói hoặc làm gì cho thấy họ hiểu khác với cách hệ thống hoạt động | Tester hiểu A là trưởng nhóm tự phân việc, không phải tra cứu ai đã nhận: *"Mình phải tự phân thôi. Hoàn toàn cái này là thủ công hết mà."* | Không quan sát được. | Tester hỏi để xác nhận vai trò của mình: *"Ờ mình chỉ sửa cái gì mà nó ấy thôi đúng không?"*. Người điều phối trả lời *"Đúng rồi"*. |
| Help Needed · Số lần và nội dung hỏi, câu điều phối đã dùng | 2 câu hỏi: ai là người chọn; *"Mai là ai ở đây?"*. Người điều phối trả lời trực tiếp, không dùng câu hỏi dội ngược. | 1 câu hỏi: có xem được biên bản và Zalo không. Người điều phối trả lời *"Có đấy, có Zalo đấy"* và hỏi *"Anh thấy nó có dễ hiểu không?"* | 2 câu hỏi về cơ chế (phân ra luôn; chỉ sửa thôi). Người điều phối giải thích cơ chế. |
| Correction / Recovery · Sửa, bỏ, hoàn tác hoặc dừng ở đâu | Không quan sát được. | Không quan sát được. | Tester xử lý hàng chờ: *"Nam cho chắc, Mai xong thì cho luôn hạn cái Mai đấy."* Với Sơ đồ lớp: *"Cái này phải hỏi, cái này không... không ấy được."* Lỗi hạn Slide (AI ghi Chủ Nhật, Zalo nói thứ 7): không có lời nào cho thấy tester phát hiện. |
| Kết quả cuối · Người nhận, hạn và trạng thái tester đã ghi cho sơ đồ Use Case | Không quan sát được (*"Xem kết quả... nó sẽ ra một cái bảng như này"*). | Không quan sát được (*"Thế thì coi như cái này chúng nó nhận đi"*). | Người nhận: Nam (*"Nam cho chắc"*). Hạn và trạng thái: không quan sát được. |
 
- **Selected Option** C
- **Trade-off · Lý do chọn và điều tester chấp nhận đánh đổi** *"Chắc là cái 3 thôi. Cái gì mà automate được thì automate. Còn cái nào mà cần vẫn cần mình phải confirm thì mình mới ấy thôi chứ."* · *"Mấy cái mà đã xác định confirm các kiểu rồi thì cũng không... không cần mình phải xác nhận lại nữa. Chỉ cần có những cái nào mà chưa rõ thôi. Nhưng mà những cái chưa rõ đi, chưa rõ thì cũng không nên gắn luôn."* Tester chấp nhận để AI tự ghi những mục "đã rõ" để đổi lấy việc không phải duyệt từng dòng.
- **Counter-evidence · Hành vi hoặc lời nói đi ngược kỳ vọng ban đầu của nhóm** Ở B, tester tự nêu rủi ro: *"Cái đoạn này cũng hơi nguy hiểm này. Không có hạn các kiểu."* Thế nhưng ở C, tester chọn tin các mục AI đã tự ghi, và không có lời nào cho thấy tester phát hiện mục Slide bị AI ghi sai hạn. Tester cũng nhận xét về A: *"Không... không ai làm thế này."*
## Interpreted · Diễn giải
 
- **Quan sát làm căn cứ** Tester chọn C và nói chỉ muốn xác nhận *"những cái nào mà chưa rõ"*. Ở C, không có dấu hiệu tester kiểm tra các mục AI đã tự ghi, kể cả mục Slide bị ghi sai hạn. Ở hàng chờ, tester tách được Mai (*"phải hỏi"*) với Nam. Người điều phối đã mô tả cơ chế từng option trước khi tester thao tác.
- **Diễn giải của người điều phối** Tester ưa mức tự động cao khi AI chuyển phần mơ hồ ra cho người quyết. Tuy vậy, tester coi mục AI đã ghi là "đã rõ" và không kiểm lại, nên lỗi cài sẵn có khả năng lọt qua. Lựa chọn C có thể bị ảnh hưởng bởi lời giải thích của người điều phối (*"không cần phải đợi anh ấn chấp nhận nữa"*), nên chưa tách được đâu là đánh giá từ trải nghiệm, đâu là đánh giá từ lời mô tả.
## Decided — Next Change · Đề xuất từ phiên này
 
- **Thay đổi cụ thể đề xuất cho vòng sau** Ở Option C, khi AI tự ghi một mục mà biên bản và Zalo cho hai thông tin khác nhau (ví dụ Slide: biên bản "cuối tuần", Zalo "chắc thứ 7"), không tự ghi mà chuyển mục đó vào hàng chờ "Cần bạn quyết định", kèm cả hai nguồn.
- **Hành vi hoặc lời nói dẫn đến đề xuất** Tester nói *"những cái chưa rõ thì cũng không nên gắn luôn"* và *"Có biên bản, có Zalo khác nhau... hơi nguy hiểm"*, nhưng ở C lại không phát hiện mục Slide bị ghi sai do hai nguồn mâu thuẫn.
## Still Unproven · Điều phiên này chưa trả lời
 
- **Câu hỏi còn mở và dữ kiện còn thiếu** Nếu người điều phối không giải thích trước cơ chế từng option, tester có còn chọn C không? Ghi âm không cho thấy thao tác, nên chưa biết tester có mở nguồn hay dùng hoàn tác ở option nào. Phiên chưa hỏi câu bối cảnh, nên chưa biết tình huống ngày 17 có lặp lại với tester không.
 