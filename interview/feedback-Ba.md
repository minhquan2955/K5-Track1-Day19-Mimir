# Prototype Feedback Note · Nguyễn Văn Ba · T3

Điền từ hành vi và lời nói trong phiên thực tế. Dùng “Không quan sát được” khi thiếu dữ kiện.

- **Người điều phối** Nguyễn Văn Ba
- **Mã tester** T3 · **Liên hệ với phiên Day 17** Chinh, người tôi đã phỏng vấn ở Day 17 (phiếu 2A202603489-notes.md)
- **Ngày thử / thiết bị** 03/12/2026 · Máy tính
- **Thứ tự đã thử** A → B → C (khác thứ tự đề xuất C → A → B trong kịch bản)
- **Tình huống thật tester kể ở đầu phiên** Không ghi được trong bản chép lời. Đầu bản ghi chỉ có tester nói *"Đúng rồi, đúng rồi, đúng rồi"*, không rõ trả lời câu hỏi nào.

**Nguồn ghi chép:** bản chép lời tự động từ ghi âm phiên, không ghi rõ ai nói câu nào và có lỗi nhận dạng chữ (ví dụ "UK" là "Use Case", "bê" là "B"). Lời trích dưới đây giữ nguyên văn bản chép lời; chữ trong ngoặc vuông là phần người điều phối chú thích. Câu nào không chắc người nói thì có ghi chú.

## Sai lệch so với kịch bản điều phối

Ghi lại để nhóm cân nhắc khi đọc kết quả phiên này.

- Thứ tự thử là A → B → C, không phải C → A → B.
- Câu nhiệm vụ không được đọc nguyên văn. Người điều phối kể lại tình huống bằng lời, có lúc gọi vai của tester là *"trưởng nhóm"* (kịch bản là nhóm phó).
- Trước khi tester thử, người điều phối đã nói cơ chế của từng option: A *"là cái thủ công nhất… hoàn toàn là người thao tác không có AI gì ở đây cả"*, B và C *"sẽ có sự can thiệp của AI nhưng mà nó sẽ tăng dần"*.
- Trong lúc so sánh, người điều phối giải thích khác biệt B/C: *"nó sẽ hỏi trước khi mà nó đề xuất. Nghĩa là ban đầu nó chưa truy cập vào hai cái này đâu. Nó phải hỏi mình trước rồi nó mới đề [xuất]"*. Tester chốt chọn B ngay sau câu này.
- Người điều phối hỏi *"có chỗ nào khó hiểu không?"* và *"về giao diện thì sao?"*.
- Trong phòng có người nhắc *"mình không được giải thích mà"*.

## Observed · Hành vi và lời nói

Ghi thao tác, tên nút hoặc nguồn, và thời điểm nếu có. Chỉ đặt lời nói trong ngoặc kép khi ghi được nguyên văn.

