import { validateEmail, validatePassword } from './validation';

type MessageType = 'error' | 'success';

// Данные для проверки
const CORRECT_LOGIN = 'user@example.com';
const CORRECT_PASSWORD = 'password123';
const STORAGE_KEY = 'savedLogin';
const CONFETTI_COLORS = ['#ef4444', '#22c55e', '#facc15', '#3b82f6', '#ec4899'];

function getElement<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Элемент не найден: ${selector}`);
  return element;
}

// Элементы страницы
const card = getElement<HTMLElement>('.login-card');
const form = getElement<HTMLFormElement>('#login-form');
const emailInput = getElement<HTMLInputElement>('#email');
const passwordInput = getElement<HTMLInputElement>('#password');
const rememberInput = getElement<HTMLInputElement>('#remember');
const emailError = getElement<HTMLElement>('#email-error');
const passwordError = getElement<HTMLElement>('#password-error');
const formMessage = getElement<HTMLElement>('#form-message');
const snowContainer = getElement<HTMLElement>('.snow');
const confettiContainer = getElement<HTMLElement>('.confetti');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Вспомогательные функции
const showFieldError = (
  input: HTMLInputElement,
  errorElement: HTMLElement,
  message: string,
): void => {
  errorElement.textContent = message;
  input.classList.toggle('invalid', message !== '');
  input.setAttribute('aria-invalid', message !== '' ? 'true' : 'false');
};

const setMessage = (text: string, type?: MessageType): void => {
  formMessage.textContent = text;
  formMessage.classList.remove('is-error', 'is-success');
  if (type) formMessage.classList.add(`is-${type}`);
};

const shake = (element: HTMLElement): void => {
  element.classList.remove('shake');
  void element.offsetWidth;
  element.classList.add('shake');
};

// Хранение данных
// Пароль не сохраняется никогда. Сохраняется только логин.
// Если стоит галочка «Сохранять сессию» — localStorage, иначе sessionStorage.
function saveLogin(login: string, remember: boolean): void {
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(STORAGE_KEY);
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(STORAGE_KEY, login);
}

function loadLogin(): string | null {
  return localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
}

// Новогодние украшения
const random = (min: number, max: number): number => Math.random() * (max - min) + min;

function createSnowflakes(count: number): void {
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

function launchConfetti(count = 80): void {
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${random(0, 100)}%`;
    piece.style.setProperty(
      '--color',
      CONFETTI_COLORS[Math.floor(random(0, CONFETTI_COLORS.length))],
    );
    piece.style.setProperty('--duration', `${random(2, 4)}s`);
    piece.style.setProperty('--delay', `${random(0, 0.6)}s`);
    piece.style.setProperty('--drift', `${random(-120, 120)}px`);
    piece.style.setProperty('--spin', `${random(360, 1080)}deg`);
    piece.addEventListener('animationend', () => piece.remove());
    confettiContainer.append(piece);
  }
}

// Обработчики событий
emailInput.addEventListener('blur', () => {
  showFieldError(emailInput, emailError, validateEmail(emailInput.value.trim()));
});

passwordInput.addEventListener('blur', () => {
  showFieldError(passwordInput, passwordError, validatePassword(passwordInput.value));
});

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

// При загрузке страницы: показываем сохранённые данные
const savedLogin = loadLogin();
if (savedLogin) {
  emailInput.value = savedLogin;
  rememberInput.checked = localStorage.getItem(STORAGE_KEY) !== null;
  setMessage(`С возвращением, ${savedLogin}!`, 'success');
}

if (!reduceMotion) {
  createSnowflakes(40);
}
