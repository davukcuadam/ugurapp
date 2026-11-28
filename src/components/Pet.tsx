import React, { useEffect, useState } from 'react';
import { View, Image, StyleSheet, TouchableOpacity, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { ASSETS } from '../assets';
import { colors, fonts } from '../theme/tokens';

interface Props {
  size?: number;
  talking?: boolean;
  message?: string;
  onPress?: () => void;
  style?: any;
}

export function Pet({ size = 64, talking = false, message, onPress, style }: Props) {
  const scale = useSharedValue(1);
  const [showMsg, setShowMsg] = useState(!!message);

  useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withTiming(1.02, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, []);

  useEffect(() => {
    if (message) {
      setShowMsg(true);
      const t = setTimeout(() => setShowMsg(false), 6000);
      return () => clearTimeout(t);
    }
  }, [message]);

  const breathStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const idle = ASSETS.petIdle();
  const talk = ASSETS.petTalk();
  const source = talking && talk ? talk : idle;

  return (
    <View style={[styles.wrap, style]}>
      {showMsg && message ? (
        <View style={styles.bubble}>
          <Text style={styles.bubbleText}>{message}</Text>
        </View>
      ) : null}
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        <Animated.View style={breathStyle}>
          {source ? (
            <Image source={source} style={{ width: size, height: size }} resizeMode="contain" />
          ) : (
            <View style={[styles.fallback, { width: size, height: size, borderRadius: size / 2 }]}>
              <Text style={{ fontSize: size * 0.4 }}>🐞</Text>
            </View>
          )}
        </Animated.View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center' },
  fallback: {
    backgroundColor: colors.brendSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubble: {
    backgroundColor: colors.kart,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
    marginBottom: 8,
    maxWidth: 220,
    borderWidth: 1,
    borderColor: colors.cixar,
    shadowColor: colors.brend,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  bubbleText: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.metn,
    textAlign: 'center',
  },
});
