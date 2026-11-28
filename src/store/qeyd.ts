import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// AI-nın qısa yaddaşı: maks 12 qeyd, hər biri ≤90 simvol
interface QeydState {
  notes: string[];
  ctx: string;
  setCtx: (c: string) => void;
  add: (t: string) => void;
  clear: () => void;
}
export const useQeydStore = create<QeydState>()(
  persist(
    (set) => ({
      notes: [],
      ctx: '',
      setCtx: (c) => set({ ctx: c.slice(0, 500) }),
      add: (t) =>
        set((s) => {
          const n = t.trim().slice(0, 90);
          if (!n || s.notes.includes(n)) return s;
          return { notes: [...s.notes, n].slice(-12) };
        }),
      clear: () => set({ notes: [] }),
    }),
    { name: 'ugur-qeyd', storage: createJSONStorage(() => AsyncStorage) }
  )
);
