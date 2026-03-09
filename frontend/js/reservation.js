/* =============================================
   RESERVATION.JS — Table booking form
   ============================================= */

const form      = document.getElementById('reservationForm');
const successEl = document.getElementById('resSuccess');
const errorEl   = document.getElementById('resError');
const btn       = document.getElementById('resBtn');

function showAlert(el, msg) {
  [successEl, errorEl].forEach(e => e.classList.remove('show'));
  el.textContent = msg;
  el.classList.add('show');
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  setTimeout(() => el.classList.remove('show'), 7000);
}

function setLoading(on) {
  btn.disabled = on;
  btn.textContent = on ? 'Confirming...' : 'Confirm Reservation';
  if (on) btn.style.opacity = '0.75';
  else btn.style.opacity = '';
}

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
      name:    document.getElementById('res-name').value.trim(),
      email:   document.getElementById('res-email').value.trim(),
      phone:   document.getElementById('res-phone').value.trim(),
      date:    document.getElementById('res-date').value,
      time:    document.getElementById('res-time').value,
      guests:  document.getElementById('res-guests').value,
      message: document.getElementById('res-message').value.trim(),
    };

    if (!data.name || !data.email || !data.phone || !data.date || !data.time || !data.guests) {
      showAlert(errorEl, 'Please fill in all required fields before submitting.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        showAlert(successEl, `Reservation confirmed! We'll see you on ${data.date} at ${data.time}. Looking forward to serving you, ${data.name}!`);
        form.reset();
        return;
      }
    } catch {
      // Backend unavailable (e.g. Netlify static) — fall back to Netlify Forms
    }

    // Netlify Forms fallback
    try {
      const formData = new FormData();
      formData.append('form-name', 'reservation');
      Object.entries(data).forEach(([k, v]) => formData.append(k, v));
      await fetch('/', { method: 'POST', body: formData });
      showAlert(successEl, `Reservation received! We'll see you on ${data.date} at ${data.time}. Thank you, ${data.name}!`);
      form.reset();
    } catch {
      showAlert(errorEl, 'Unable to submit. Please call us at +91 82170 15391.');
    } finally {
      setLoading(false);
    }
  });
}
