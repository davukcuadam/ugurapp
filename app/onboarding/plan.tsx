import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { OnboardingHeader } from '../../src/components/OnboardingHeader';
import { Düymə } from '../../src/components/Duyme';
import { Pet } from '../../src/components/Pet';
import { Kart } from '../../src/components/Kart';
import { colors, fonts, spacing } from '../../src/theme/tokens';
import { useUserStore } from '../../src/store/user';
import { callGroq } from '../../src/ai/groq';
import { prompts } from '../../src/ai/promptlar';

const TEMPLATE = [
  'B.e.  İngilis dili · Articles',
  'Ç.a.  Riyaziyyat · Natural ədədlər',
  'Ç.ər. Azərbaycan dili · İsim',
  'C.a.  İngilis dili · Noun',
  'C.ü.  Riyaziyyat · Toplama',
];

export default function PlanStep() {
  const user = useUserStore((s) => s.user);
  const completeOnboarding = useUserStore((s) => s.completeOnboarding);
  const [plan, setPlan] = useState<string[]>(TEMPLATE);
  const [loading, setLoading] = useState(!!user?.groqAçarı);

  useEffect(() => {
    if (!user?.groqAçarı) return;
    (async () => {
      const text = await callGroq([
        {
          role: 'user',
          content: prompts.plan({
            ad: user.ad,
            sinif: user.sinif,
            fənlər: user.fənlər,
          }),
        },
      ]);
      if (text && text !== 'LIMIT') {
        const lines = text.split('\n').filter((l) => l.trim()).slice(0, 5);
        if (lines.length) setPlan(lines);
      }
      setLoading(false);
    })();
  }, []);

  const start = () => {
    if (!user) return;
    completeOnboarding({
      ad: user.ad,
      sinif: user.sinif,
      telefonVərdişi: user.telefonVərdişi,
      fənlər: user.fənlər,
      problemMətni: user.problemMətni,
      groqAçarı: user.groqAçarı,
    });
    router.replace('/(tabs)/yol');
  };

  return (
    <View style={styles.container}>
      <OnboardingHeader step={7} />
      <View style={styles.content}>
        <Pet
          size={64}
          message={loading ? 'Fikirləşirəm...' : 'Bax, sənə ilk həftə planı:'}
          talking
        />
        <Kart style={{ marginTop: 24, width: '100%' }}>
          {loading ? (
            <ActivityIndicator color={colors.brend} />
          ) : (
            plan.map((line, i) => (
              <Text key={i} style={styles.line}>
                {line}
              </Text>
            ))
          )}
        </Kart>
      </View>
      <View style={styles.footer}>
        <Düymə title="BAŞLA" onPress={start} disabled={loading} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fon },
  content: { flex: 1, paddingHorizontal: spacing.xxl, alignItems: 'center', paddingTop: 12 },
  line: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.metn,
    marginBottom: 10,
  },
  footer: { padding: spacing.lg, paddingBottom: 32 },
});
