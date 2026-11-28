import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Sinif = 5 | 6 | 7 | 8 | 9 | 10 | 11;
export type Fenn = 'AZ' | 'RİY' | 'İNG';
export type TelefonVerdisi = 'az' | 'orta' | 'çox';

export interface User {
  ad: string;
  sinif: Sinif;
  telefonVərdişi: TelefonVerdisi;
  fənlər: Fenn[];
  problemMətni: string;
  groqAçarı?: string;
  yaradılma: number;
  introGörüldü: boolean;
  onboardingTamam: boolean;
}

interface UserState {
  user: User | null;
  setUser: (u: Partial<User>) => void;
  completeOnboarding: (data: Omit<User, 'yaradılma' | 'introGörüldü' | 'onboardingTamam'>) => void;
  setGroqKey: (key: string) => void;
  setIntroSeen: () => void;
  reset: () => void;
}

const defaultUser: User = {
  ad: '',
  sinif: 5,
  telefonVərdişi: 'orta',
  fənlər: ['AZ', 'RİY', 'İNG'],
  problemMətni: '',
  yaradılma: Date.now(),
  introGörüldü: false,
  onboardingTamam: false,
};

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      setUser: (partial) => {
        const current = get().user || defaultUser;
        set({ user: { ...current, ...partial } });
      },
      completeOnboarding: (data) => {
        if (data.groqAçarı) SecureStore.setItemAsync('ugur-groq', data.groqAçarı).catch(() => {});
        set({
          user: {
            ...data,
            yaradılma: Date.now(),
            introGörüldü: true,
            onboardingTamam: true,
          },
        });
      },
      setGroqKey: (key) => {
        SecureStore.setItemAsync('ugur-groq', key).catch(() => {});
        const current = get().user;
        if (current) set({ user: { ...current, groqAçarı: key } });
      },
      setIntroSeen: () => {
        const current = get().user;
        if (current) set({ user: { ...current, introGörüldü: true } });
        else set({ user: { ...defaultUser, introGörüldü: true } });
      },
      reset: () => {
        SecureStore.deleteItemAsync('ugur-groq').catch(() => {});
        set({ user: null });
      },
    }),
    {
      name: 'ugur-user',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ((st: UserState) => ({ user: st.user ? { ...st.user, groqAçarı: undefined } : null })) as any,
      onRehydrateStorage: () => () => {
        SecureStore.getItemAsync('ugur-groq').then((k) => {
          const u = useUserStore.getState().user;
          if (k && u) useUserStore.setState({ user: { ...u, groqAçarı: k } });
        }).catch(() => {});
      },
    }
  )
);
