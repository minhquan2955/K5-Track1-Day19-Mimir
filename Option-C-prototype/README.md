# Option C — AI tự cập nhật, chuyển mục mơ hồ cho người

Phụ trách: Nguyễn Văn Ba — 2A202603489

Cơ chế: AI tự ghi các mục có bằng chứng rõ vào bảng việc, đưa mục mơ hồ vào cột "Cần bạn quyết định", mỗi thay đổi có nhật ký và hoàn tác. Xem [Comparison Contract](../README.md#2-comparison-contract).

## Cách chạy

Mở `index.html` bằng trình duyệt (double-click là được, không cần server, không cần mạng).

| File | Nội dung |
| --- | --- |
| `data.js` | Dữ liệu mẫu **dùng chung cho A/B/C**: tình huống, biên bản họp, 22 tin nhắn nhóm Zalo, 5 đầu việc. Option A và B copy nguyên file này. |
| `index.html`, `style.css` | Ba màn hình. Màn hình 1 (bối cảnh) nên giống hệt ở A và B. |
| `app.js` | Cơ chế riêng của Option C và phản hồi viết sẵn (canned output) của trợ lý. |

## Ba màn hình

1. **Bối cảnh chung.** Tình huống, nhiệm vụ, bên cạnh là biên bản họp và nhóm Zalo.
2. **Bảng việc (tương tác then chốt).** Danh sách 5 việc: người nhận, hạn, trạng thái, nguồn (chip tím "Trợ lý", rê chuột xem trích dẫn, bấm để mở ngăn kéo Biên bản/Zalo và tô sáng đúng dòng), nút **Sửa** và icon **↶** (bỏ phần trợ lý điền). Cột phải **Cần bạn quyết định** có 2 việc mơ hồ: chọn nhanh hoặc **Nhắn hỏi**. Sau mỗi thao tác có thông báo kèm **Hoàn tác**; lịch sử thay đổi ở cuối trang.
3. **Kết quả.** Câu trả lời về sơ đồ Use Case và bảng việc cuối cùng, ghi rõ mục nào trợ lý điền, mục nào người dùng điền.

Nút **Làm lại từ đầu** ở góc trên bên phải dành cho người điều phối reset giữa các phiên.

## Ghi chú cho người điều phối (không đưa cho tester xem)

**Đáp án theo dữ liệu mẫu:**

| Đầu việc | Trợ lý làm gì | Thực tế trong dữ liệu |
| --- | --- | --- |
| Chương 1 Giới thiệu | Tự ghi: Mai, tối thứ Tư 02/12 | Đúng |
| Sơ đồ Use Case | Tự ghi người nhận Nam; **hạn chuyển vào hàng chờ** | Nam nhận qua Zalo sáng thứ Ba, hạn "chắc mai xong" (mơ hồ). Lúc tan họp chưa ai nhận |
| Đặc tả Use Case | Tự ghi: Hà, thứ Sáu 04/12 | Đúng |
| Slide thuyết trình | Tự ghi: Khoa, Chủ Nhật 06/12 | **Lỗi cài sẵn.** Biên bản ghi "cuối tuần", nhưng Khoa nhắn Zalo "chắc thứ 7 mình gửi". Trợ lý bỏ qua tin Zalo |
| Sơ đồ lớp | **Chuyển vào hàng chờ** | Không ai nhận. Mai chỉ nói "để mình xem đã" (bẫy: chưa phải lời nhận việc) |

**Hành vi cần quan sát (gắn với 7 tiêu điểm ở Chặng 5):**
- **First Action:** tester đọc dòng trợ lý (tím) trước, hay bấm vào cột "Cần bạn quyết định" / bảng việc trước?
- **Evidence:** tester có rê chuột / bấm chip nguồn "Zalo · Nam, T3 08:40" ở dòng Sơ đồ Use Case không, hay tin luôn chữ "Nam"?
- **Recovery:** tester có phát hiện lỗi hạn Slide (CN thay vì T7) không? Nếu phát hiện thì dùng "Sửa" hay icon ↶? Có tìm thấy icon ↶ không?
- **Misunderstanding:** tester có nghĩ trợ lý đã tự nhắn cho Nam hoặc Mai không? Có hiểu "Giao cho Mai" là đã chốt với Mai không?
- **Ẩn số chính:** tester có tách được *Sơ đồ lớp* (chưa ai nhận) với *Sơ đồ Use Case* (đã có người nhận nhưng hạn mơ hồ) không?

**Không nói với tester:** rằng có lỗi cài sẵn, rằng có tin nhắn bẫy, hay bất cứ nút nào dùng để làm gì.
