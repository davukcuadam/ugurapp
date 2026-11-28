import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
  withSpring,
} from 'react-native-reanimated';
import { ProgressBar } from '../../../src/components/ProgressBar';
import { Düymə } from '../../../src/components/Duyme';
import { Pet } from '../../../src/components/Pet';
import { colors, fonts, radius, spacing } from '../../../src/theme/tokens';
import { useUserStore, Fenn } from '../../../src/store/user';
import { useEventsStore } from '../../../src/store/events';
import { useProgressStore } from '../../../src/store/progress';
import { getFəsil, getHissə } from '../../../src/data/mufredat';
import { Sual } from '../../../src/data/mufredat/types';
import { XP } from '../../../src/lib/xp';
import { setMusicVolume, playSfx } from '../../../src/lib/ses';
import { X } from 'lucide-react-native';
import { callGroq } from '../../../src/ai/groq';
import { buildMemory } from '../../../src/ai/yaddas';
import { useQeydStore } from '../../../src/store/qeyd';

type Step = 'izah' | 'sual' | 'hisse-bitdi' | 'anladin';

export default function DersScreen() {
  const { fenn, fesil } = useLocalSearchParams<{ fenn: string; fesil: string }>();
  const insets = useSafeAreaInsets();
  const user = useUserStore((s) => s.user);
  const addEvent = useEventsStore((s) => s.addEvent);
  const updateProgress = useProgressStore((s) => s.updateProgress);

  const fənn = fenn as Fenn;
  const sinif = user?.sinif || 5;
  const fəsilData = useMemo(() => getFəsil(sinif, fənn, fesil), [sinif, fənn, fesil]);

  const [hissəIdx, setHissəIdx] = useState(0);
  const [sualIdx, setSualIdx] = useState(0);
  const [step, setStep] = useState<Step>('izah');
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [doğruSay, setDoğruSay] = useState(0);
  const [streakCorrect, setStreakCorrect] = useState(0);
  const [aiText, setAiText] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const shake = useSharedValue(0);

  useEffect(() => {
    setMusicVolume(0.07);
  }, []);

  if (!fəsilData || !user) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Fəsil tapılmadı</Text>
        <Düymə title="Geri" onPress={() => router.back()} />
      </View>
    );
  }

  const hissə = fəsilData.hissələr[hissəIdx];
  const sual: Sual | undefined = hissə?.suallar[sualIdx];

  // Sual, seçim, düzgün cavab və son səhvlər AI-a avtomatik göndərilir
  const askAI = async () => {
    if (!sual || aiLoading) return;
    setAiLoading(true);
    setAiText('');
    const dz = typeof sual.cavab === 'number' ? sual.variantlar?.[sual.cavab] : String(sual.cavab);
    const sehvlər = useEventsStore.getState().events
      .filter((e) => e.tip === 'cavab' && e.qayda === hissə.ad && !e.düz).slice(-3)
      .map((e) => `${e.sual} → ${e.seçim}`).join('; ');
    const ctx = `Mövzu: ${hissə.ad}. Sual: ${sual.sual}. Variantlar: ${sual.variantlar?.join(' | ')}. Şagirdin seçimi: ${selected !== null ? sual.variantlar?.[selected] : 'hələ seçməyib'}. Düzgün cavab: ${dz}. Son səhvləri: ${sehvlər || 'yox'}.`;
    useQeydStore.getState().setCtx(ctx);
    const mem = buildMemory(false);
    mem.push({ role: 'user', content: `${ctx}\nŞagird kömək istəyir. Düzgün cavabı birbaşa demə: 2 cümləlik ipucu ver. Səhv seçibsə niyə səhv olduğunu sadə izah et.` });
    const r = await callGroq(mem, { max_tokens: 250 });
    setAiLoading(false);
    setAiText(r === 'LIMIT' ? 'Bu gün AI limiti doldu.' : r ?? (user?.groqAçarı ? 'Bağlantı olmadı, yenidən yoxla.' : 'AI açarı yoxdur. Profildən əlavə edə bilərsən.'));
  };
  const totalSteps = (fəsilData.hissələr.length * 6) + 1; // rough
  const currentProgress =
    (hissəIdx * 6 + (step === 'izah' ? 0 : step === 'sual' ? sualIdx + 1 : 5)) /
    (fəsilData.hissələr.length * 6);

  const questionCount =
    user.telefonVərdişi === 'çox' ? Math.min(3, hissə?.suallar.length || 3) : 5;

  const handleCheck = () => {
    if (selected === null || !sual) return;
    const correct = selected === sual.cavab;
    setIsCorrect(correct);
    setChecked(true);

    addEvent({
      tip: 'cavab',
      fənn,
      fəsil: fesil,
      qayda: hissə.ad,
      hissə: hissəIdx,
      sual: sual.sual,
      seçim: sual.variantlar?.[selected],
      düzgün: typeof sual.cavab === 'number' ? sual.variantlar?.[sual.cavab as number] : String(sual.cavab),
      düz: correct,
      xp: correct ? XP.doğru : 0,
    });

    if (correct) {
      playSfx(streakCorrect >= 2 ? 'dogru' : 'dogru');
      setDoğruSay((d) => d + 1);
      setStreakCorrect((s) => s + 1);
      setTimeout(() => nextSual(), 900);
    } else {
      playSfx('sehv');
      setStreakCorrect(0);
      shake.value = withSequence(
        withTiming(4, { duration: 50 }),
        withTiming(-4, { duration: 50 }),
        withTiming(4, { duration: 50 }),
        withTiming(0, { duration: 50 })
      );
    }
  };

  const nextSual = () => {
    setAiText('');
    setSelected(null);
    setChecked(false);
    if (sualIdx + 1 >= questionCount || sualIdx + 1 >= (hissə?.suallar.length || 0)) {
      // hissə bitdi
      addEvent({
        tip: 'hissə',
        fənn,
        fəsil: fesil,
        qayda: hissə.ad,
        hissə: hissəIdx,
        xp: XP.hissə,
      });
      updateProgress(fənn, fesil, {
        tamamlananHissələr: hissəIdx + 1,
        ümumiHissələr: fəsilData.hissələr.length,
      });
      playSfx('hisse');
      setStep('hisse-bitdi');
    } else {
      setSualIdx((i) => i + 1);
    }
  };

  const nextHisse = () => {
    if (hissəIdx + 1 >= fəsilData.hissələr.length) {
      setStep('anladin');
    } else {
      setHissəIdx((i) => i + 1);
      setSualIdx(0);
      setDoğruSay(0);
      setStep('izah');
    }
  };

  const finish = (anladı: boolean) => {
    addEvent({
      tip: 'izah',
      fənn,
      fəsil: fesil,
      qayda: hissə.ad,
      keçildi: !anladı,
    });
    // go to exam or back
    router.replace(`/(tabs)/yol`);
  };

  const shakeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shake.value }],
  }));

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Top bar */}
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()} style={styles.close}>
          <X size={24} color={colors.metn} />
        </TouchableOpacity>
        <View style={styles.progressWrap}>
          <ProgressBar progress={currentProgress} height={6} />
        </View>
        <Text style={styles.progressText}>
          {hissəIdx + 1}/{fəsilData.hissələr.length}
        </Text>
      </View>

      {step === 'izah' && hissə && (
        <ScrollView contentContainerStyle={styles.body}>
          <Text style={styles.badge}>📘 QAYDA · {hissə.ad}</Text>
          <Text style={styles.izah}>{hissə.izah}</Text>
          {hissə.nümunə && (
            <View style={styles.examples}>
              {hissə.nümunə.map(([en, az], i) => (
                <Text key={i} style={styles.ex}>
                  {en}  →  {az}
                </Text>
              ))}
            </View>
          )}
          <View style={styles.footer}>
            <Düymə title="ANLADIM" onPress={() => setStep('sual')} />
            <TouchableOpacity
              onPress={() => {
                addEvent({ tip: 'onsart', fənn, fəsil: fesil, qayda: hissə.ad });
                router.push(`/onsart?fenn=${encodeURIComponent(fənn)}&qayda=${encodeURIComponent(fəsilData.ad + ' ' + hissə.ad)}`);
              }}
              style={{ marginTop: 12, alignItems: 'center' }}
            >
              <Text style={[styles.skip, { color: colors.brend }]}>🤔 Bunu bilmirəm — əvvəl nə lazımdır?</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                addEvent({ tip: 'keç', fənn, fəsil: fesil, qayda: hissə.ad, keçildi: true });
                setStep('sual');
              }}
              style={{ marginTop: 12, alignItems: 'center' }}
            >
              <Text style={styles.skip}>Keç →</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}

      {step === 'sual' && sual && (
        <View style={styles.body}>
          <Text style={styles.badge}>📘 {hissə.ad}</Text>
          <Text style={styles.question}>{sual.sual}</Text>
          <Animated.View style={[styles.options, shakeStyle]}>
            {sual.variantlar?.map((v, i) => {
              let bg = colors.kart;
              let border = colors.cixar;
              let textC = colors.metn;
              if (checked) {
                if (i === sual.cavab) {
                  bg = '#E6F7EF';
                  border = colors.dogru;
                  textC = colors.dogru;
                } else if (i === selected) {
                  bg = '#FDECEA';
                  border = colors.sehv;
                  textC = colors.sehv;
                }
              } else if (selected === i) {
                border = colors.brend;
                bg = '#E8F1FB';
              }
              return (
                <TouchableOpacity
                  key={i}
                  accessibilityRole="button"
                  accessibilityLabel={`Variant ${String.fromCharCode(65 + i)}: ${v}`}
                  style={[styles.option, { minHeight: 56 }, { backgroundColor: bg, borderColor: border }]}
                  onPress={() => !checked && setSelected(i)}
                  disabled={checked}
                >
                  <Text style={[styles.optionText, { color: textC }]}>
                    {String.fromCharCode(65 + i)})  {v}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </Animated.View>
          {checked && !isCorrect && sual.izah && (
            <Text style={styles.why}>{sual.izah}</Text>
          )}
          <TouchableOpacity
            onPress={askAI}
            accessibilityRole="button"
            accessibilityLabel="AI-dan kömək istə"
            style={{ marginTop: 14, alignSelf: 'flex-start', backgroundColor: '#E8F1FB', paddingHorizontal: 14, paddingVertical: 10, borderRadius: radius.cip }}
          >
            <Text style={{ fontFamily: fonts.semiBold, fontSize: 13, color: colors.brend }}>
              {aiLoading ? '🤖 Fikirləşir...' : '🤖 AI-dan kömək'}
            </Text>
          </TouchableOpacity>
          {!!aiText && (
            <View style={{ marginTop: 10, backgroundColor: colors.kart, borderRadius: radius.kart, padding: 14, borderWidth: 1, borderColor: colors.cixar }}>
              <Text style={{ fontFamily: fonts.regular, fontSize: 14, lineHeight: 21, color: colors.metn }}>{aiText}</Text>
            </View>
          )}
          <View style={styles.footer}>
            {!checked ? (
              <Düymə title="YOXLA" onPress={handleCheck} disabled={selected === null} />
            ) : !isCorrect ? (
              <Düymə title="DAVAM" onPress={nextSual} />
            ) : null}
          </View>
        </View>
      )}

      {step === 'hisse-bitdi' && (
        <View style={styles.center}>
          <Pet size={96} talking />
          <Text style={styles.big}>
            {doğruSay}/{questionCount} düzgün!
          </Text>
          <Text style={styles.xp}>⭐ +{XP.hissə + doğruSay * XP.doğru} XP</Text>
          <Düymə
            title={hissəIdx + 1 >= fəsilData.hissələr.length ? 'Bitir' : 'Növbəti hissə'}
            onPress={nextHisse}
            style={{ marginTop: 24, width: '80%' }}
          />
        </View>
      )}

      {step === 'anladin' && (
        <View style={styles.center}>
          <Pet size={96} />
          <Text style={styles.big}>Səncə bu qaydanı anladın?</Text>
          <TouchableOpacity style={styles.choice} onPress={() => finish(true)}>
            <Text style={styles.choiceText}>HƏ, ANLADIM  ★★★★☆</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.choice} onPress={() => finish(false)}>
            <Text style={styles.choiceText}>BİRAZ, TƏKRAR LAZIM</Text>
          </TouchableOpacity>
          <Düymə
            title="Fəsildə davam et"
            onPress={() => router.push(`/imtahan/${fənn}/${fesil}`)}
            style={{ marginTop: 20, width: '80%' }}
            variant="secondary"
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fon },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: 10,
    gap: 12,
  },
  close: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  progressWrap: { flex: 1 },
  progressText: { fontFamily: fonts.medium, fontSize: 13, color: colors.metn2 },
  body: { flex: 1, paddingHorizontal: spacing.xxl, paddingTop: 12 },
  badge: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.brend,
    marginBottom: 16,
  },
  izah: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.metn,
    lineHeight: 26,
    marginBottom: 20,
  },
  examples: {
    backgroundColor: colors.kart,
    borderRadius: radius.kart,
    padding: 16,
    marginBottom: 20,
  },
  ex: { fontFamily: fonts.medium, fontSize: 14, color: colors.metn, marginBottom: 6 },
  question: {
    fontFamily: fonts.semiBold,
    fontSize: 18,
    color: colors.metn,
    marginBottom: 24,
    lineHeight: 26,
  },
  options: { gap: 10 },
  option: {
    padding: 16,
    borderRadius: radius.duyme,
    borderWidth: 1.5,
  },
  optionText: { fontFamily: fonts.medium, fontSize: 15 },
  why: {
    marginTop: 14,
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.metn2,
    lineHeight: 20,
  },
  footer: { marginTop: 'auto', paddingBottom: 32, paddingTop: 16 },
  skip: { fontFamily: fonts.medium, fontSize: 14, color: colors.metn2 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  big: {
    fontFamily: fonts.bold,
    fontSize: 22,
    color: colors.metn,
    marginTop: 16,
    textAlign: 'center',
  },
  xp: { fontFamily: fonts.semiBold, fontSize: 16, color: colors.brend, marginTop: 8 },
  choice: {
    width: '100%',
    backgroundColor: colors.kart,
    padding: 18,
    borderRadius: radius.kart,
    marginTop: 12,
    borderWidth: 1.5,
    borderColor: colors.cixar,
  },
  choiceText: { fontFamily: fonts.semiBold, fontSize: 15, color: colors.metn, textAlign: 'center' },
  error: { fontFamily: fonts.medium, color: colors.metn2, textAlign: 'center', marginTop: 40 },
});