| Tiêu điểm | Option A | Option B | Option C |
| --- | --- | --- | --- |
| First Action · Thao tác đầu tiên | Không ghi được thao tác. Câu đầu tiên: *"thế làm cái này là mình phải update cái này liên tục bằng tay à"*. | Tester đọc to *"Ok đề xuất cập nhật à"*. Không ghi được tester có bấm nút đó ngay không. | Câu đầu tiên: *"cái này là tự Zalo à. Nó tự đọc nó tự ấy luôn. Nó không cần phải [thao tác] thêm một cái nhánh kia đúng không?"* Người điều phối xác nhận *"Đúng rồi"*. |
| Hesitation · Dừng ở đâu, bao lâu | Không quan sát được. | Tester dừng và hỏi: *"Thao tác á. Cái này tưởng toàn [?] thôi. Có cái gì mà phải thao tác vậy?"* | Tester nói *"À B và C giống nhau"* trước khi phân biệt được hai option. |
| Evidence · Nguồn hoặc cảnh báo đã mở hay bỏ qua | Không quan sát được. | Không quan sát được. | Có một câu (không chắc người nói): *"này là nó xác nhận từ Zalo đây đúng không?"*. Không ghi được tester có bấm chip nguồn hay mở ngăn kéo không. Không ghi nhận tester phát hiện lỗi hạn Slide. |
| Misunderstanding · Tester nói hoặc làm gì cho thấy họ hiểu khác với cách hệ thống hoạt động | *"ít ra nó có nhận diện được cái công việc"*: tester có thể nghĩ danh sách 5 đầu việc do hệ thống nhận diện. | *"tưởng toàn [?] thôi"*: tester tưởng chỉ cần xem, không cần thao tác. | Tester ban đầu coi B và C giống nhau. Tester hỏi về việc AI được đọc dữ liệu nào: *"phải làm chia ra để kiểu cái gì đọc được cái gì không chứ"*. Người điều phối trả lời *"nó đọc hết mà"*. |
| Help Needed · Số lần và nội dung hỏi, câu điều phối đã dùng | Ở màn hình bối cảnh, khi được hỏi đã hiểu chưa, tester nói *"Chưa"*. Người điều phối giải thích lại tình huống bằng lời. | 1 lần: *"Có cái gì mà phải thao tác vậy?"*. Người điều phối trả lời *"bạn thao tác để bạn nhận xét ấy"*. | 1 lần hỏi xác nhận (*"…đúng không?"*), người điều phối trả lời *"Đúng rồi"* rồi giải thích khác biệt B/C. |
| Correction / Recovery · Sửa, bỏ, hoàn tác hoặc dừng ở đâu | Không quan sát được. | Không quan sát được. | Không quan sát được. |
| Kết quả cuối · Người nhận, hạn và trạng thái tester đã ghi cho sơ đồ Use Case | Không ghi nhận. | Không ghi nhận. | Không ghi nhận. |

Nhận xét chung của tester trong lúc thử B, không gắn với một nút cụ thể: *"mình nhìn vào thì mình dễ hiểu nhưng mà người khác chưa chắc là hiểu. Tại vì bạn đưa cái kia bạn không có dẫn dắt ấy thì người ta khó để mà sử dụng."*

- **Selected Option** B. *"Nếu như mà theo tao nhá thì tao đang thích cái này hơn."* · *"C à?"* · *"không cái B."* Cuối phiên: *"Thích cái [B] hơn."*
- **Trade-off · Lý do chọn và điều tester chấp nhận đánh đổi**
  - Về A: *"Cảm giác cái này không nhiều giá trị nữa"*, *"mình tự nốt được kiểu đi xong mình phải cần mở một cái web như thế này làm gì. Nó không có nhiều tác dụng đến thế."*
  - Về B so với C: *"nếu như mà cho đọc thế thì thôi dùng C đi hỏi gì nữa… nếu như mà thấy không khác gì nhau thì cái này quá rườm rà."* Tester chỉ thấy B đáng dùng hơn C khi B khác C ở chỗ AI được đọc gì và khi nào.
  - Tester chốt B ngay sau khi người điều phối giải thích B *"hỏi trước khi mà nó đề xuất"*.
- **Counter-evidence · Hành vi hoặc lời nói đi ngược kỳ vọng ban đầu của nhóm**
  - Tester thấy A gần như không có giá trị, trong khi nhóm đặt A là phương án giữ quyền kiểm soát cho người dùng.
  - Tester ban đầu không thấy khác biệt giữa B và C.
  - Mối lo tester nêu là AI được đọc dữ liệu nào, không phải AI ghi sai người nhận hay hạn (rủi ro nhóm đặt bẫy để kiểm tra).
  - Tester không hiểu bối cảnh chỉ từ màn hình 1.

## Interpreted · Diễn giải

**Quan sát làm căn cứ**

