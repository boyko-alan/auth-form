import type { InputHTMLAttributes } from 'react';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string;
};

export function Input({ id, label, error = '', ...rest }: InputProps) {
  const errorId = `${id}-error`;

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={id}
        className={error ? 'invalid' : undefined}
        aria-invalid={error !== ''}
        aria-describedby={errorId}
        {...rest}
      />
      <p className="error" id={errorId} role="alert">
        {error}
      </p>
    </div>
  );
}
