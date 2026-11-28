import { useUserStore } from '../store/user';
import { useEventsStore } from '../store/events';
import { ChatMessage } from './groq';
import { useQeydStore } from '../store/qeyd';

export function buildMemory(includeChat = false, chatHistory: ChatMessage[] = []): ChatMessage[] {
  const user = useUserStore.getState().user;
  const events = useEventsStore.getState();
  const weak = events.getWeakRules().slice(0, 3);
  const streak = events.getStreak();
  const xp = events.getXP();

  const system: ChatMessage = {
    role: 'system',
    content: `Sən Uğur Akademi köməkçisisən. Azərbaycanca, qısa, yumşaq danış.
Profil: ${user?.ad || 'Şagird'}, ${user?.sinif || 5}-ci sinif.
Fənlər: ${(user?.fənlər || []).join(', ')}.
Problem: ${user?.problemMətni || 'yox'}.
Streak: ${streak}, XP: ${xp}.
Zəif qaydalar: ${weak.map((w) => w.qayda).join(', ') || 'yox'}.
Son baxdığı sual: ${useQeydStore.getState().ctx || 'yox'}.
Yaddaş qeydləri: ${useQeydStore.getState().notes.join('; ') || 'yox'}.
Heç vaxt mühakimə etmə. Maksimum qısa cavab ver.
Şagird bir mövzunu bilmirəm desə, əvvəl onun ən asan ön mövzusunu 2 cümlə ilə öyrət (məs. bölmədə problem varsa əvvəl vurma).
Şagirdin haqqında yeni vacib bir şey öyrənsən cavabın sonuna [YADDAŞ: ən çox 10 söz] yaz.
Şagird oyun istəsə cavabın sonuna [OYUN:sozler] yaz.`,
  };

  const messages: ChatMessage[] = [system];

  if (includeChat && chatHistory.length) {
    messages.push(...chatHistory.slice(-6));
  }

  return messages;
}
