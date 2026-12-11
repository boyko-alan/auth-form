const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

export function validateEmail(value: string): string {
  if (value === '') return 'Введите почту';
  if (!EMAIL_PATTERN.test(value)) return 'Введите корректный адрес почты';
  return '';
}

export function validatePassword(value: string): string {
  if (value === '') return 'Введите пароль';
  if (value.length < MIN_PASSWORD_LENGTH) return 'Пароль должен быть не короче 8 символов';
  return '';
}
