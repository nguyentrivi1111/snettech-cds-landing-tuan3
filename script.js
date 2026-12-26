/**
 * Snettech CĐS & Software Design Landing Page
 * - Mobile navigation toggle
 * - Featured Projects category filter
 * - Pricing plan pre-fill into Consultation Form
 * - Consultation Form validation & Google Sheets Webhook integration
 */

https://script.google.com/macros/s/AKfycbxXz1ipdflunXEL5dH1bddCjyY1nABc1__MeRZ1mZvSItY9lBkj7k3aQccIh3E3c5Ttyg/exec
const DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL = '';
const STORAGE_KEY = 'snettech_cds_webhook_url';

function getWebhookUrl() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return (saved && saved.trim()) || DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL;
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initProjectFilter();
  initPlanSelectors();
  initWebhookConfig();
  initConsultationForm();
});

function initMobileNav() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initProjectFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      buttons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });
}

function initPlanSelectors() {
  const planButtons = document.querySelectorAll('.select-plan-btn');
  const selectedPlanInput = document.getElementById('selectedPlan');
  const budgetSelect = document.getElementById('budget');
  const messageField = document.getElementById('message');

  planButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const plan = btn.dataset.plan || 'Tư vấn chung';
      const budget = btn.dataset.budget || '';

      if (selectedPlanInput) selectedPlanInput.value = plan;
      if (budgetSelect && budget) {
        const hasOption = Array.from(budgetSelect.options).some((o) => o.value === budget);
        if (hasOption) budgetSelect.value = budget;
      }
      if (messageField && !messageField.value.trim()) {
        messageField.value = `Tôi quan tâm đến ${plan}. Nhờ Snettech tư vấn chi tiết lộ trình và báo giá.`;
      }
    });
  });
}

function updateWebhookIndicator() {
  const dot = document.getElementById('webhook-dot');
  const text = document.getElementById('webhook-status-text');
  const input = document.getElementById('webhook-url-input');
  const url = getWebhookUrl();

  if (input && url) input.value = url;
  if (!dot || !text) return;

  if (url) {
    dot.classList.add('connected');
    text.textContent = 'Đã kết nối Google Sheets Webhook (Live)';
  } else {
    dot.classList.remove('connected');
    text.textContent = 'Chế độ Demo (chưa gắn URL Google Apps Script)';
  }
}

function initWebhookConfig() {
  const toggleBtn = document.getElementById('toggle-webhook-config');
  const panel = document.getElementById('webhook-config-panel');
  const saveBtn = document.getElementById('save-webhook-btn');
  const input = document.getElementById('webhook-url-input');

  updateWebhookIndicator();

  if (toggleBtn && panel) {
    toggleBtn.addEventListener('click', () => {
      panel.classList.toggle('hidden');
    });
  }

  if (saveBtn && input) {
    saveBtn.addEventListener('click', () => {
      const value = input.value.trim();
      if (value && !value.startsWith('https://script.google.com/')) {
        alert('URL phải bắt đầu bằng https://script.google.com/macros/s/...');
        return;
      }
      localStorage.setItem(STORAGE_KEY, value);
      updateWebhookIndicator();
      panel.classList.add('hidden');
    });
  }
}

function validateForm(form) {
  let valid = true;

  const setError = (id, msg) => {
    const input = form.querySelector(`#${id}`);
    const errEl = document.getElementById(`err-${id}`);
    if (input) input.classList.toggle('invalid', Boolean(msg));
    if (errEl) errEl.textContent = msg;
    if (msg) valid = false;
  };

  const fullName = form.fullName.value.trim();
  const phone = form.phone.value.trim().replace(/\s+/g, '');
  const email = form.email.value.trim();
  const service = form.service.value.trim();

  setError('fullName', fullName.length < 2 ? 'Vui lòng nhập họ và tên hợp lệ.' : '');
  setError('phone', /^(0|\+84)[0-9]{9,10}$/.test(phone) ? '' : 'Số điện thoại Việt Nam chưa hợp lệ (VD: 0912345678).');
  setError('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Vui lòng nhập địa chỉ email hợp lệ.');
  setError('service', service ? '' : 'Vui lòng chọn dịch vụ bạn quan tâm.');

  return valid;
}

function initConsultationForm() {
  const form = document.getElementById('consultation-form');
  const submitBtn = document.getElementById('submit-btn');
  const feedback = document.getElementById('form-feedback');
  if (!form || !submitBtn || !feedback) return;

  const btnLabel = submitBtn.querySelector('.btn-label');
  const spinner = submitBtn.querySelector('.spinner');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    feedback.classList.add('hidden');
    feedback.classList.remove('success', 'error');

    if (!validateForm(form)) return;

    const payload = {
      timestamp: new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }),
      fullName: form.fullName.value.trim(),
      phone: form.phone.value.trim(),
      email: form.email.value.trim(),
      company: form.company.value.trim() || 'Không cung cấp',
      service: form.service.value.trim(),
      budget: form.budget.value.trim(),
      selectedPlan: form.selectedPlan.value.trim(),
      message: form.message.value.trim() || 'Không có ghi chú thêm',
      source: window.location.href
    };

    submitBtn.disabled = true;
    btnLabel.textContent = 'Đang gửi thông tin...';
    spinner.classList.remove('hidden');

    const webhookUrl = getWebhookUrl();

    try {
      if (webhookUrl) {
        // Sử dụng mode: 'no-cors' hoặc text/plain để tránh preflight CORS của Google Apps Script Web App
        await fetch(webhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        });
        console.info('[Snettech Form -> Google Sheets] Đã gửi payload:', payload);
        showFeedback(
          feedback,
          'success',
          `Cảm ơn ${payload.fullName}! Yêu cầu tư vấn (${payload.service}) đã được ghi nhận trực tiếp về Google Sheets lúc ${payload.timestamp}.`
        );
      } else {
        // Chế độ Demo khi chưa gắn Web App URL
        await new Promise((r) => setTimeout(r, 600));
        console.info('[Snettech Form Demo Mode] Payload sẵn sàng đẩy về Google Sheets:', payload);
        showFeedback(
          feedback,
          'success',
          `[Demo Mode] Form hợp lệ! Thông tin của ${payload.fullName} đã sẵn sàng. Gắn URL Google Apps Script ở khung bên trái để đổ dữ liệu thật về Google Sheets.`
        );
      }
      form.reset();
    } catch (err) {
      console.error('[Snettech Form Error]', err);
      showFeedback(
        feedback,
        'error',
        'Có lỗi kết nối khi gửi biểu mẫu. Vui lòng thử lại hoặc liên hệ Hotline 0900 123 456.'
      );
    } finally {
      submitBtn.disabled = false;
      btnLabel.textContent = 'Gửi yêu cầu tư vấn ngay';
      spinner.classList.add('hidden');
    }
  });
}

function showFeedback(el, type, message) {
  el.textContent = message;
  el.classList.remove('hidden', 'success', 'error');
  el.classList.add(type);
}
