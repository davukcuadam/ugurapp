import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { router } from 'expo-router';
import { OnboardingHeader } from '../../src/components/OnboardingHeader';
import { Düymə } from '../../src/components/Duyme';
import { Pet } from '../../src/components/Pet';
import { colors, fonts, radius, spacing } from '../../src/theme/tokens';
import { useUserStore } from '../../src/store/user';

export default function ProblemStep() {
  const [text, setText] = useState('');
  const setUser = useUserStore((s) => s.setUser);

  const continueNext = (value?: string) => {
    setUser({ problemMətni: value ?? text });
    router.push('/onboarding/groq');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <OnboardingHeader step={5} />
      <View style={styles.content}>
        <Pet size={64} message="Öyrənməkdə nə problem yaşayırsan?" talking />
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={(t) => setText(t.slice(0, 300))}
          placeholder="İstədiyini yaz..."
          placeholderTextColor={colors.metn2}
          multiline
          maxLength={300}
          textAlignVertical="top"
        />
        <Text style={styles.counter}>{text.length}/300</Text>
      </View>
      <View style={styles.footer}>
        <Düymə
          title="BİLMİRƏM"
          onPress={() => continueNext('Özüm də bilmirəm. Sadəcə çətin gəlir.')}
          variant="secondary"
          style={{ marginBottom: 10 }}
        />
        <Düymə title="DAVAM" onPress={() => continueNext()} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fon },
  content: { flex: 1, paddingHorizontal: spacing.xxl, alignItems: 'center', paddingTop: 12 },
  input: {
    width: '100%',
    height: 140,
    backgroundColor: colors.kart,
    borderRadius: radius.input,
    padding: 16,
    fontFamily: fonts.regular,
    fontSize: 15,
    color: colors.metn,
    borderWidth: 1.5,
    borderColor: colors.cixar,
    marginTop: 28,
  },
  counter: {
    alignSelf: 'flex-end',
    marginTop: 6,
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.metn2,
  },
  footer: { padding: spacing.lg, paddingBottom: 32 },
});
