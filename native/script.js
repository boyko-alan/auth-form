// Данные для проверки
const CORRECT_LOGIN = 'user@example.com';
const CORRECT_PASSWORD = 'password123';
const STORAGE_KEY = 'savedLogin';

// Элементы страницы
const card = document.querySelector('.login-card');
const form = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const rememberInput = document.getElementById('remember');
const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('password-error');
const formMessage = document.getElementById('form-message');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Валидация
function validateEmail(value) {
  if (value === '') return 'Введите почту';
  if (!EMAIL_PATTERN.test(value)) return 'Введите корректный адрес почты';
  return '';
}

function validatePassword(value) {
  if (value === '') return 'Введите пароль';
  if (value.length < 8) return 'Пароль должен быть не короче 8 символов';
  return '';
}

// Вспомогательные функции
const showFieldError = (input, errorElement, message) => {
  errorElement.textContent = message;
  input.classList.toggle('invalid', message !== '');
  input.setAttribute('aria-invalid', message !== '' ? 'true' : 'false');
};

const setMessage = (text, type) => {
  formMessage.textContent = text;
  formMessage.classList.remove('is-error', 'is-success');
  if (type) formMessage.classList.add(`is-${type}`);
};

const shake = (element) => {
  element.classList.remove('shake');
  void element.offsetWidth;
  element.classList.add('shake');
};

// Хранение данных
// Пароль не сохраняется никогда. Сохраняется только логин
// Если стоит галочка «Сохранять сессию», то сохранение в localStorage,
// иначе в sessionStorage
function saveLogin(login, remember) {
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(STORAGE_KEY);
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(STORAGE_KEY, login);
}

function loadLogin() {
  return localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
}

// Обработчики событий
emailInput.addEventListener('blur', () => {
  showFieldError(emailInput, emailError, validateEmail(emailInput.value.trim()));
});

passwordInput.addEventListener('blur', () => {
  showFieldError(passwordInput, passwordError, validatePassword(passwordInput.value));
});

// Как только пользователь снова печатает, убираем красную подсветку
emailInput.addEventListener('input', () => showFieldError(emailInput, emailError, ''));
passwordInput.addEventListener('input', () => showFieldError(passwordInput, passwordError, ''));

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  const emailMessage = validateEmail(email);
  const passwordMessage = validatePassword(password);

  showFieldError(emailInput, emailError, emailMessage);
  showFieldError(passwordInput, passwordError, passwordMessage);

  // 1. Поля заполнены неправильно
  if (emailMessage || passwordMessage) {
    setMessage('Исправьте ошибки в форме', 'error');
    shake(emailMessage ? emailInput : passwordInput);
    return;
  }

  // 2. Поля верны, но пара не совпала
  if (email !== CORRECT_LOGIN || password !== CORRECT_PASSWORD) {
    setMessage('Неверная почта или пароль', 'error');
    shake(card);
    return;
  }

  // 3. Всё верно
  saveLogin(email, rememberInput.checked);
  setMessage(`Вход выполнен. Добро пожаловать, ${email}!`, 'success');
  if (!reduceMotion) launchConfetti();
  passwordInput.value = '';
});

// При загрузке страницы: показываем сохраненные данные
const savedLogin = loadLogin();
if (savedLogin) {
  emailInput.value = savedLogin;
  rememberInput.checked = localStorage.getItem(STORAGE_KEY) !== null;
  setMessage(`С возвращением, ${savedLogin}!`, 'success');
}

// Новогодние украшения
const snowContainer = document.querySelector('.snow');
const confettiContainer = document.querySelector('.confetti');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const CONFETTI_COLORS = ['#ef4444', '#22c55e', '#facc15', '#3b82f6', '#ec4899'];

const random = (min, max) => Math.random() * (max - min) + min;

function createSnowflakes(count) {
  for (let i = 0; i < count; i++) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.style.left = `${random(0, 100)}%`;
    flake.style.setProperty('--size', `${random(4, 10)}px`);
    flake.style.setProperty('--opacity', random(0.4, 0.9).toFixed(2));
    flake.style.setProperty('--duration', `${random(8, 16)}s`);
    flake.style.setProperty('--delay', `-${random(0, 16)}s`);
    flake.style.setProperty('--drift', `${random(-40, 40)}px`);
    snowContainer.append(flake);
  }
}

function launchConfetti(count = 80) {
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${random(0, 100)}%`;
    piece.style.setProperty('--color', CONFETTI_COLORS[Math.floor(random(0, CONFETTI_COLORS.length))]);
    piece.style.setProperty('--duration', `${random(2, 4)}s`);
    piece.style.setProperty('--delay', `${random(0, 0.6)}s`);
    piece.style.setProperty('--drift', `${random(-120, 120)}px`);
    piece.style.setProperty('--spin', `${random(360, 1080)}deg`);
    piece.addEventListener('animationend', () => piece.remove());
    confettiContainer.append(piece);
  }
}

if (!reduceMotion) {
  createSnowflakes(40);
}