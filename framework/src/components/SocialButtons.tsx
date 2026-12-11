import { Button } from './Button';

const PROVIDERS = ['Google', 'GitHub'];

export function SocialButtons() {
  return (
    <div className="social" role="group" aria-label="Вход через соцсети">
      {PROVIDERS.map((name) => (
        <Button key={name} variant="social">
          Войти через {name}
        </Button>
      ))}
    </div>
  );
}
