import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { OnboardingHeader } from '../../src/components/OnboardingHeader';
import { Düymə } from '../../src/components/Duyme';
import { Pet } from '../../src/components/Pet';
import { colors, fonts, radius, spacing } from '../../src/theme/tokens';
import { useUserStore, TelefonVerdisi } from '../../src/store/user';

const OPTIONS: { id: TelefonVerdisi; label: string; desc: string }[] = [
  { id: 'az', label: 'Az', desc: 'Uzun izah, 2 hissə/gün' },
  { id: 'orta', label: 'Orta', desc: 'Normal izah, 1 hissə/gün' },
  { id: 'çox', label: 'Çox', desc: 'Mikro-dərs, qısa izah' },
];

export default function TelefonStep() {
  const [selected, setSelected] = useState<TelefonVerdisi | null>(null);
  const setUser = useUserStore((s) => s.setUser);

  const continueNext = () => {
    if (!selected) return;
    setUser({ telefonVərdişi: selected });
    router.push('/onboarding/fennler');
  };

  return (
    <View style={styles.container}>
      <OnboardingHeader step={3} />
      <View style={styles.content}>
        <Pet size={64} message="Telefona çox baxırsan?" talking />
        <View style={styles.options}>
          {OPTIONS.map((o) => (
            <TouchableOpacity
              key={o.id}
              style={[styles.card, selected === o.id && styles.cardActive]}
              onPress={() => setSelected(o.id)}
              activeOpacity={0.85}
            >
              <Text style={[styles.label, selected === o.id && styles.labelActive]}>{o.label}</Text>
              <Text style={styles.desc}>{o.desc}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <View style={styles.footer}>
        <Düymə title="DAVAM" onPress={continueNext} disabled={!selected} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fon },
  content: { flex: 1, paddingHorizontal: spacing.xxl, alignItems: 'center', paddingTop: 12 },
  options: { width: '100%', marginTop: 32, gap: 12 },
  card: {
    backgroundColor: colors.kart,
    borderRadius: radius.kart,
    padding: 18,
    borderWidth: 1.5,
    borderColor: colors.cixar,
  },
  cardActive: { borderColor: colors.brend, backgroundColor: '#E8F1FB' },
  label: { fontFamily: fonts.bold, fontSize: 17, color: colors.metn },
  labelActive: { color: colors.brend },
  desc: { fontFamily: fonts.regular, fontSize: 13, color: colors.metn2, marginTop: 4 },
  footer: { padding: spacing.lg, paddingBottom: 32 },
});
