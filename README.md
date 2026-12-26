# Snettech — Landing Page Dịch vụ Chuyển đổi số & Thiết kế Phần mềm (Tuần 3)

- **Sinh viên thực hiện:** Nguyễn Trí Vĩ (`SNETT014`) — Trưởng nhóm 4: Website & Tự động hóa
- **Chương trình:** Thực tập Sinh viên HTTT — Snettech Corp (Tuần 3: `21/12 – 25/12/2026`)

## 1. Cấu trúc dự án

```text
snettech-cds-landing-tuan3/
├── index.html                                  # Landing Page đầy đủ 5 section chính
├── styles.css                                  # CSS thuần tối ưu Responsive (375px & 1440px) và PageSpeed
├── script.js                                   # Lọc dự án, chọn gói giá, validate & gửi Form Webhook
├── netlify.toml                                # Cấu hình HTTP Security & Cache headers cho Netlify
├── robots.txt                                  # Cho phép index chuẩn SEO
├── apps-script/
│   └── Code.gs                                 # Google Apps Script Web App nhận dữ liệu Form đổ về Google Sheets
├── docs/
│   └── Bien_ban_Code_Review_Nhom4_Tuan3.md     # Biên bản Code Review nhóm 4 ngày 24/12/2026
└── README.md
```

## 2. Các hạng mục đã hoàn thiện

1. **Đủ 5 section theo yêu cầu đề bài:**
   - **Năng lực công nghệ:** 4 trụ cột năng lực + ma trận Tech Stack (Frontend/Mobile, Backend/DB, Cloud/AI/Automation).
   - **Quy trình 5 bước:** Khảo sát BA -> Kiến trúc & UI/UX -> Phát triển & Kiểm thử -> Triển khai & Đào tạo -> Bảo hành & Mở rộng.
   - **Dự án tiêu biểu:** 6 dự án thực chiến (Emeet, SnetUni, Kenhweb, AI-CRM, KPI-Hub, Portal) kèm bộ lọc danh mục tương tác bằng JS.
   - **Bảng giá tham khảo:** 3 gói (Khởi động, Chuyển đổi số, Doanh nghiệp) — bấm chọn gói tự động cuộn xuống Form và điền sẵn gói/ngân sách.
   - **Form tư vấn kết nối Google Sheets:** Validate Họ tên, SĐT Việt Nam, Email, Dịch vụ và đẩy dữ liệu trực tiếp qua Webhook.
2. **Tối ưu Google PageSpeed Insights >= 85 (Mobile & Desktop):**
   - Không phụ thuộc framework JS/CSS nặng, 100% icon SVG inline, không dùng ảnh bitmap dung lượng lớn làm chậm LCP, hỗ trợ `font-display: swap`, thẻ semantic HTML5 và độ tương phản màu chuẩn Accessibility.

## 3. Hướng dẫn kết nối Form với Google Sheets (2 phút)

1. Tạo một file Google Sheets mới (ví dụ: `Snettech_CDS_Leads_Tuan3`).
2. Vào menu **Tiện ích mở rộng (Extensions) → Apps Script**.
3. Copy toàn bộ mã trong file [`apps-script/Code.gs`](apps-script/Code.gs) dán vào trình soạn thảo và bấm **Lưu**.
4. Bấm **Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment)**:
   - Chọn loại: **Ứng dụng web (Web app)**
   - Thực thi với tư cách: **Tôi (Me)**
   - Ai có quyền truy cập: **Bất kỳ ai (Anyone)**
5. Copy **URL ứng dụng web** (`https://script.google.com/macros/s/.../exec`) rồi:
   - Dán vào hằng số `DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL` ở dòng đầu file `script.js` trước khi deploy lên Netlify/Vercel; **hoặc**
   - Bấm **"Cấu hình URL Webhook Google Sheets"** ngay trên giao diện Landing Page để dán URL và test trực tiếp.

## 4. Hướng dẫn Deploy & Checklist nộp bài Tuần 3

- **Deploy nhanh lên Netlify:** Kéo thả trực tiếp thư mục `snettech-cds-landing-tuan3` lên [Netlify Drop](https://app.netlify.com/drop) hoặc push lên GitHub và kết nối Netlify/Vercel.
- **Checklist đóng gói vào 01 thư mục Google Drive nộp bài:**
  - [ ] Link deploy live (Netlify/Vercel) + Link GitHub/Source code
  - [ ] Ảnh chụp kết quả đo **Google PageSpeed Insights** (Mobile >= 85 & Desktop >= 85)
  - [ ] Video ngắn quay màn hình gửi Form trên Landing Page và dòng dữ liệu mới xuất hiện ngay trong Google Sheets
  - [ ] Biên bản Code Review Nhóm 4 (`docs/Bien_ban_Code_Review_Nhom4_Tuan3.md`)
  - [ ] Dán **1 link thư mục Google Drive** vào file Kế hoạch tổng & chuyển trạng thái sang **`Chờ duyệt`**
