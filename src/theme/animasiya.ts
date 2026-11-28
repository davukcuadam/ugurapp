import { Easing } from 'react-native-reanimated';

export const easing = Easing.bezier(0.22, 1, 0.36, 1);

export const durations = {
  screen: 240,
  tab: 200,
  press: 100,
  card: 280,
  correct: 300,
  wrong: 400,
  xp: 700,
  progress: 400,
  confetti: 1200,
  streak: 600,
  petBreath: 3000,
  splash: 600,
  max: 1200,
} as const;

export const springs = {
  soft: { damping: 18, stiffness: 180 },
  snappy: { damping: 15, stiffness: 220 },
  gentle: { damping: 20, stiffness: 140 },
} as const;
