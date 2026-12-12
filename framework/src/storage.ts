const STORAGE_KEY = 'savedLogin';

// Пароль не сохраняется никогда. Сохраняется только логин 
// С галочкой «Сохранять сессию» в localStorage
// Без неё в sessionStorage
export function saveLogin(login: string, remember: boolean): void {
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(STORAGE_KEY);
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(STORAGE_KEY, login);
}

export function loadLogin(): { login: string; remembered: boolean } | null {
  const persistent = localStorage.getItem(STORAGE_KEY);
  if (persistent) return { login: persistent, remembered: true };
  const session = sessionStorage.getItem(STORAGE_KEY);
  return session ? { login: session, remembered: false } : null;
}
