import { create } from "zustand";

interface AuthState {
  username: string | null;
  setUsername: (username: string | null) => void;
  isAdmin: boolean;
  setIsAdmin: (isAdmin: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  username: null,
  setUsername: (username) => set({ username }),
  isAdmin: false,
  setIsAdmin: (isAdmin) => set({ isAdmin }),
}));
