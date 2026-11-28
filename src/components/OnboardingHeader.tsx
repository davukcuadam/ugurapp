import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { router } from 'expo-router';
import { ProgressBar } from './ProgressBar';
import { Pet } from './Pet';
import { colors, fonts, spacing } from '../theme/tokens';
import { ChevronLeft } from 'lucide-react-native';

interface Props {
  step: number; // 1-7
  total?: number;
  showBack?: boolean;
}

export function OnboardingHeader({ step, total = 7, showBack = true }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        {showBack && step > 1 ? (
          <TouchableOpacity onPress={() => router.back()} style={styles.back}>
            <ChevronLeft size={24} color={colors.metn} />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 40 }} />
        )}
        <View style={styles.progressWrap}>
          <ProgressBar progress={step / total} height={6} />
        </View>
        <Pet size={40} />
      </View>
      <Text style={styles.stepText}>
        {step}/{total}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingTop: 56, paddingHorizontal: spacing.lg, marginBottom: spacing.xl },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  back: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  progressWrap: { flex: 1 },
  stepText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.metn2,
    textAlign: 'center',
    marginTop: 6,
  },
});
