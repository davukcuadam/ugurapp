import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Fenn } from './user';

export interface ProgressItem {
  fənn: Fenn;
  fəsilId: string;
  tamamlananHissələr: number;
  ümumiHissələr: number;
  imtahanKeçildi: boolean;
  imtahanNəticəsi?: number;
}

interface ProgressState {
  items: ProgressItem[];
  updateProgress: (fənn: Fenn, fəsilId: string, data: Partial<ProgressItem>) => void;
  getProgress: (fənn: Fenn, fəsilId: string) => ProgressItem | undefined;
  markExamPassed: (fənn: Fenn, fəsilId: string, score: number, total?: number) => void;
  clear: () => void;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      items: [],
      updateProgress: (fənn, fəsilId, data) => {
        set((s) => {
          const existing = s.items.find((i) => i.fənn === fənn && i.fəsilId === fəsilId);
          if (existing) {
            return {
              items: s.items.map((i) =>
                i.fənn === fənn && i.fəsilId === fəsilId ? { ...i, ...data } : i
              ),
            };
          }
          return {
            items: [
              ...s.items,
              {
                fənn,
                fəsilId,
                tamamlananHissələr: 0,
                ümumiHissələr: 0,
                imtahanKeçildi: false,
                ...data,
              },
            ],
          };
        });
      },
      getProgress: (fənn, fəsilId) =>
        get().items.find((i) => i.fənn === fənn && i.fəsilId === fəsilId),
      markExamPassed: (fənn, fəsilId, score, total) => {
        get().updateProgress(fənn, fəsilId, {
          imtahanKeçildi: score >= Math.ceil((total ?? 30) * 0.8),
          imtahanNəticəsi: score,
        });
      },
      clear: () => set({ items: [] }),
    }),
    {
      name: 'ugur-progress',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
