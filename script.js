const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('#nav-menu');

function closeMenu() {
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = 'Menu';
  menu.classList.remove('is-open');
}

toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.textContent = open ? 'Menu' : 'Tutup';
  menu.classList.toggle('is-open', !open);
});

menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

const form = document.querySelector('.contact-form');
const status = form.querySelector('[data-form-status]');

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
    status.textContent = `Periksa ${invalid.length} field.`;
    invalid[0].focus();
  } else {
    status.textContent = '';
  }
});
