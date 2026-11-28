import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Pet } from '../src/components/Pet';
import { Düymə } from '../src/components/Duyme';
import { ProgressBar } from '../src/components/ProgressBar';
import { colors, fonts, radius, spacing } from '../src/theme/tokens';
import { useUserStore, Fenn } from '../src/store/user';
import { useEventsStore } from '../src/store/events';
import { getMüfredat } from '../src/data/mufredat';
import { Sual } from '../src/data/mufredat/types';
import { XP } from '../src/lib/xp';
import { playSfx } from '../src/lib/ses';
import { X } from 'lucide-react-native';

type Item = { q: Sual; fənn: Fenn; fəsil: string; qayda: string };
const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);

export default function TekrarTest() {
  const { qayda } = useLocalSearchParams<{ qayda: string }>();
  const insets = useSafeAreaInsets();
  const user = useUserStore((s) => s.user);
  const addEvent = useEventsStore((s) => s.addEvent);
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const items = useMemo(() => {
    const names = qayda === '*' ? useEventsStore.getState().getWeakRules().map((w) => w.qayda) : [qayda];
    const out: Item[] = [];
    (user?.fənlər || []).forEach((f) =>
      getMüfredat(user?.sinif || 5, f).fəsillər.forEach((fs) =>
        fs.hissələr.forEach((h) => {
          if (!names.includes(h.ad) || fs.hazir === false) return;
          h.suallar.forEach((q) => out.push({ q, fənn: f, fəsil: fs.id, qayda: h.ad }));
          if (fs.gen) for (let k = 0; k < 4; k++) out.push({ q: fs.gen(), fənn: f, fəsil: fs.id, qayda: h.ad });
        })
      )
    );
    return shuffle(out.filter((x) => x.q.variantlar && typeof x.q.cavab === 'number')).slice(0, 10);
  }, [qayda, user]);

  const it = items[i];
  const end = i >= items.length;

  const choose = (k: number) => {
    if (pick !== null || !it) return;
    const ok = k === it.q.cavab;
    setPick(k);
    playSfx(ok ? 'dogru' : 'sehv');
    if (ok) setScore((s) => s + 1);
    addEvent({ tip: 'cavab', fənn: it.fənn, fəsil: it.fəsil, qayda: it.qayda, sual: it.q.sual, seçim: it.q.variantlar?.[k], düzgün: it.q.variantlar?.[it.q.cavab as number], düz: ok, xp: ok ? XP.doğru : 0 });
    if (ok) setTimeout(next, 800);
  };
  const next = () => {
    setPick(null);
    setI((x) => {
      if (x + 1 >= items.length) addEvent({ tip: 'təkrar', fənn: it.fənn, fəsil: it.fəsil, qayda: it.qayda, xp: XP.təkrar });
      return x + 1;
    });
  };

  return (
    <View style={[styles.c, { paddingTop: insets.top }]}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()} style={styles.x}><X size={24} color={colors.metn} /></TouchableOpacity>
        <View style={{ flex: 1 }}><ProgressBar progress={items.length ? Math.min(i, items.length) / items.length : 0} height={6} /></View>
      </View>
      {items.length === 0 ? (
        <View style={styles.mid}><Pet size={80} /><Text style={styles.big}>Bu mövzu üçün təkrar sual tapılmadı.</Text>
          <Düymə title="Geri" onPress={() => router.back()} style={{ marginTop: 20, width: '80%' }} /></View>
      ) : end ? (
        <View style={styles.mid}>
          <Pet size={96} talking />
          <Text style={styles.big}>{score}/{items.length} düzgün! 🎉</Text>
          <Text style={styles.xp}>⭐ +{XP.təkrar + score * XP.doğru} XP</Text>
          <Düymə title="Bitir" onPress={() => router.back()} style={{ marginTop: 20, width: '80%' }} />
        </View>
      ) : (
        <View style={styles.body}>
          <Text style={styles.hint}>🔄 {it.qayda}</Text>
          <Text style={styles.q}>{it.q.sual}</Text>
          {it.q.variantlar?.map((v, k) => {
            const ok = k === it.q.cavab;
            const bg = pick === null ? colors.kart : ok ? '#E6F7EF' : pick === k ? '#FDECEA' : colors.kart;
            return (
              <TouchableOpacity key={k} accessibilityRole="button" style={[styles.opt, { backgroundColor: bg }]} onPress={() => choose(k)}>
                <Text style={styles.ot}>{v}</Text>
              </TouchableOpacity>
            );
          })}
          {pick !== null && pick !== it.q.cavab && (
            <>
              {!!it.q.izah && <Text style={styles.why}>{it.q.izah}</Text>}
              <Düymə title="DAVAM" onPress={next} style={{ marginTop: 12 }} />
            </>
          )}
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
  hint: { fontFamily: fonts.semiBold, fontSize: 13, color: colors.brend, marginBottom: 12 },
  q: { fontFamily: fonts.semiBold, fontSize: 20, color: colors.metn, lineHeight: 28, marginBottom: 20 },
  opt: { minHeight: 56, justifyContent: 'center', padding: 16, borderRadius: radius.duyme, borderWidth: 1.5, borderColor: colors.cixar, marginBottom: 10 },
  ot: { fontFamily: fonts.medium, fontSize: 16, color: colors.metn },
  why: { fontFamily: fonts.regular, fontSize: 14, color: colors.metn2, lineHeight: 20, marginTop: 6 },
  mid: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  big: { fontFamily: fonts.bold, fontSize: 22, color: colors.metn, marginTop: 16, textAlign: 'center' },
  xp: { fontFamily: fonts.semiBold, fontSize: 16, color: colors.brend, marginTop: 8 },
});
