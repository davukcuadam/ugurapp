import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { OnboardingHeader } from '../../src/components/OnboardingHeader';
import { Düymə } from '../../src/components/Duyme';
import { Pet } from '../../src/components/Pet';
import { colors, fonts, radius, spacing } from '../../src/theme/tokens';
import { useUserStore, Sinif } from '../../src/store/user';

const SINIFLER: Sinif[] = [5, 6, 7, 8, 9, 10, 11];

export default function SinifStep() {
  const [selected, setSelected] = useState<Sinif | null>(null);
  const setUser = useUserStore((s) => s.setUser);

  const continueNext = () => {
    if (!selected) return;
    setUser({ sinif: selected });
    router.push('/onboarding/telefon');
  };

  return (
    <View style={styles.container}>
      <OnboardingHeader step={2} />
      <ScrollView contentContainerStyle={styles.content}>
        <Pet size={64} message="Neçənci sinifdə oxuyursan?" talking />
        <View style={styles.grid}>
          {SINIFLER.map((s) => (
            <TouchableOpacity
              key={s}
              style={[styles.chip, selected === s && styles.chipActive]}
              onPress={() => setSelected(s)}
              activeOpacity={0.8}
            >
              <Text style={[styles.chipText, selected === s && styles.chipTextActive]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <Düymə title="DAVAM" onPress={continueNext} disabled={!selected} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fon },
  content: { paddingHorizontal: spacing.xxl, alignItems: 'center', paddingTop: 12 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
    marginTop: 36,
  },
  chip: {
    width: 72,
    height: 52,
    borderRadius: radius.cip,
    backgroundColor: colors.kart,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.cixar,
  },
  chipActive: {
    backgroundColor: colors.brend,
    borderColor: colors.brend,
  },
  chipText: {
    fontFamily: fonts.bold,
    fontSize: 18,
    color: colors.metn,
  },
  chipTextActive: { color: colors.white },
  footer: { padding: spacing.lg, paddingBottom: 32 },
});
