/* =============================================
   CONTACT.JS — Contact form submission
   ============================================= */

const form      = document.getElementById('contactForm');
const successEl = document.getElementById('contactSuccess');
const errorEl   = document.getElementById('contactError');
const btn       = document.getElementById('contactBtn');

function showAlert(el, msg) {
  [successEl, errorEl].forEach(e => e.classList.remove('show'));
  el.textContent = msg;
  el.classList.add('show');
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  setTimeout(() => el.classList.remove('show'), 7000);
}

function setLoading(on) {
  btn.disabled = on;
  btn.textContent = on ? 'Sending...' : 'Send Message';
  if (on) btn.style.opacity = '0.75';
  else btn.style.opacity = '';
}

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
      name:    document.getElementById('c-name').value.trim(),
      email:   document.getElementById('c-email').value.trim(),
      subject: document.getElementById('c-subject').value,
      message: document.getElementById('c-message').value.trim(),
    };

    if (!data.name || !data.email || !data.subject || !data.message) {
      showAlert(errorEl, 'Please fill in all required fields.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        showAlert(successEl, `Thank you, ${data.name}! Your message has been received. We'll get back to you soon.`);
        form.reset();
        return;
      }
    } catch {
      // Backend unavailable — fall back to Netlify Forms
    }

    // Netlify Forms fallback
    try {
      const formData = new FormData();
      formData.append('form-name', 'contact');
      Object.entries(data).forEach(([k, v]) => formData.append(k, v));
      await fetch('/', { method: 'POST', body: formData });
      showAlert(successEl, `Thank you, ${data.name}! Your message has been received. We'll get back to you soon.`);
      form.reset();
    } catch {
      showAlert(errorEl, 'Unable to submit. Please call us at +91 82170 15391.');
    } finally {
      setLoading(false);
    }
  });
}
