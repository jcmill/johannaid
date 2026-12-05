const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('#site-nav');

if (navToggle && siteNav) {
  const setNavOpen = (isOpen) => {
    navToggle.setAttribute('aria-expanded', String(isOpen));
    siteNav.classList.toggle('is-open', isOpen);
  };

  navToggle.addEventListener('click', () => {
    setNavOpen(navToggle.getAttribute('aria-expanded') !== 'true');
  });

  siteNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      setNavOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setNavOpen(false);
    }
  });
}

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const status = contactForm.querySelector('#contact-form-status');

  const setStatus = (message, isError = false) => {
    if (!status) return;
    status.textContent = message;
    status.classList.toggle('is-error', isError);
  };

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    submitButton?.setAttribute('disabled', '');
    contactForm.setAttribute('aria-busy', 'true');
    setStatus('Sending your message…');

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' }
      });
      const result = await response.json();

      if (response.ok && result.success) {
        window.location.assign('/thank-you.html');
        return;
      }

      throw new Error(result.message || 'Submission failed');
    } catch {
      const email = status?.dataset.email;
      setStatus(
        `Sorry, your message could not be sent. Please try again or email ${email}.`,
        true
      );
    } finally {
      submitButton?.removeAttribute('disabled');
      contactForm.removeAttribute('aria-busy');
    }
  });
}
