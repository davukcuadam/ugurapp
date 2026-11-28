import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { router } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import { useUserStore } from '../src/store/user';
import { ASSETS } from '../src/assets';
import { colors, fonts } from '../src/theme/tokens';
import { durations, springs } from '../src/theme/animasiya';

export default function Splash() {
  const scale = useSharedValue(0.9);
  const opacity = useSharedValue(0);
  const user = useUserStore((s) => s.user);

  useEffect(() => {
    scale.value = withSpring(1, springs.soft);
    opacity.value = withTiming(1, { duration: durations.splash });

    const t = setTimeout(() => {
      if (!user?.introGörüldü) {
        router.replace('/intro');
      } else if (!user?.onboardingTamam) {
        router.replace('/onboarding/ad');
      } else {
        router.replace('/(tabs)/yol');
      }
    }, 1400);

    return () => clearTimeout(t);
  }, []);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const logo = ASSETS.logo();

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.center, animStyle]}>
        {logo ? (
          <Image source={logo} style={styles.logo} resizeMode="contain" />
        ) : (
          <View style={styles.logoFallback}>
            <Text style={styles.logoText}>U</Text>
          </View>
        )}
        <Text style={styles.title}>Uğur Akademi</Text>
        <Text style={styles.tag}>Kiçik addımlarla böyük nəticə</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.brend,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: { alignItems: 'center' },
  logo: { width: 120, height: 120, marginBottom: 20 },
  logoFallback: {
    width: 120,
    height: 120,
    borderRadius: 28,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  logoText: { fontFamily: fonts.extraBold, fontSize: 56, color: colors.brend },
  title: {
    fontFamily: fonts.bold,
    fontSize: 28,
    color: colors.white,
    marginBottom: 6,
  },
  tag: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
  },
});
