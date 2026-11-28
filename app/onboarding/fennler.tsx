import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { OnboardingHeader } from '../../src/components/OnboardingHeader';
import { Düymə } from '../../src/components/Duyme';
import { Pet } from '../../src/components/Pet';
import { colors, fonts, radius, spacing } from '../../src/theme/tokens';
import { useUserStore, Fenn } from '../../src/store/user';

const FENNLER: { id: Fenn; label: string }[] = [
  { id: 'AZ', label: 'Azərbaycan dili' },
  { id: 'RİY', label: 'Riyaziyyat' },
  { id: 'İNG', label: 'İngilis dili' },
];

export default function FennlerStep() {
  const [selected, setSelected] = useState<Fenn[]>([]);
  const [none, setNone] = useState(false);
  const setUser = useUserStore((s) => s.setUser);

  const toggle = (id: Fenn) => {
    setNone(false);
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const selectAll = () => {
    setNone(false);
    setSelected(['AZ', 'RİY', 'İNG']);
  };

  const selectNone = () => {
    setSelected([]);
    setNone(true);
  };

  const continueNext = () => {
    const fənlər = none ? (['AZ', 'RİY', 'İNG'] as Fenn[]) : selected;
    if (fənlər.length === 0 && !none) return;
    setUser({ fənlər });
    router.push('/onboarding/problem');
  };

  return (
    <View style={styles.container}>
      <OnboardingHeader step={4} />
      <View style={styles.content}>
        <Pet size={64} message="Hansı fənlərdən başlayaq?" talking />
        <View style={styles.row}>
          <TouchableOpacity style={styles.mini} onPress={selectAll}>
            <Text style={styles.miniText}>Hamısı</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.mini} onPress={selectNone}>
            <Text style={styles.miniText}>Heç biri</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.list}>
          {FENNLER.map((f) => (
            <TouchableOpacity
              key={f.id}
              style={[styles.card, selected.includes(f.id) && styles.cardActive]}
              onPress={() => toggle(f.id)}
            >
              <Text style={[styles.label, selected.includes(f.id) && styles.labelActive]}>
                {f.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <View style={styles.footer}>
        <Düymə
          title="DAVAM"
          onPress={continueNext}
          disabled={selected.length === 0 && !none}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fon },
  content: { flex: 1, paddingHorizontal: spacing.xxl, alignItems: 'center', paddingTop: 12 },
  row: { flexDirection: 'row', gap: 12, marginTop: 24 },
  mini: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: radius.cip,
    backgroundColor: colors.cixar,
  },
  miniText: { fontFamily: fonts.medium, fontSize: 13, color: colors.metn },
  list: { width: '100%', marginTop: 20, gap: 10 },
  card: {
    backgroundColor: colors.kart,
    borderRadius: radius.kart,
    padding: 18,
    borderWidth: 1.5,
    borderColor: colors.cixar,
  },
  cardActive: { borderColor: colors.brend, backgroundColor: '#E8F1FB' },
  label: { fontFamily: fonts.semiBold, fontSize: 16, color: colors.metn },
  labelActive: { color: colors.brend },
  footer: { padding: spacing.lg, paddingBottom: 32 },
});
