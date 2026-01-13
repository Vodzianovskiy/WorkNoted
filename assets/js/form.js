document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const messageEl = form ? form.querySelector('.form-message') : null;

  if (!form || !messageEl) return;

  const setMessage = (text, status) => {
    messageEl.textContent = text;
    messageEl.className = `form-message ${status}`;
  };

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = formData.get('name')?.toString().trim();
    const email = formData.get('email')?.toString().trim();
    const request = formData.get('request')?.toString().trim();
    const privacy = formData.get('privacy');

    if (!name || !email || !request) {
      setMessage('Please fill in all required fields.', 'error');
      return;
    }

    if (!validateEmail(email)) {
      setMessage('Enter a valid email address.', 'error');
      return;
    }

    if (!privacy) {
      setMessage('Please agree to the privacy policy.', 'error');
      return;
    }

    // Success UX only; no backend call
    form.reset();
    setMessage('Thank you, we’ll get back to you soon.', 'success');
  });
});
