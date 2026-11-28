import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Pet } from '../src/components/Pet';
import { Düymə } from '../src/components/Duyme';
import { colors, fonts, radius, spacing } from '../src/theme/tokens';
import { useUserStore } from '../src/store/user';
import { useQeydStore } from '../src/store/qeyd';
import { callGroq } from '../src/ai/groq';
import { onsartPrompt } from '../src/ai/promptlar';
import { findOnsart, makeQuiz, Onsart } from '../src/data/onsart';
import { playSfx } from '../src/lib/ses';
import { X } from 'lucide-react-native';

export default function OnsartScreen() {
  const { fenn, qayda } = useLocalSearchParams<{ fenn: string; qayda: string }>();
  const insets = useSafeAreaInsets();
  const user = useUserStore((s) => s.user);
  const addNote = useQeydStore((s) => s.add);
  const [data, setData] = useState<Onsart | null>(null);
  const [loading, setLoading] = useState(true);
  const [quiz, setQuiz] = useState<ReturnType<typeof makeQuiz> | null>(null);
  const [done, setDone] = useState(0);
  const [pick, setPick] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
      let o = findOnsart(fenn, qayda);
      if (!o) {
        const r = await callGroq(
          [{ role: 'system', content: onsartPrompt({ fənn: fenn, qayda, sinif: user?.sinif || 5 }) }],
          { max_tokens: 300 }
        );
        const ok = r && r !== 'LIMIT';
        const lines = ok ? r!.split('\n').filter(Boolean) : [];
        o = {
          ad: ok ? lines[0] : 'Ön mövzu',
          izah: ok ? lines.slice(1).join('\n') : 'İndi izah yükləyə bilmədim. Profildə AI açarını yoxla.',
          nümunə: '',
        };
      }
      addNote(`${qayda.slice(0, 40)} üçün "${o.ad}" öyrədildi`);
      setData(o);
      if (o.quiz) setQuiz(makeQuiz(o.quiz));
      setLoading(false);
    })();
  }, []);

  const answer = (i: number) => {
    if (!quiz || pick !== null) return;
    setPick(i);
    const ok = quiz.variantlar[i] === quiz.cavab;
    playSfx(ok ? 'dogru' : 'sehv');
    setTimeout(() => {
      setPick(null);
      if (ok) { setDone((d) => d + 1); setQuiz(makeQuiz(data!.quiz!)); }
    }, 900);
  };

  const finished = !data?.quiz || done >= 3;

  return (
    <View style={[styles.c, { paddingTop: insets.top }]}>
      <TouchableOpacity onPress={() => router.back()} style={styles.x}><X size={24} color={colors.metn} /></TouchableOpacity>
      {loading ? (
        <View style={styles.mid}><ActivityIndicator color={colors.brend} /><Text style={styles.sm}>Əvvəl nə lazım olduğuna baxıram...</Text></View>
      ) : (
        <ScrollView contentContainerStyle={styles.body}>
          <Pet size={72} talking />
          <Text style={styles.badge}>📘 ƏVVƏL BUNU ÖYRƏNƏK</Text>
          <Text style={styles.h}>{data?.ad}</Text>
          <Text style={styles.t}>{data?.izah}</Text>
          {!!data?.nümunə && <Text style={styles.ex}>{data.nümunə}</Text>}
          {quiz && !finished && (
            <View style={{ marginTop: 20 }}>
              <Text style={styles.q}>{quiz.sual}  ({done}/3)</Text>
              {quiz.variantlar.map((v, i) => {
                const ok = v === quiz.cavab;
                const bg = pick === null ? colors.kart : ok ? '#E6F7EF' : pick === i ? '#FDECEA' : colors.kart;
                return (
                  <TouchableOpacity key={i} style={[styles.opt, { backgroundColor: bg }]} onPress={() => answer(i)}>
                    <Text style={styles.ot}>{v}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
          {finished && <Düymə title="DƏRSƏ QAYIT" onPress={() => router.back()} style={{ marginTop: 28 }} />}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  c: { flex: 1, backgroundColor: colors.fon },
  x: { width: 40, height: 40, margin: 12, alignItems: 'center', justifyContent: 'center' },
  mid: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  sm: { fontFamily: fonts.medium, color: colors.metn2 },
  body: { padding: spacing.xxl, alignItems: 'center' },
  badge: { fontFamily: fonts.semiBold, fontSize: 13, color: colors.brend, marginTop: 12 },
  h: { fontFamily: fonts.bold, fontSize: 24, color: colors.metn, marginVertical: 10, textAlign: 'center' },
  t: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 26, color: colors.metn },
  ex: { fontFamily: fonts.semiBold, fontSize: 16, color: colors.brend, marginTop: 14 },
  q: { fontFamily: fonts.bold, fontSize: 22, color: colors.metn, textAlign: 'center', marginBottom: 14 },
  opt: { padding: 16, borderRadius: radius.duyme, borderWidth: 1.5, borderColor: colors.cixar, marginBottom: 10, minWidth: 220 },
  ot: { fontFamily: fonts.semiBold, fontSize: 17, textAlign: 'center', color: colors.metn },
});
