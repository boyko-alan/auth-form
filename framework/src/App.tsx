import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LoginForm } from './components/LoginForm';
import { SocialButtons } from './components/SocialButtons';

export function App() {
  return (
    <>
      <Header />
      <main className="page">
        <section className="login-card">
          <h1>Вход в аккаунт</h1>
          <SocialButtons />
          <LoginForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
