import { create } from 'zustand';

type AuthState = {
  user: string | null;
  signIn: (login: string) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  signIn: (login) => set({ user: login }),
}));
