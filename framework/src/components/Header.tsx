import { useAuthStore } from '../store';

export function Header() {
  const user = useAuthStore((state) => state.user);

  return (
    <header className="site-header">
      <p className="logo">Auth Form</p>
      {user && <p className="user">{user}</p>}
    </header>
  );
}
