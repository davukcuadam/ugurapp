import { useUserStore } from '../store/user';

const ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'openai/gpt-oss-120b';
const FALLBACK = 'llama-3.3-70b-versatile';

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export async function callGroq(
  messages: ChatMessage[],
  options?: { temperature?: number; max_tokens?: number; model?: string }
): Promise<string | null> {
  const key = useUserStore.getState().user?.groqAçarı;
  if (!key) return null;

  const body = {
    model: options?.model || MODEL,
    messages,
    temperature: options?.temperature ?? 0.4,
    max_tokens: options?.max_tokens ?? 400,
  };

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (res.status === 429) {
      return 'LIMIT';
    }
    if (!res.ok) {
      // try fallback once
      if (options?.model !== FALLBACK) {
        return callGroq(messages, { ...options, model: FALLBACK });
      }
      return null;
    }

    const data = await res.json();
    return data.choices?.[0]?.message?.content?.trim() || null;
  } catch (e) {
    console.warn('Groq error', e);
    return null;
  }
}

export async function testGroqKey(key: string): Promise<boolean> {
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: FALLBACK,
        messages: [{ role: 'user', content: 'Say "ok"' }],
        max_tokens: 5,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
