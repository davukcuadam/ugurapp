import React, { useState, useMemo, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ProgressBar } from '../../../src/components/ProgressBar';
import { Düymə } from '../../../src/components/Duyme';
import { Pet } from '../../../src/components/Pet';
import { colors, fonts, radius, spacing } from '../../../src/theme/tokens';
import { useUserStore, Fenn } from '../../../src/store/user';
import { useEventsStore } from '../../../src/store/events';
import { useProgressStore } from '../../../src/store/progress';
import { getFəsil } from '../../../src/data/mufredat';
import { Sual } from '../../../src/data/mufredat/types';
import { XP } from '../../../src/lib/xp';
import { setMusicVolume, playSfx } from '../../../src/lib/ses';
import { ArrowLeft } from 'lucide-react-native';

export default function ImtahanScreen() {
  const { fenn, fesil } = useLocalSearchParams<{ fenn: string; fesil: string }>();
  const insets = useSafeAreaInsets();
  const user = useUserStore((s) => s.user);
  const addEvent = useEventsStore((s) => s.addEvent);
  const markExam = useProgressStore((s) => s.markExamPassed);

  const fənn = fenn as Fenn;
  const sinif = user?.sinif || 5;
  const fəsilData = useMemo(() => getFəsil(sinif, fənn, fesil), [sinif, fənn, fesil]);

  // Build 30 questions from all parts (cycle if needed)
  const N = fəsilData?.imtahan?.sualSayı ?? 30;
  const questions = useMemo(() => {
    if (!fəsilData) return [];
    if (fəsilData.gen) {
      const seen = new Set<string>(); const out: Sual[] = []; let t = 0;
      while (out.length < N && t++ < 800) {
        const q = fəsilData.gen();
        const key = `${q.sual}|${q.variantlar?.[q.cavab as number]}`;
        if (!seen.has(key)) { seen.add(key); out.push(q); }
      }
      return out;
    }
    const all: Sual[] = [];
    fəsilData.hissələr.forEach((h) => all.push(...h.suallar));
    const base = [...all];
    while (all.length < 30 && base.length > 0) all.push(...base);
    return all.slice(0, 30);
  }, [fəsilData]);

  const PASS = Math.ceil(questions.length * 0.8);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(30).fill(null));
  const answersRef = useRef<(number | null)[]>(Array(30).fill(null));
  const [finished, setFinished] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);

  useEffect(() => {
    setMusicVolume(0.07);
  }, []);

  useEffect(() => {
    if (finished) return;
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          finishExam();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [finished]);

  const select = (i: number) => {
    const next = [...answers];
    next[idx] = i;
    setAnswers(next);
    answersRef.current = next;
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      finishExam();
    } else {
      setIdx((i) => i + 1);
    }
  };

  const finishExam = () => {
    let doğru = 0;
    questions.forEach((q, i) => {
      if (answersRef.current[i] === q.cavab) doğru++;
    });
    setFinished(true);
    markExam(fənn, fesil, doğru, questions.length);
    addEvent({
      tip: 'fəsil',
      fənn,
      fəsil: fesil,
      qayda: fəsilData?.ad || '',
      xp: doğru >= PASS ? XP.imtahan : 0,
    });
    if (doğru >= PASS) playSfx('fesil');
  };

  const mm = Math.floor(secondsLeft / 60);
  const ss = secondsLeft % 60;
  const current = questions[idx];
  const doğruCount = answers.filter((a, i) => a === questions[i]?.cavab).length;

  if (!fəsilData) {
    return (
      <View style={styles.container}>
        <Text>Fəsil tapılmadı</Text>
      </View>
    );
  }

  if (finished) {
    const score = answers.filter((a, i) => a === questions[i]?.cavab).length;
    const passed = score >= PASS;
    return (
      <View style={[styles.container, styles.center, { paddingTop: insets.top }]}>
        <Pet size={100} talking />
        <Text style={styles.scoreTitle}>
          {passed ? 'Təbriklər! Keçdin 🎉' : 'Keçmədin, amma narahat olma'}
        </Text>
        <Text style={styles.score}>{score}/{questions.length}</Text>
        <Text style={styles.scoreHint}>
          {passed
            ? 'Növbəti fəsil açıldı!'
            : '3 qayda kifayətdir. Təkrardan sonra yenə yoxlayaq.'}
        </Text>
        <Düymə title="Yola qayıt" onPress={() => router.replace('/(tabs)/yol')} style={{ marginTop: 32, width: '80%' }} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.metn} />
        </TouchableOpacity>
        <View>
          <Text style={styles.title}>FƏSİL İMTAHANI</Text>
          <Text style={styles.sub}>{fəsilData.ad} · {questions.length} sual · 20 dəq</Text>
        </View>
      </View>

      <View style={styles.meta}>
        <ProgressBar progress={(idx + 1) / Math.max(questions.length, 1)} height={8} />
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>
            ⏱ {mm}:{ss.toString().padStart(2, '0')}
          </Text>
          <Text style={styles.metaText}>
            {idx + 1}/{questions.length}
          </Text>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.qNum}>Sual {idx + 1}</Text>
        <Text style={styles.question}>{current?.sual}</Text>
        <View style={styles.options}>
          {current?.variantlar?.map((v, i) => (
            <TouchableOpacity
              key={i}
              style={[
                styles.option,
                answers[idx] === i && styles.optionSelected,
              ]}
              onPress={() => select(i)}
            >
              <Text
                style={[
                  styles.optionText,
                  answers[idx] === i && styles.optionTextSelected,
                ]}
              >
                {String.fromCharCode(65 + i)})  {v}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <Düymə
          title={idx + 1 >= questions.length ? 'BİTİR' : 'NÖVBƏTİ'}
          onPress={next}
          disabled={answers[idx] === null}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fon },
  center: { alignItems: 'center', justifyContent: 'center', padding: 32 },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: spacing.lg,
    paddingVertical: 10,
  },
  title: { fontFamily: fonts.bold, fontSize: 16, color: colors.metn },
  sub: { fontFamily: fonts.regular, fontSize: 12, color: colors.metn2 },
  meta: { paddingHorizontal: spacing.lg, marginBottom: 12 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  metaText: { fontFamily: fonts.medium, fontSize: 13, color: colors.metn2 },
  body: { flex: 1, paddingHorizontal: spacing.xxl },
  qNum: { fontFamily: fonts.semiBold, fontSize: 13, color: colors.brend, marginBottom: 8 },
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
    borderColor: colors.cixar,
    backgroundColor: colors.kart,
  },
  optionSelected: { borderColor: colors.brend, backgroundColor: '#E8F1FB' },
  optionText: { fontFamily: fonts.medium, fontSize: 15, color: colors.metn },
  optionTextSelected: { color: colors.brend },
  footer: { padding: spacing.lg, paddingBottom: 32 },
  scoreTitle: {
    fontFamily: fonts.bold,
    fontSize: 22,
    color: colors.metn,
    marginTop: 16,
    textAlign: 'center',
  },
  score: {
    fontFamily: fonts.extraBold,
    fontSize: 48,
    color: colors.brend,
    marginTop: 12,
  },
  scoreHint: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.metn2,
    textAlign: 'center',
    marginTop: 8,
    maxWidth: 280,
  },
});
