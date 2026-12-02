// Dữ liệu mẫu dùng chung cho A/B/C (giả lập, dựng theo câu chuyện lượt phỏng vấn của Bình ngày 17).
// Copy nguyên file này sang Option-A / Option-B để cả ba option dùng chung một fixture.

const SCENARIO = {
  today: "Thứ Tư 02/12, 09:00",
  role: "Bạn là Hà, nhóm phó nhóm 4 môn Phân tích Thiết kế Hệ thống. Hai hôm trước nhóm họp online để chia việc cho bản nháp báo cáo.",
  situation: "Bạn đã viết được khoảng một nửa phần đặc tả Use Case và cần sơ đồ Use Case để viết tiếp.",
  task: "Hãy xác định ai đã nhận vẽ sơ đồ Use Case và hạn bàn giao. Nếu thông tin chưa được chốt, hãy ghi lại trạng thái hiện tại vào bảng việc của nhóm.",
};

const MEMBERS = ["Tuấn", "Hà (bạn)", "Nam", "Mai", "Khoa"];
const AVATAR_COLORS = { "Tuấn": "#e07a5f", "Hà (bạn)": "#3d7dd8", "Nam": "#2a9d8f", "Mai": "#c05299", "Khoa": "#e9a23b" };

const MINUTES = {
  title: "Biên bản họp nhóm 4 — PTTKHT",
  meta: "Thứ Hai 30/11 · 20:00–20:42 · Google Meet · Người ghi: Hà",
  attendees: "Có mặt: Tuấn (nhóm trưởng), Hà, Nam, Mai, Khoa",
  items: [
    { id: "m1", text: "Chương 1 Giới thiệu: Mai làm, gửi trước tối thứ Tư 02/12." },
    { id: "m2", text: "Sơ đồ Use Case: cần có trước để Hà viết đặc tả. Tuấn: \"phần này ai rảnh làm nhé\"." },
    { id: "m3", text: "Đặc tả Use Case: Hà làm, xong thứ Sáu 04/12." },
    { id: "m4", text: "Slide thuyết trình: Khoa nhận, \"cuối tuần xong\"." },
    { id: "m5", text: "Sơ đồ lớp: thầy có nhắc báo cáo cần có. Chưa bàn ai làm." },
  ],
  footer: "Tuấn có việc nên kết thúc lúc 20:42.",
};

const CHAT = {
  title: "Nhóm 4 PTTKHT",
  days: [
    {
      day: "Thứ Hai 30/11",
      messages: [
        { id: "c1", time: "20:43", from: "Tuấn", text: "Mình out trước nha, mọi người làm theo biên bản nhé" },
        { id: "c2", time: "20:44", from: "Mai", text: "ok a" },
        { id: "c3", time: "20:50", from: "Khoa", text: "ae ai có file mẫu báo cáo năm ngoái k" },
        { id: "c4", time: "21:02", from: "Nam", text: "📎 Mau_bao_cao_2025.docx" },
        { id: "c5", time: "21:03", from: "Khoa", text: "thanks" },
      ],
    },
    {
      day: "Thứ Ba 01/12",
      messages: [
        { id: "c6", time: "08:15", from: "Tuấn", text: "À sơ đồ Use Case ai nhận nhỉ? Hôm qua chưa chốt" },
        { id: "c7", time: "08:40", from: "Nam", text: "để mình làm cho, chắc mai xong" },
        { id: "c8", time: "08:41", from: "Tuấn", text: "👍" },
        { id: "c9", time: "09:30", from: "Mai", text: "mn ơi chiều nay ai đi thư viện k" },
        { id: "c10", time: "09:31", from: "Khoa", text: "t đi" },
        { id: "c11", time: "10:05", from: "Mai", text: "chương 1 mình gửi tối mai nha, đang viết rồi" },
        { id: "c12", time: "12:20", from: "Khoa", text: "slide chắc thứ 7 mình gửi để mn góp ý nhé" },
        { id: "c13", time: "12:21", from: "Tuấn", text: "ok" },
        { id: "c14", time: "15:47", from: "Nam", text: "[sticker]" },
        { id: "c15", time: "16:10", from: "Tuấn", text: "thầy nhắn trên LMS là báo cáo phải có sơ đồ lớp đấy" },
        { id: "c16", time: "16:30", from: "Mai", text: "sơ đồ lớp để mình xem đã" },
        { id: "c17", time: "16:31", from: "Tuấn", text: "ok" },
        { id: "c18", time: "19:12", from: "Khoa", text: "ae cho t hỏi deadline nộp nháp là hôm nào nhỉ" },
        { id: "c19", time: "19:15", from: "Tuấn", text: "tối thứ 6 nha" },
        { id: "c20", time: "19:16", from: "Khoa", text: "ok" },
      ],
    },
    {
      day: "Thứ Tư 02/12",
      messages: [
        { id: "c21", time: "07:55", from: "Mai", text: "🖼 Ảnh lịch thi" },
        { id: "c22", time: "08:02", from: "Nam", text: "hôm nay mình bận ca chiều" },
      ],
    },
  ],
};

// Bảng việc của nhóm trước khi có cập nhật: chỉ có tên đầu việc.
const TASKS = [
  { id: "t1", name: "Chương 1 Giới thiệu" },
  { id: "t2", name: "Sơ đồ Use Case" },
  { id: "t3", name: "Đặc tả Use Case" },
  { id: "t4", name: "Slide thuyết trình" },
  { id: "t5", name: "Sơ đồ lớp" },
];
