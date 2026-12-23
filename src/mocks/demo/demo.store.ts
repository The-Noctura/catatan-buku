import { create } from 'zustand';

export type DemoMode = 'normal' | 400 | 401 | 500;

interface DemoState {
  mode: DemoMode;
  setMode: (mode: DemoMode) => void;
}

export const useDemoStore = create<DemoState>()((set) => ({
  mode: 'normal',
  setMode: (mode) => set({ mode }),
}));
