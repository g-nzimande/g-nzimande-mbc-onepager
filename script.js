(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));

  // Year
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav
  const toggle = $('.nav-toggle');
  const mobileNav = $('#mobileNav');
  if (toggle && mobileNav) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      if (open) {
        mobileNav.hidden = false;
        requestAnimationFrame(() => mobileNav.classList.add('is-open'));
      } else {
        mobileNav.classList.remove('is-open');
        mobileNav.hidden = true;
      }
    };
    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    $$('a', mobileNav).forEach((a) => a.addEventListener('click', () => setOpen(false)));
  }

  // Form
  const form = $('#contactForm');
  if (!form) return;

  const status = $('.form-status', form);
  const submitBtn = $('button[type="submit"]', form);

  const setStatus = (msg, kind) => {
    status.textContent = msg;
    status.classList.remove('is-success', 'is-error');
    if (kind) status.classList.add(`is-${kind}`);
  };

  const isValid = () => {
    const fields = $$('input, select, textarea', form).filter((f) => f.required);
    return fields.every((f) => f.checkValidity());
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setStatus('', null);

    if (!isValid()) {
      setStatus('Please fill in the required fields.', 'error');
      const firstInvalid = $$('input, select, textarea', form).find((f) => f.required && !f.checkValidity());
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Honeypot — if filled, silently drop
    const honey = form.querySelector('input[name="_gotcha"]');
    if (honey && honey.value) {
      setStatus('Thanks — we’ll be in touch shortly.', 'success');
      form.reset();
      return;
    }

    const action = form.getAttribute('action') || '';
    if (!action || action.includes('YOUR_FORM_ID')) {
      setStatus('Form is not yet wired to a Formspree endpoint. Please configure it before going live.', 'error');
      return;
    }

    submitBtn.classList.add('is-loading');
    submitBtn.disabled = true;

    try {
      const data = new FormData(form);
      const res = await fetch(action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        form.reset();
        setStatus('Thanks — your enquiry has been sent. We’ll be in touch within one business day.', 'success');
      } else {
        let msg = 'Something went wrong. Please try again or email us directly.';
        try {
          const json = await res.json();
          if (json && Array.isArray(json.errors) && json.errors.length) {
            msg = json.errors.map((e) => e.message).join(' ');
          }
        } catch (_) { /* ignore */ }
        setStatus(msg, 'error');
      }
    } catch (err) {
      setStatus('Network error. Please check your connection and try again.', 'error');
    } finally {
      submitBtn.classList.remove('is-loading');
      submitBtn.disabled = false;
    }
  });
})();
