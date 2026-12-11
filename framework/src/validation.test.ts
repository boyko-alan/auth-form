import { describe, expect, it } from 'vitest';
import { validateEmail, validatePassword } from './validation';

describe('validateEmail', () => {
  it('просит ввести почту, если поле пустое', () => {
    expect(validateEmail('')).toBe('Введите почту');
  });

  it('отклоняет адрес без символа @', () => {
    expect(validateEmail('abc')).toBe('Введите корректный адрес почты');
  });

  it('принимает корректный адрес', () => {
    expect(validateEmail('user@example.com')).toBe('');
  });
});

describe('validatePassword', () => {
  it('просит ввести пароль, если поле пустое', () => {
    expect(validatePassword('')).toBe('Введите пароль');
  });

  it('отклоняет пароль короче 8 символов', () => {
    expect(validatePassword('short')).toBe('Пароль должен быть не короче 8 символов');
  });

  it('принимает пароль из 8 и более символов', () => {
    expect(validatePassword('password123')).toBe('');
  });
});
