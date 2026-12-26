# BIÊN BẢN CODE REVIEW & RÀ SOÁT KỸ THUẬT — NHÓM 4 (TUẦN 3)

- **Chương trình:** Thực tập Sinh viên Hệ thống Thông tin — Snettech Corp (Khóa Online 8 Tuần)
- **Nhóm chuyên môn:** Nhóm 4 — Website & Tự động hóa Nội bộ
- **Mentor phụ trách:** Đỗ Quốc Bảo (Tech / Dev Lead)
- **Chủ trì (Trưởng nhóm 4):** Nguyễn Trí Vĩ (`SNETT014`)
- **Thời gian họp:** Thứ 5, ngày 24/12/2026
- **Hình thức:** Online qua SnetUni Meet / Snettech Emeet
- **Thành phần tham dự:** 7/7 thành viên Nhóm 4

---

## 1. Mục tiêu buổi Code Review
1. Rà soát chất lượng mã nguồn, cấu trúc thư mục, tính responsive (Mobile `375px` & Desktop `1440px`) và bảo mật dữ liệu (không để lộ API Key / Bot Token trong source code hoặc Google Sheets).
2. Kiểm tra tính năng tích hợp thực tế (Webhook Google Sheets, ROI Calculator, công thức động Dashboard, kịch bản Chatbot AI).
3. Chốt các hạng mục cần chỉnh sửa trước hạn nộp báo cáo Tuần 3 (16h00 Thứ 6, 25/12/2026).

---

## 2. Kết quả rà soát chi tiết từng thành viên

| STT | Họ và tên | Mã SV | Nhiệm vụ Tuần 3 | Trạng thái Review | Nhận xét kỹ thuật & Action Items |
| :-: | :--- | :---: | :--- | :---: | :--- |
| 1 | **Nguyễn Trí Vĩ** | `SNETT014` | Landing Page Dịch vụ CĐS & Thiết kế Phần mềm Snettech + Form Google Sheets Webhook + PageSpeed >= 85 | Đang hoàn thiện | Giao diện đủ 5 section (Năng lực công nghệ, Quy trình 5 bước, Dự án tiêu biểu, Bảng giá, Form tư vấn); nhẹ, không dùng thư viện nặng. **Action:** Gắn URL Web App Google Sheets chính thức, quay video test Form đổ dữ liệu và chụp ảnh PageSpeed Insights trước khi nộp. |
| 2 | **Phạm Hùng** | `SNETT015` | Technical SEO cho Landing Page SnetUni + ROI Calculator bằng JS | Đạt | Đã hoàn thiện Open Graph, Meta tags, Sitemap/Robots, Schema Markup và ROI Calculator chạy tốt trên Mobile. Đã nộp thư mục sản phẩm đầy đủ. |
| 3 | **Nguyễn Văn Phong** | `SNETT016` | Tool Apps Script tự động hóa Điểm danh & Báo cáo cuối ngày (09h15 & 17h45) | Đạt (Cần lưu ý bảo mật) | Logic quét bảng, gửi cảnh báo và Time-driven Trigger hoạt động ổn định trên file test. **Action bảo mật:** Thu hồi `TELEGRAM_BOT_TOKEN` bị lộ ở tab `Config` (chuyển sang `PropertiesService`) và bổ sung 2 tệp `.html` mẫu email vào thư mục source code. |
| 4 | **Vũ Quang Minh** | `SNETT017` | Dashboard Quản trị Thực tập đa tuần (Tuần 1–3) trên Google Sheets | Đạt | Công thức động (`IMPORTRANGE`, `QUERY`, `COUNTIFS`, `ARRAYFORMULA`) chạy sạch, 0 lỗi `#REF!`, `#DIV/0!`, `#N/A`; biểu đồ và Slicer đầy đủ. |
| 5 | **Nguyễn Anh Tuấn** | `SNETT018` | Nâng cấp Chatbot AI Snettech (Dify/Udify) + Webhook đẩy Lead về Google Sheets CRM + Test 20 kịch bản | Cần đẩy nhanh nộp link tổng | Đã hoàn thiện workflow trên Udify và thư mục Drive báo cáo test. **Action:** Kiểm tra lại quyền chia sẻ và gắn link sản phẩm lên file Kế hoạch tổng để Mentor duyệt, tránh bị đánh dấu quá hạn. |
| 6 | **Bùi Hồng Quân** | `SNETT019` | 02 Template Kenhweb (Bất động sản/Nội thất & Y tế/Phòng khám) | Cần sửa lại | Giao diện cơ bản ổn nhưng thiếu một số yêu cầu chi tiết. **Action:** Bổ sung bộ lọc danh mục (dự án/nội thất cho SnetEstate; chuyên khoa/dịch vụ cho SnetMed), form đặt lịch có validate + phản hồi trạng thái rõ ràng, và đóng gói đủ ảnh Full-page screenshot Desktop (`1440px`) & Mobile (`375px`). |
| 7 | **Lê Văn Việt** | `SNETT020` | 02 Template Kenhweb (Nhà hàng F&B & Logistics/XNK) + WebP/Lazy load | Đạt | Hoàn thiện đủ 2 bộ template, có lọc món, form đặt bàn/báo giá cước, nội dung tiếng Việt thực tế và đã nộp link Drive đầy đủ. |

---

## 3. Tiêu chuẩn kỹ thuật chung Nhóm 4 thống nhất áp dụng
- **Bảo mật:** Tuyệt đối không commit hoặc chia sẻ công khai API Key, Bot Token, mật khẩu trong code hoặc Google Sheets; sử dụng `ScriptProperties` (Apps Script) hoặc biến môi trường.
- **Hiệu năng & Responsive:** Toàn bộ trang web phải kiểm tra tối thiểu 2 độ phân giải `375px` (Mobile) và `1440px` (Desktop), ưu tiên điểm Google PageSpeed Insights >= 85.
- **Quy chuẩn nộp bài:** Gom tất cả tệp bàn giao (link live, source code, ảnh chụp, video demo) vào **01 thư mục Google Drive duy nhất** mang tên cá nhân, mở quyền chia sẻ cho Mentor/Leader và chuyển trạng thái sang `Chờ duyệt`.

---

**Người lập biên bản**
Nguyễn Trí Vĩ — Trưởng nhóm 4 (`SNETT014`)
