import { create } from 'zustand';

// AuthState = bentuk isi store: satu data dan dua action
interface AuthState {
  accessToken: string | null;
  setToken: (token: string) => void;
  logout: () => void;
}

// useAuthStore = hook untuk membca daan mengubah status login
// create = membuat store, set = alat untuk mengubah isinya
export const useAuthStore = create<AuthState>()((set) => ({
  accessToken: null, // nilai awal
  setToken: (token) => set({ accessToken: token }), // dipanggih setelah login sukses
  logout: () => set({ accessToken: null }), // kembali ke keadan belum login
}));
