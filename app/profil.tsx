import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Düymə } from '../src/components/Duyme';
import { colors, fonts, radius, spacing } from '../src/theme/tokens';
import { useUserStore } from '../src/store/user';
import { useEventsStore } from '../src/store/events';
import { useAyarlarStore } from '../src/store/ayarlar';
import { useProgressStore } from '../src/store/progress';
import { calcLevel, LEVEL_NAMES } from '../src/lib/xp';
import { testGroqKey } from '../src/ai/groq';
import { playMusic, stopMusic } from '../src/lib/ses';
import { X } from 'lucide-react-native';

export default function ProfilScreen() {
  const insets = useSafeAreaInsets();
  const user = useUserStore((s) => s.user);
  const setGroqKey = useUserStore((s) => s.setGroqKey);
  const resetUser = useUserStore((s) => s.reset);
  const clearEvents = useEventsStore((s) => s.clear);
  const clearProgress = useProgressStore((s) => s.clear);
  const xp = useEventsStore((s) => s.getXP());
  const streak = useEventsStore((s) => s.getStreak());
  const { musiqiAçıq, effektlərAçıq, toggleMusiqi, toggleEffektlər } = useAyarlarStore();

  const [keyInput, setKeyInput] = useState(user?.groqAçarı || '');
  const [saving, setSaving] = useState(false);

  const level = calcLevel(xp);

  const saveKey = async () => {
    if (!keyInput.trim()) return;
    setSaving(true);
    const ok = await testGroqKey(keyInput.trim());
    setSaving(false);
    if (ok) {
      setGroqKey(keyInput.trim());
      Alert.alert('Uğurlu', 'API açarı yadda saxlandı');
    } else {
      Alert.alert('Xəta', 'Açar işləmədi');
    }
  };

  const resetAll = () => {
    Alert.alert(
      'Məlumatları sıfırla',
      'Bütün progress, XP və tənzimləmələr silinəcək. Əminsən?',
      [
        { text: 'Ləğv et', style: 'cancel' },
        {
          text: 'Sıfırla',
          style: 'destructive',
          onPress: () => {
            resetUser();
            clearEvents();
            clearProgress();
            router.replace('/');
          },
        },
      ]
    );
  };

  if (!user) return null;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Profil</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <X size={24} color={colors.metn} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.avatarBig}>
          <Text style={styles.avatarLetter}>{user.ad.charAt(0).toUpperCase()}</Text>
        </View>
        <Text style={styles.name}>{user.ad}</Text>
        <Text style={styles.meta}>
          {user.sinif}-ci sinif · {LEVEL_NAMES[level] || 'Başlanğıc'}
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{xp}</Text>
            <Text style={styles.statLabel}>XP</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{streak}</Text>
            <Text style={styles.statLabel}>Streak</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{level}</Text>
            <Text style={styles.statLabel}>Səviyyə</Text>
          </View>
        </View>

        <Text style={styles.section}>API açarı</Text>
        <TextInput
          style={styles.input}
          value={keyInput}
          onChangeText={setKeyInput}
          placeholder="gsk_..."
          placeholderTextColor={colors.metn2}
          autoCapitalize="none"
        />
        <Düymə title="Yadda saxla" onPress={saveKey} loading={saving} style={{ marginTop: 10 }} />

        <Text style={styles.section}>Səs</Text>
        <TouchableOpacity style={styles.toggle} onPress={() => {
          toggleMusiqi();
          if (musiqiAçıq) stopMusic();
          else playMusic();
        }}>
          <Text style={styles.toggleText}>Musiqi</Text>
          <Text style={styles.toggleVal}>{musiqiAçıq ? 'Açıq' : 'Bağlı'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toggle} onPress={toggleEffektlər}>
          <Text style={styles.toggleText}>Effektlər</Text>
          <Text style={styles.toggleVal}>{effektlərAçıq ? 'Açıq' : 'Bağlı'}</Text>
        </TouchableOpacity>

        <Text style={styles.section}>Digər</Text>
        <TouchableOpacity style={styles.toggle} onPress={() => router.push('/intro')}>
          <Text style={styles.toggleText}>İntronu izlə</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.toggle, { marginTop: 8 }]} onPress={resetAll}>
          <Text style={[styles.toggleText, { color: colors.sehv }]}>Məlumatları sıfırla</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fon },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: 12,
  },
  title: { fontFamily: fonts.bold, fontSize: 22, color: colors.metn },
  scroll: { paddingHorizontal: spacing.lg, paddingBottom: 40, alignItems: 'center' },
  avatarBig: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.brend,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  avatarLetter: { fontFamily: fonts.bold, fontSize: 32, color: colors.white },
  name: { fontFamily: fonts.bold, fontSize: 22, color: colors.metn, marginTop: 12 },
  meta: { fontFamily: fonts.medium, fontSize: 14, color: colors.metn2, marginTop: 4 },
  statsRow: { flexDirection: 'row', gap: 16, marginTop: 24, marginBottom: 8 },
  statBox: {
    backgroundColor: colors.kart,
    borderRadius: radius.kart,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  statNum: { fontFamily: fonts.bold, fontSize: 20, color: colors.brend },
  statLabel: { fontFamily: fonts.medium, fontSize: 12, color: colors.metn2, marginTop: 2 },
  section: {
    alignSelf: 'flex-start',
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.metn2,
    marginTop: 28,
    marginBottom: 10,
  },
  input: {
    width: '100%',
    height: 48,
    backgroundColor: colors.kart,
    borderRadius: radius.input,
    paddingHorizontal: 14,
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.metn,
    borderWidth: 1,
    borderColor: colors.cixar,
  },
  toggle: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.kart,
    padding: 16,
    borderRadius: radius.kart,
    marginBottom: 8,
  },
  toggleText: { fontFamily: fonts.medium, fontSize: 15, color: colors.metn },
  toggleVal: { fontFamily: fonts.semiBold, fontSize: 14, color: colors.brend },
});
