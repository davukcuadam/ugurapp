import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Pet } from '../../src/components/Pet';
import { colors, fonts, radius, spacing } from '../../src/theme/tokens';
import { useUserStore } from '../../src/store/user';
import { callGroq, ChatMessage } from '../../src/ai/groq';
import { buildMemory } from '../../src/ai/yaddas';
import { setMusicVolume, playSfx } from '../../src/lib/ses';
import { Send } from 'lucide-react-native';
import { router } from 'expo-router';
import { useQeydStore } from '../../src/store/qeyd';

interface Msg {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

export default function AIScreen() {
  const insets = useSafeAreaInsets();
  const user = useUserStore((s) => s.user);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const listRef = useRef<FlatList>(null);

  useEffect(() => {
    setMusicVolume(0.15);
  }, []);

  const send = async (text?: string) => {
    const q = (text || input).trim();
    if (!q || loading) return;
    setInput('');
    const userMsg: Msg = { id: Date.now().toString(), role: 'user', text: q };
    setMessages((m) => [...m, userMsg]);
    if (/\boyun\b/i.test(q)) {
      setMessages((m) => [...m, { id: (Date.now() + 1).toString(), role: 'assistant', text: 'Oyunu açıram 🎮' }]);
      setTimeout(() => router.push('/sozler'), 600);
      return;
    }
    setLoading(true);

    if (!user?.groqAçarı) {
      setMessages((m) => [
        ...m,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          text: 'AI açarı yoxdur. Profil menyusundan əlavə edə bilərsən. Oflayn rejimdə əsas dərslər işləyir.',
        },
      ]);
      setLoading(false);
      return;
    }

    const history: ChatMessage[] = messages.slice(-6).map((m) => ({
      role: m.role,
      content: m.text,
    }));
    const mem = buildMemory(true, history);
    mem.push({ role: 'user', content: q });

    const reply = await callGroq(mem, { max_tokens: 300 });
    setLoading(false);

    if (reply === 'LIMIT') {
      setMessages((m) => [
        ...m,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          text: 'Bu gün AI limiti doldu, sabah davam edək.',
        },
      ]);
    } else if (reply) {
      playSfx('klik', 0.2);
      const yad = reply.match(/\[YADDAŞ:\s*([^\]]+)\]/i);
      if (yad) useQeydStore.getState().add(yad[1]);
      const oyun = /\[OYUN:\s*sozler\s*\]/i.test(reply);
      const clean = reply.replace(/\[(YADDAŞ|OYUN):[^\]]*\]/gi, '').trim();
      setMessages((m) => [
        ...m,
        { id: (Date.now() + 1).toString(), role: 'assistant', text: clean || 'Oyunu açıram 🎮' },
      ]);
      if (oyun) setTimeout(() => router.push('/sozler'), 700);
    } else {
      setMessages((m) => [
        ...m,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          text: 'Bağlantı olmadı. Yenidən yoxlayaq?',
        },
      ]);
    }
  };

  const quick = ['Bu qaydanı izah et', 'Məsələ göstər', 'Oyun aç'];

  return (
    <KeyboardAvoidingView
      style={[styles.container, { paddingTop: insets.top }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      <View style={styles.header}>
        <Pet size={36} talking={loading} />
        <Text style={styles.title}>Uğur AI</Text>
      </View>

      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.list}
        onContentSizeChange={() => listRef.current?.scrollToEnd()}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Pet size={72} />
            <Text style={styles.emptyText}>Nə soruşmaq istəyirsən?</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.role === 'user' ? styles.userBubble : styles.aiBubble,
            ]}
          >
            <Text
              style={[
                styles.bubbleText,
                item.role === 'user' && { color: colors.white },
              ]}
            >
              {item.text}
            </Text>
          </View>
        )}
      />

      {loading && (
        <View style={styles.loading}>
          <ActivityIndicator color={colors.brend} size="small" />
          <Text style={styles.loadingText}>Fikirləşir...</Text>
        </View>
      )}

      <View style={styles.quickRow}>
        {quick.map((q) => (
          <TouchableOpacity key={q} style={styles.quick} onPress={() => send(q)}>
            <Text style={styles.quickText}>{q}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={[styles.inputRow, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Nə soruşmaq istəyirsən?"
          placeholderTextColor={colors.metn2}
          onSubmitEditing={() => send()}
        />
        <TouchableOpacity style={styles.send} onPress={() => send()} disabled={!input.trim()}>
          <Send size={20} color={colors.white} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fon },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: spacing.lg,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.cixar,
  },
  title: { fontFamily: fonts.bold, fontSize: 18, color: colors.metn },
  list: { padding: spacing.lg, paddingBottom: 20 },
  empty: { alignItems: 'center', marginTop: 80 },
  emptyText: { fontFamily: fonts.medium, color: colors.metn2, marginTop: 12 },
  bubble: {
    maxWidth: '82%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 10,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: colors.brend,
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    alignSelf: 'flex-start',
    backgroundColor: colors.kart,
    borderBottomLeftRadius: 4,
  },
  bubbleText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.metn,
    lineHeight: 20,
  },
  loading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: spacing.lg,
    marginBottom: 8,
  },
  loadingText: { fontFamily: fonts.medium, fontSize: 13, color: colors.metn2 },
  quickRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: 8,
    marginBottom: 8,
  },
  quick: {
    backgroundColor: colors.cixar,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.cip,
  },
  quickText: { fontFamily: fonts.medium, fontSize: 12, color: colors.metn },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    gap: 10,
  },
  input: {
    flex: 1,
    height: 48,
    backgroundColor: colors.kart,
    borderRadius: radius.input,
    paddingHorizontal: 14,
    fontFamily: fonts.regular,
    fontSize: 15,
    color: colors.metn,
    borderWidth: 1,
    borderColor: colors.cixar,
  },
  send: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.brend,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
