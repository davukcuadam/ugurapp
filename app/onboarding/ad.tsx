import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { router } from 'expo-router';
import { OnboardingHeader } from '../../src/components/OnboardingHeader';
import { Düymə } from '../../src/components/Duyme';
import { Pet } from '../../src/components/Pet';
import { colors, fonts, radius, spacing } from '../../src/theme/tokens';
import { useUserStore } from '../../src/store/user';

export default function AdStep() {
  const [ad, setAd] = useState('');
  const setUser = useUserStore((s) => s.setUser);

  const continueNext = () => {
    const cleaned = ad.trim();
    if (cleaned.length < 2 || cleaned.length > 20) return;
    setUser({ ad: cleaned });
    router.push('/onboarding/sinif');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <OnboardingHeader step={1} showBack={false} />
      <View style={styles.content}>
        <Pet size={72} message="Səni necə çağıraq?" talking />
        <Text style={styles.label}>Adın</Text>
        <TextInput
          style={styles.input}
          value={ad}
          onChangeText={setAd}
          placeholder="Məsələn: Kənan"
          placeholderTextColor={colors.metn2}
          maxLength={20}
          autoFocus
          autoCapitalize="words"
        />
        <Text style={styles.hint}>{ad.trim().length}/20</Text>
      </View>
      <View style={styles.footer}>
        <Düymə
          title="DAVAM"
          onPress={continueNext}
          disabled={ad.trim().length < 2}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fon },
  content: { flex: 1, paddingHorizontal: spacing.xxl, alignItems: 'center', paddingTop: 20 },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.metn2,
    alignSelf: 'flex-start',
    marginTop: 32,
    marginBottom: 8,
  },
  input: {
    width: '100%',
    height: 56,
    backgroundColor: colors.kart,
    borderRadius: radius.input,
    paddingHorizontal: 16,
    fontFamily: fonts.medium,
    fontSize: 17,
    color: colors.metn,
    borderWidth: 1.5,
    borderColor: colors.cixar,
  },
  hint: {
    alignSelf: 'flex-end',
    marginTop: 6,
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.metn2,
  },
  footer: { padding: spacing.lg, paddingBottom: 32 },
});
