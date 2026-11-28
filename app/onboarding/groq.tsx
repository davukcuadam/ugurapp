import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { Video, ResizeMode } from 'expo-av';
import { OnboardingHeader } from '../../src/components/OnboardingHeader';
import { Düymə } from '../../src/components/Duyme';
import { Pet } from '../../src/components/Pet';
import { Kart } from '../../src/components/Kart';
import { colors, fonts, radius, spacing } from '../../src/theme/tokens';
import { useUserStore } from '../../src/store/user';
import { testGroqKey } from '../../src/ai/groq';
import { ASSETS } from '../../src/assets';
import { playSfx } from '../../src/lib/ses';

export default function GroqStep() {
  const [key, setKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showVideo, setShowVideo] = useState(false);
  const setGroqKey = useUserStore((s) => s.setGroqKey);

  const check = async () => {
    if (!key.trim().startsWith('gsk_')) {
      setError('Açar gsk_ ilə başlamalıdır');
      return;
    }
    setLoading(true);
    setError('');
    const ok = await testGroqKey(key.trim());
    setLoading(false);
    if (ok) {
      setGroqKey(key.trim());
      playSfx('dogru');
      router.push('/onboarding/plan');
    } else {
      setError('Açar işləmədi. Yenidən yoxlayaq?');
    }
  };

  const skip = () => {
    router.push('/onboarding/plan');
  };

  const tutorial = ASSETS.tutorial();

  return (
    <View style={styles.container}>
      <OnboardingHeader step={6} />
      <View style={styles.content}>
        <Pet size={64} message="İndi bir açar lazımdır. 2 dəqiqə çəkir." talking />
        <Kart style={{ marginTop: 24, width: '100%' }}>
          <Text style={styles.step}>1. console.groq.com/keys açıqla</Text>
          <Text style={styles.step}>2. "Create API Key" bas</Text>
          <Text style={styles.step}>3. Açarı kopyala və bura yapışdır</Text>
          <TouchableOpacity style={styles.videoBtn} onPress={() => setShowVideo(true)}>
            <Text style={styles.videoBtnText}>▶ Tutoriala bax</Text>
          </TouchableOpacity>
        </Kart>
        <TextInput
          style={styles.input}
          value={key}
          onChangeText={setKey}
          placeholder="gsk_xxxxxxxx..."
          placeholderTextColor={colors.metn2}
          autoCapitalize="none"
          autoCorrect={false}
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
      </View>
      <View style={styles.footer}>
        <Düymə title="YOXLA" onPress={check} loading={loading} disabled={!key.trim()} />
        <TouchableOpacity onPress={skip} style={{ marginTop: 14, alignItems: 'center' }}>
          <Text style={styles.later}>SONRA EDƏRƏM</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={showVideo} animationType="slide" onRequestClose={() => setShowVideo(false)}>
        <View style={styles.modal}>
          <TouchableOpacity style={styles.close} onPress={() => setShowVideo(false)}>
            <Text style={styles.closeText}>Bağla</Text>
          </TouchableOpacity>
          {tutorial ? (
            <Video
              source={tutorial}
              style={{ flex: 1 }}
              resizeMode={ResizeMode.CONTAIN}
              shouldPlay
              useNativeControls
            />
          ) : (
            <View style={styles.ph}>
              <Text style={styles.phText}>
                1. console.groq.com/keys saytına gir{'\n'}
                2. Create API Key bas{'\n'}
                3. Açarı kopyala
              </Text>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.fon },
  content: { flex: 1, paddingHorizontal: spacing.xxl, alignItems: 'center', paddingTop: 8 },
  step: { fontFamily: fonts.regular, fontSize: 14, color: colors.metn, marginBottom: 6 },
  videoBtn: {
    marginTop: 12,
    backgroundColor: colors.brend,
    paddingVertical: 10,
    borderRadius: radius.duyme,
    alignItems: 'center',
  },
  videoBtnText: { fontFamily: fonts.semiBold, color: colors.white, fontSize: 14 },
  input: {
    width: '100%',
    height: 52,
    backgroundColor: colors.kart,
    borderRadius: radius.input,
    paddingHorizontal: 14,
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.metn,
    borderWidth: 1.5,
    borderColor: colors.cixar,
    marginTop: 16,
  },
  error: {
    marginTop: 8,
    fontFamily: fonts.medium,
    fontSize: 13,
    color: '#E07A3D',
  },
  footer: { padding: spacing.lg, paddingBottom: 32 },
  later: { fontFamily: fonts.medium, fontSize: 14, color: colors.metn2 },
  modal: { flex: 1, backgroundColor: '#000', paddingTop: 48 },
  close: { padding: 16, alignSelf: 'flex-end' },
  closeText: { color: '#fff', fontFamily: fonts.semiBold },
  ph: { flex: 1, justifyContent: 'center', padding: 32 },
  phText: { color: '#fff', fontFamily: fonts.regular, fontSize: 16, lineHeight: 28 },
});
