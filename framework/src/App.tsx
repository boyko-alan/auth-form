import { useState } from 'react';
import { Confetti } from './components/Confetti';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LoginForm } from './components/LoginForm';
import { Snow } from './components/Snow';
import { SocialButtons } from './components/SocialButtons';
import { prefersReducedMotion } from './effects';

export function App() {
  const [burst, setBurst] = useState(0);

  const handleSuccess = () => {
    if (!prefersReducedMotion()) setBurst((count) => count + 1);
  };

  return (
    <>
      <Snow />
      {burst > 0 && <Confetti key={burst} />}
      <Header />
      <main className="page">
        <section className="login-card">
          <h1>Вход в аккаунт</h1>
          <SocialButtons />
          <LoginForm onSuccess={handleSuccess} />
        </section>
      </main>
      <Footer />
    </>
  );
}
