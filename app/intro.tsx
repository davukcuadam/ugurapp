import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { Video, ResizeMode, AVPlaybackStatus } from 'expo-av';
import { useUserStore } from '../src/store/user';
import { ASSETS } from '../src/assets';
import { colors, fonts, radius } from '../src/theme/tokens';
import { playMusic } from '../src/lib/ses';

const { width, height } = Dimensions.get('window');

export default function Intro() {
  const videoRef = useRef<Video>(null);
  const setIntroSeen = useUserStore((s) => s.setIntroSeen);
  const [finished, setFinished] = useState(false);

  const goNext = () => {
    setIntroSeen();
    playMusic(0.35);
    router.replace('/onboarding/ad');
  };

  const onStatus = (status: AVPlaybackStatus) => {
    if (status.isLoaded && status.didJustFinish && !finished) {
      setFinished(true);
      goNext();
    }
  };

  const tutorial = ASSETS.tutorial(); // we use tutorial as fallback visual if no intro

  return (
    <View style={styles.container}>
      {tutorial ? (
        <Video
          ref={videoRef}
          source={tutorial}
          style={styles.video}
          resizeMode={ResizeMode.COVER}
          shouldPlay
          isLooping={false}
          onPlaybackStatusUpdate={onStatus}
        />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.phEmoji}>🐞</Text>
          <Text style={styles.phTitle}>Uğur Akademi</Text>
          <Text style={styles.phText}>Öyrənmək indi daha asan və maraqlıdır</Text>
        </View>
      )}

      <TouchableOpacity style={styles.skip} onPress={goNext} activeOpacity={0.8}>
        <Text style={styles.skipText}>Keç →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.brend },
  video: { width, height },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  phEmoji: { fontSize: 80, marginBottom: 16 },
  phTitle: {
    fontFamily: fonts.bold,
    fontSize: 28,
    color: colors.white,
    marginBottom: 8,
  },
  phText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
  },
  skip: {
    position: 'absolute',
    bottom: 48,
    right: 24,
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: radius.cip,
  },
  skipText: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.brend,
  },
});
