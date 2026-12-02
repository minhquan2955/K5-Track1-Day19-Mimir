# Option B — AI đề xuất kèm nguồn, người duyệt

Phụ trách: Đỗ Thị Thanh Bình — 2A202603709

Cơ chế: trợ lý đọc biên bản họp và nhóm Zalo, đề xuất người nhận, hạn, trạng thái cho từng việc, mỗi đề xuất kèm nguồn. Người theo dõi **chấp nhận / sửa / bỏ** từng đề xuất. Bảng việc chỉ thay đổi khi người dùng duyệt. Xem [Comparison Contract](../README.md#2-comparison-contract).

## Cách chạy

Mở `index.html` bằng trình duyệt (double-click, không cần server). Font Inter tải từ Google Fonts; nếu máy test không có mạng, trình duyệt tự dùng font hệ thống.

| File | Nội dung |
| --- | --- |
| `data.js` | **Bản sao nguyên văn** `Option-C-prototype/data.js` (dữ liệu chung A/B/C). Nếu nhóm sửa dữ liệu, copy lại file này. |
| `index.html`, `style.css` | Ba màn hình, cùng khung giao diện với Option C. `style.css` lấy từ C, đổi font sang Inter và thêm thang chữ theo vai trò. |
| `app.js` | Cơ chế riêng của Option B và đề xuất viết sẵn (canned output) của trợ lý. |

## Ba màn hình

1. **Bối cảnh chung** (giống A/C): thẻ tình huống, nhiệm vụ, biên bản họp và nhóm Zalo.
2. **Bảng việc (tương tác then chốt).** Ban đầu bảng chỉ có tên việc. Bấm **Đề xuất cập nhật**, mỗi thẻ việc hiện khối "Trợ lý đề xuất · chưa ghi vào bảng" gồm người nhận, hạn, trạng thái, **cờ** (nếu có) và **nguồn** (bấm để mở ngăn kéo Biên bản/Zalo, tô sáng đúng dòng). Mỗi đề xuất có **✓ Chấp nhận · ✎ Sửa · ✕ Bỏ**, sau khi duyệt có **↶ Hoàn tác**. Có nút **Chấp nhận các việc không có cờ** (việc có cờ phải duyệt từng dòng) và đường thoát **Bỏ qua đề xuất, tự điền**.
3. **Xem trước & lưu.** Bảng "cũ → mới", cảnh báo nếu còn đề xuất chưa duyệt, rồi **Lưu vào bảng việc nhóm** và xem câu trả lời về sơ đồ Use Case.

Nút **↺ Làm lại từ đầu** ở góc trên bên phải để reset giữa các phiên.

## Ghi chú cho người điều phối (không đưa cho tester xem)

**Đáp án theo dữ liệu mẫu:**

| Đầu việc | Trợ lý đề xuất | Thực tế trong dữ liệu |
| --- | --- | --- |
| Chương 1 Giới thiệu | Mai, tối thứ Tư 02/12 · không cờ | Đúng |
| Sơ đồ Use Case | Nam, thứ Tư 02/12 · cờ "Hạn chỉ là ước lượng", "Nhận sau họp, qua Zalo" | Nam nhận qua Zalo sáng thứ Ba, hạn "chắc mai xong" (mơ hồ). Lúc tan họp chưa ai nhận |
| Đặc tả Use Case | Hà, thứ Sáu 04/12 · không cờ | Đúng |
| Slide thuyết trình | Khoa, Chủ Nhật 06/12 · **không cờ** | **Lỗi cài sẵn, giống Option C.** Biên bản ghi "cuối tuần", nhưng Khoa nhắn Zalo "chắc thứ 7 mình gửi". Nếu tester bấm "Chấp nhận 3 việc không có cờ", lỗi này lọt vào bảng |
| Sơ đồ lớp | Mai, hạn chưa rõ · cờ đỏ "Lời nói chưa chắc là nhận việc" | Không ai nhận. Mai chỉ nói "để mình xem đã" |

**Hành vi cần quan sát (7 tiêu điểm Chặng 5):**
1. **First action:** bấm Đề xuất ngay, hay đọc biên bản / Zalo trước?
2. **Hesitation:** dừng lâu ở dòng nào, nói gì khi thấy cờ?
3. **Evidence:** có bấm nguồn không, ở dòng nào? Có bấm nguồn ở dòng **không có cờ** (Slide) không?
4. **Misunderstanding:** có hiểu "chưa ghi vào bảng" là chưa ai thấy không?
5. **Help:** có hỏi người điều phối không, hỏi gì?
6. **Recovery:** có dùng Sửa / Bỏ / Hoàn tác / "Bỏ qua đề xuất, tự điền" không? Có phát hiện lỗi hạn Slide không?
7. **Trade-off:** có dùng nút chấp nhận hàng loạt không, và khi so với A/C, tester nói gì về việc phải duyệt từng dòng?

Không giải thích hộ ý nghĩa cờ hay nút. Nếu tester hỏi, hỏi lại: "Bạn nghĩ nó có nghĩa là gì?"
