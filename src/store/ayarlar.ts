import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AyarlarState {
  musiqiAçıq: boolean;
  effektlərAçıq: boolean;
  toggleMusiqi: () => void;
  toggleEffektlər: () => void;
  setMusiqi: (v: boolean) => void;
  setEffektlər: (v: boolean) => void;
}

export const useAyarlarStore = create<AyarlarState>()(
  persist(
    (set) => ({
      musiqiAçıq: true,
      effektlərAçıq: true,
      toggleMusiqi: () => set((s) => ({ musiqiAçıq: !s.musiqiAçıq })),
      toggleEffektlər: () => set((s) => ({ effektlərAçıq: !s.effektlərAçıq })),
      setMusiqi: (v) => set({ musiqiAçıq: v }),
      setEffektlər: (v) => set({ effektlərAçıq: v }),
    }),
    {
      name: 'ugur-ayarlar',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
