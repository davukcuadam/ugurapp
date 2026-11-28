import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { colors, radius, fonts, button as btnTokens } from '../theme/tokens';
import { springs } from '../theme/animasiya';
import { playSfx } from '../lib/ses';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface Props {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

export function Düymə({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
  textStyle,
  fullWidth = true,
}: Props) {
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.97, springs.snappy);
  };
  const handlePressOut = () => {
    scale.value = withSpring(1, springs.soft);
  };

  const handlePress = () => {
    playSfx('klik', 0.3);
    onPress();
  };

  const bg =
    variant === 'primary'
      ? colors.brend
      : variant === 'danger'
      ? colors.sehv
      : variant === 'secondary'
      ? colors.cixar
      : 'transparent';

  const textColor =
    variant === 'primary' || variant === 'danger' ? colors.white : colors.metn;

  return (
    <AnimatedTouchable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      activeOpacity={0.9}
      style={[
        styles.base,
        {
          backgroundColor: disabled ? colors.kilitli : bg,
          width: fullWidth ? '100%' : undefined,
          opacity: disabled ? 0.6 : 1,
        },
        animStyle,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={[styles.text, { color: textColor }, textStyle]}>{title}</Text>
      )}
    </AnimatedTouchable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: btnTokens.height,
    borderRadius: radius.duyme,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  text: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
  },
});