- Tester nói *"B và C giống nhau"*.
- Tester nói *"phải làm chia ra để kiểu cái gì đọc được cái gì không chứ"*.
- Về A, tester nói *"phải cần mở một cái web như thế này làm gì"*.
- Tester trả lời *"Chưa"* khi được hỏi đã hiểu bối cảnh chưa.
- Tester thao tác khá dễ với B và có vẻ thích thú hơn.

**Diễn giải của người điều phối**

1. **Khác biệt giữa B và C chưa hiện trên giao diện.** Tester chỉ phân biệt được B và C sau khi người điều phối giải thích, nên cơ chế "duyệt trước rồi mới ghi" của B chưa tự nói được bằng màn hình.
2. **Tester nghĩ về quyền kiểm soát theo phạm vi dữ liệu,** tức là AI được đọc nguồn nào, chứ không theo từng kết quả AI ghi ra (đúng hay sai người nhận, hạn). Đây là một chiều kiểm soát nhóm chưa thiết kế.
3. **A không có giá trị với tester này** vì nó không bớt được việc gì so với tự đọc Zalo. Quyền kiểm soát hoàn toàn không đủ bù cho công sức bỏ ra.
4. **Lựa chọn B chưa đáng tin:** tester chốt B ngay sau lời giải thích của người điều phối, nên chưa tách được tester thích cơ chế B hay thích cách người điều phối mô tả nó.

## Decided — Next Change · Đề xuất từ phiên này

**Các thay đổi đang cân nhắc**

| # | Thay đổi | Hành vi hoặc lời nói dẫn đến đề xuất | Ghi chú |
| --- | --- | --- | --- |
| 1 | **B:** trước khi bấm "Đề xuất cập nhật", hiện rõ trợ lý sẽ đọc nguồn nào (biên bản, nhóm Zalo) và cho người dùng bỏ chọn từng nguồn. | Tester hỏi AI được đọc gì (*Observed*, hàng Misunderstanding, cột C); B chỉ đáng dùng khi khác C ở điểm này (*Trade-off*, ý về B so với C). | Bám sát nhất lý do tester chọn B. |
| 2 | **B và C:** thêm một dòng ngắn trên màn hình 2 nói rõ "bảng chưa đổi cho tới khi bạn duyệt" (B) hoặc "trợ lý đã ghi sẵn" (C), đặt ở chỗ dễ thấy nhất. | Tester nói *"B và C giống nhau"* (*Observed*, hàng Hesitation, cột C). | Sửa đúng chỗ tester bị nhầm, ít tốn công. |
| 3 | **Màn hình 1 (chung A/B/C):** viết lại bối cảnh và nhiệm vụ để tester tự hiểu mà không cần người điều phối giải thích. | Tester nói *"Chưa"* hiểu bối cảnh (*Observed*, hàng Help Needed, cột A); *"không có dẫn dắt ấy thì người ta khó để mà sử dụng"* (nhận xét chung dưới bảng Observed). | Ảnh hưởng tới cả ba option. |

**Đề xuất chọn từ phiên này:** Thay đổi số 3 · Lý do: tester không hiểu bối cảnh từ màn hình 1 (trả lời *"Chưa"*) nên người điều phối phải giải thích lại bằng lời, và lời giải thích đó làm lệch cả phần so sánh A/B/C phía sau. Màn hình 1 phải tự giải thích được thì mới đọc đúng phản ứng của tester với từng cơ chế.

## Still Unproven · Điều phiên này chưa trả lời

1. **Câu hỏi chính của nhóm chưa có dữ kiện:** tester có tách được *Sơ đồ lớp* (chưa ai nhận) với *Sơ đồ Use Case* (đã có người nhận, hạn chưa rõ) không? Bản ghi không có kết quả tester ghi cho việc nào.
2. **Người dùng có tự phát hiện AI ghi sai không** (lỗi hạn Slide)? Không ghi nhận tester mở nguồn hay sửa dòng nào.
