export function calcLevel(xp: number): number {
  return Math.floor(Math.sqrt(xp / 50)) + 1;
}

export function xpForLevel(level: number): number {
  return Math.pow(level - 1, 2) * 50;
}

export const LEVEL_NAMES: Record<number, string> = {
  1: 'Başlanğıc',
  2: 'Şagird',
  3: 'Öyrənən',
  4: 'Bacarıqlı',
  5: 'Ustad',
  6: 'Bilgin',
  7: 'Alim',
  8: 'Uğur',
};

export const XP = {
  doğru: 8,
  hissə: 15,
  imtahan: 100,
  təkrar: 20,
  günlük: 5,
} as const;
