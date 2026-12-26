/**
 * Google Apps Script Webhook — Snettech CĐS Consultation Form
 * Tác giả: Nguyễn Trí Vĩ (SNETT014) - Nhóm 4: Website & Tự động hóa
 *
 * Hướng dẫn triển khai:
 * 1. Mở file Google Sheets mới (VD: "Snettech_CDS_Leads_Tuan3").
 * 2. Chọn menu: Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Xóa code mặc định và dán toàn bộ nội dung file này vào Code.gs -> Lưu (Ctrl+S).
 * 4. Nhấn Triển khai (Deploy) -> Tùy chọn triển khai mới (New deployment).
 *    - Loại: Ứng dụng web (Web app)
 *    - Thực thi với tư cách: Tôi (Me)
 *    - Ai có quyền truy cập: Bất kỳ ai (Anyone)
 * 5. Copy URL Web App (https://script.google.com/macros/s/.../exec) và dán vào:
 *    - Biến DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL trong script.js (khi deploy), HOẶC
 *    - Ô "Cấu hình URL Webhook Google Sheets" ngay trên Landing Page để test nhanh.
 */

const SHEET_NAME = 'Leads_CDS';
const HEADERS = [
  'Thời gian gửi',
  'Họ và tên',
  'Số điện thoại',
  'Email công việc',
  'Doanh nghiệp / Tổ chức',
  'Dịch vụ quan tâm',
  'Ngân sách dự kiến',
  'Gói đã chọn',
  'Mô tả nhu cầu',
  'Nguồn trang',
  'Trạng thái xử lý'
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#1D4ED8');
    headerRange.setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, HEADERS.length);
  }

  return sheet;
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'ok',
      service: 'Snettech CDS Lead Webhook',
      sheet: SHEET_NAME
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    const sheet = getOrCreateSheet_();
    const now = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');

    const row = [
      data.timestamp || now,
      data.fullName || '',
      "'" + (data.phone || ''), // Giữ nguyên số 0 ở đầu số điện thoại
      data.email || '',
      data.company || '',
      data.service || '',
      data.budget || '',
      data.selectedPlan || '',
      data.message || '',
      data.source || '',
      'Mới tiếp nhận'
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', message: 'Đã lưu dữ liệu vào Google Sheets.' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
