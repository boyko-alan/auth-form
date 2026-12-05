// ===== Данные для проверки (захардкожены по заданию) =====
const CORRECT_LOGIN = 'user@example.com';
const CORRECT_PASSWORD = 'password123';
const STORAGE_KEY = 'savedLogin';

// ===== Элементы страницы =====
const card = document.querySelector('.login-card');
const form = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const rememberInput = document.getElementById('remember');
const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('password-error');
const formMessage = document.getElementById('form-message');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ===== Валидация (именованные функции) =====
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

// ===== Вспомогательные функции (стрелочные) =====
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
  void element.offsetWidth; // даём браузеру «увидеть» удаление класса, чтобы анимация сработала снова
  element.classList.add('shake');
};

// ===== Хранение данных =====
// Пароль не сохраняем никогда. Сохраняем только логин:
// если стоит галочка «Сохранять сессию», то в localStorage (переживает закрытие браузера),
// иначе в sessionStorage (живёт до закрытия вкладки).
function saveLogin(login, remember) {
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(STORAGE_KEY);
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(STORAGE_KEY, login);
}

function loadLogin() {
  return localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
}

// ===== Обработчики событий =====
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
  passwordInput.value = '';
});

// ===== При загрузке страницы: показываем сохранённые данные =====
const savedLogin = loadLogin();
if (savedLogin) {
  emailInput.value = savedLogin;
  rememberInput.checked = localStorage.getItem(STORAGE_KEY) !== null;
  setMessage(`С возвращением, ${savedLogin}!`, 'success');
}