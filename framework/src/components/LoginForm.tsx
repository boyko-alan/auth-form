import { useState } from 'react';
import type { SyntheticEvent } from 'react';
import { loadLogin, saveLogin } from '../storage';
import { useAuthStore } from '../store';
import { validateEmail, validatePassword } from '../validation';
import { Button } from './Button';
import { Input } from './Input';

const CORRECT_LOGIN = 'user@example.com';
const CORRECT_PASSWORD = 'password123';

type Message = { text: string; type: 'error' | 'success' } | null;
type LoginFormProps = { onSuccess?: () => void };

export function LoginForm({ onSuccess }: LoginFormProps) {
  const signIn = useAuthStore((state) => state.signIn);
  const [saved] = useState(loadLogin);
  const [email, setEmail] = useState(saved?.login ?? '');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(saved?.remembered ?? false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [shaking, setShaking] = useState(false);
  const [message, setMessage] = useState<Message>(
    saved ? { text: `С возвращением, ${saved.login}!`, type: 'success' } : null,
  );

  const handleSubmit = (event: SyntheticEvent) => {
    event.preventDefault();

    const login = email.trim();
    const emailMessage = validateEmail(login);
    const passwordMessage = validatePassword(password);
    setEmailError(emailMessage);
    setPasswordError(passwordMessage);

    // 1. Поля заполнены неправильно
    if (emailMessage || passwordMessage) {
      setMessage({ text: 'Исправьте ошибки в форме', type: 'error' });
      setShaking(true);
      return;
    }

    // 2. Поля верны, но пара не совпала
    if (login !== CORRECT_LOGIN || password !== CORRECT_PASSWORD) {
      setMessage({ text: 'Неверная почта или пароль', type: 'error' });
      setShaking(true);
      return;
    }

    // 3. Всё верно
    saveLogin(login, remember);
    signIn(login);
    setMessage({ text: `Вход выполнен. Добро пожаловать, ${login}!`, type: 'success' });
    setPassword('');
    onSuccess?.();
  };

  return (
    <form
      id="login-form"
      noValidate
      className={shaking ? 'shake' : undefined}
      onAnimationEnd={() => setShaking(false)}
      onSubmit={handleSubmit}
    >
      <Input
        id="email"
        label="Электронная почта"
        type="email"
        autoComplete="username"
        required
        value={email}
        error={emailError}
        onChange={(event) => {
          setEmail(event.target.value);
          setEmailError('');
        }}
        onBlur={() => setEmailError(validateEmail(email.trim()))}
      />

      <Input
        id="password"
        label="Пароль"
        type="password"
        autoComplete="current-password"
        minLength={8}
        required
        value={password}
        error={passwordError}
        onChange={(event) => {
          setPassword(event.target.value);
          setPasswordError('');
        }}
        onBlur={() => setPasswordError(validatePassword(password))}
      />

      <div className="field field-checkbox">
        <input
          type="checkbox"
          id="remember"
          name="remember"
          checked={remember}
          onChange={(event) => setRemember(event.target.checked)}
        />
        <label htmlFor="remember">Сохранять сессию</label>
      </div>

      <p
        className={`form-message${message ? ` is-${message.type}` : ''}`}
        id="form-message"
        role="status"
        aria-live="polite"
      >
        {message?.text}
      </p>

      <Button type="submit" variant="primary">
        Войти
      </Button>
    </form>
  );
}
