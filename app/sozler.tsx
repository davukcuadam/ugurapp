import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Pet } from '../src/components/Pet';
import { Düymə } from '../src/components/Duyme';
import { ProgressBar } from '../src/components/ProgressBar';
import { colors, fonts, radius, spacing } from '../src/theme/tokens';
import { useUserStore } from '../src/store/user';
import { useEventsStore } from '../src/store/events';
import { XP } from '../src/lib/xp';
import { playSfx } from '../src/lib/ses';
import { X } from 'lucide-react-native';

const DATA: any = require('../assets/sozler.json');
const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);
const N = 10;

export default function SozlerOyunu() {
  const insets = useSafeAreaInsets();
  const sinif = useUserStore((s) => s.user?.sinif || 5);
  const addEvent = useEventsStore((s) => s.addEvent);
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const rounds = useMemo(() => {
    const list: { en: string; az: string }[] =
      DATA[String(sinif)]?.ing?.length >= 4 ? DATA[String(sinif)].ing : DATA['5'].ing;
    return shuffle(list).slice(0, N).map((w) => ({
      en: w.en, az: w.az,
      opts: shuffle([w.az, ...shuffle(list.filter((x) => x.az !== w.az)).slice(0, 3).map((x) => x.az)]),
    }));
  }, [sinif]);

  const r = rounds[i];
  const end = i >= rounds.length;

  const choose = (v: string) => {
    if (pick) return;
    const ok = v === r.az;
    setPick(v);
    playSfx(ok ? 'dogru' : 'sehv');
    if (ok) setScore((s) => s + 1);
    addEvent({ tip: 'cavab', fənn: 'İNG', fəsil: 'sozler', qayda: 'Sözlər', sual: r.en, düzgün: r.az, düz: ok, xp: ok ? XP.doğru : 0 });
    if (ok) setTimeout(next, 800);
  };
  const next = () => {
    setPick(null);
    setI((x) => {
      if (x + 1 >= rounds.length) addEvent({ tip: 'təkrar', fənn: 'İNG', fəsil: 'sozler', qayda: 'Sözlər', xp: XP.təkrar });
      return x + 1;
    });
  };

  return (
    <View style={[styles.c, { paddingTop: insets.top }]}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()} style={styles.x}><X size={24} color={colors.metn} /></TouchableOpacity>
        <View style={{ flex: 1 }}><ProgressBar progress={Math.min(i, rounds.length) / rounds.length} height={6} /></View>
      </View>
      {end ? (
        <View style={styles.mid}>
          <Pet size={96} talking />
          <Text style={styles.big}>{score}/{rounds.length} düzgün! 🎉</Text>
          <Text style={styles.xp}>⭐ +{XP.təkrar + score * XP.doğru} XP</Text>
          <Düymə title="Bir daha" onPress={() => { setI(0); setScore(0); setPick(null); }} style={{ marginTop: 20, width: '80%' }} />
          <Düymə title="Bitir" variant="secondary" onPress={() => router.back()} style={{ marginTop: 10, width: '80%' }} />
        </View>
      ) : (
        <View style={styles.body}>
          <Text style={styles.hint}>Bu sözün mənası nədir?</Text>
          <Text style={styles.word}>{r.en}</Text>
          {r.opts.map((v) => {
            const bg = !pick ? colors.kart : v === r.az ? '#E6F7EF' : v === pick ? '#FDECEA' : colors.kart;
            return (
              <TouchableOpacity key={v} style={[styles.opt, { backgroundColor: bg }]} onPress={() => choose(v)}>
                <Text style={styles.ot}>{v}</Text>
              </TouchableOpacity>
            );
          })}
          {pick && pick !== r.az && <Düymə title="DAVAM" onPress={next} style={{ marginTop: 12 }} />}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  c: { flex: 1, backgroundColor: colors.fon },
  top: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, gap: 12, paddingVertical: 10 },
  x: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1, padding: spacing.xxl },
  hint: { fontFamily: fonts.medium, color: colors.metn2, textAlign: 'center', marginTop: 20 },
  word: { fontFamily: fonts.extraBold, fontSize: 40, color: colors.brend, textAlign: 'center', marginVertical: 28 },
  opt: { padding: 18, borderRadius: radius.duyme, borderWidth: 1.5, borderColor: colors.cixar, marginBottom: 10 },
  ot: { fontFamily: fonts.semiBold, fontSize: 18, textAlign: 'center', color: colors.metn },
  mid: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  big: { fontFamily: fonts.bold, fontSize: 24, color: colors.metn, marginTop: 16 },
  xp: { fontFamily: fonts.semiBold, fontSize: 16, color: colors.brend, marginTop: 8 },
});
