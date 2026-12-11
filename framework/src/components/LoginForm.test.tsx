import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { LoginForm } from './LoginForm';

describe('LoginForm', () => {
  it('показывает ошибки при отправке пустой формы', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(screen.getByText('Введите почту')).toBeInTheDocument();
    expect(screen.getByText('Введите пароль')).toBeInTheDocument();
  });

  it('показывает ошибку при неверной паре логин-пароль', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText('Электронная почта'), 'user@example.com');
    await user.type(screen.getByLabelText('Пароль'), 'wrongpass1');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(screen.getByText('Неверная почта или пароль')).toBeInTheDocument();
  });

  it('пускает при верных данных и запоминает логин', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText('Электронная почта'), 'user@example.com');
    await user.type(screen.getByLabelText('Пароль'), 'password123');
    await user.click(screen.getByLabelText('Сохранять сессию'));
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(screen.getByText(/Вход выполнен/)).toBeInTheDocument();
    expect(localStorage.getItem('savedLogin')).toBe('user@example.com');
  });
});
