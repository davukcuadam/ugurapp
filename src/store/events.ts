import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Fenn } from './user';

export type EventTip = 'cavab' | 'izah' | 'keç' | 'hissə' | 'fəsil' | 'təkrar' | 'streak' | 'xp' | 'onsart';

export interface Event {
  id: string;
  tip: EventTip;
  ts: number;
  fənn: Fenn;
  fəsil: string;
  qayda: string;
  hissə?: number;
  sual?: string;
  seçim?: string;
  düzgün?: string;
  düz?: boolean;
  saniyə?: number;
  keçildi?: boolean;
  xp?: number;
}

interface EventsState {
  events: Event[];
  addEvent: (e: Omit<Event, 'id' | 'ts'>) => void;
  getWeakRules: (fənn?: Fenn) => { qayda: string; səhv: number; faiz: number }[];
  getStreak: () => number;
  getXP: () => number;
  getTodayEvents: () => Event[];
  clear: () => void;
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export const useEventsStore = create<EventsState>()(
  persist(
    (set, get) => ({
      events: [],
      addEvent: (e) => {
        set((s) => ({
          events: [...s.events, { ...e, id: uid(), ts: Date.now() }],
        }));
      },
      getWeakRules: (fənn) => {
        const events = get().events.filter((e) => e.tip === 'cavab' && (fənn ? e.fənn === fənn : true));
        const map: Record<string, { doğru: number; səhv: number }> = {};
        events.forEach((e) => {
          if (!map[e.qayda]) map[e.qayda] = { doğru: 0, səhv: 0 };
          if (e.düz) map[e.qayda].doğru++;
          else map[e.qayda].səhv++;
        });
        return Object.entries(map)
          .map(([qayda, v]) => ({
            qayda,
            səhv: v.səhv,
            faiz: v.doğru + v.səhv === 0 ? 0 : v.doğru / (v.doğru + v.səhv),
          }))
          .filter((x) => x.səhv > 0)
          .sort((a, b) => a.faiz - b.faiz);
      },
      getStreak: () => {
        const events = get().events.filter((e) => e.tip === 'hissə' || e.tip === 'fəsil');
        if (events.length === 0) return 0;
        const days = new Set(
          events.map((e) => {
            const d = new Date(e.ts);
            return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
          })
        );
        const sorted = Array.from(days).sort().reverse();
        let streak = 0;
        const today = new Date();
        for (let i = 0; i < sorted.length; i++) {
          const check = new Date(today);
          check.setDate(today.getDate() - i);
          const key = `${check.getFullYear()}-${check.getMonth()}-${check.getDate()}`;
          if (sorted.includes(key)) streak++;
          else break;
        }
        return streak;
      },
      getXP: () => {
        return get().events.reduce((sum, e) => sum + (e.xp || 0), 0);
      },
      getTodayEvents: () => {
        const today = new Date();
        const start = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
        return get().events.filter((e) => e.ts >= start);
      },
      clear: () => set({ events: [] }),
    }),
    {
      name: 'ugur-events',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
