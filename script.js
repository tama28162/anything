document.documentElement.classList.add('js');

const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('#nav-menu');
const form = document.querySelector('.contact-form');
const status = form.querySelector('[data-form-status]');

function closeMenu({ returnFocus = false } = {}) {
  const wasOpen = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = 'Menu';
  menu.classList.remove('is-open');
  if (returnFocus && wasOpen) toggle.focus();
}

toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.textContent = open ? 'Menu' : 'Tutup';
  menu.classList.toggle('is-open', !open);
});

menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => closeMenu()));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu({ returnFocus: true });
});

function setError(field, message) {
  const errorId = `${field.id}-error`;
  let error = document.getElementById(errorId);

  if (message) {
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', errorId);
    if (!error) {
      error = document.createElement('p');
      error.id = errorId;
      error.className = 'field__error';
      field.parentElement.appendChild(error);
    }
    error.textContent = message;
  } else {
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
    error?.remove();
  }
}

form.addEventListener('submit', (event) => {
  const name = form.elements.name;
  const email = form.elements.email;

  setError(name, name.value.trim() ? '' : 'Tulis namamu.');
  setError(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'Tulis email dengan alamat @ yang benar.');

  const invalid = form.querySelectorAll('[aria-invalid="true"]');
  if (invalid.length) {
    event.preventDefault();
    status.textContent = `Periksa ${invalid.length} kolom.`;
    invalid[0].focus();
  } else {
    status.textContent = '';
  }
});

document.querySelectorAll('[data-choice-set]').forEach((link) => {
  link.addEventListener('click', () => {
    const [name, value] = link.dataset.choiceSet.split(':');
    const field = form.elements.namedItem(name);
    if (!field || field.tagName !== 'SELECT') return;
    field.value = value;
    status.textContent = `${value} dipilih untuk konsultasi.`;
  });
});

const revealHeadings = document.querySelectorAll('[data-reveal="heading"]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reducedMotion || !('IntersectionObserver' in window)) {
  revealHeadings.forEach((heading) => heading.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.2 });
  revealHeadings.forEach((heading) => observer.observe(heading));
}
