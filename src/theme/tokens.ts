export const colors = {
  fon: '#F4F7FB',
  kart: '#FFFFFF',
  brend: '#0F62AC',
  brendSoft: '#8EB0E4',
  metn: '#12243F',
  metn2: '#5D6E86',
  kilitli: '#C7D2E0',
  cixar: '#E3EAF4',
  dogru: '#2E9E6B',
  sehv: '#D9564F',
  white: '#FFFFFF',
  black: '#000000',
} as const;

export const fonts = {
  regular: 'Manrope_400Regular',
  medium: 'Manrope_500Medium',
  semiBold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
  extraBold: 'Manrope_800ExtraBold',
} as const;

export const typography = {
  h1: { fontSize: 28, fontFamily: fonts.bold, lineHeight: 35 },
  h2: { fontSize: 22, fontFamily: fonts.bold, lineHeight: 28.6 },
  h3: { fontSize: 17, fontFamily: fonts.semiBold, lineHeight: 23.8 },
  body: { fontSize: 15, fontFamily: fonts.regular, lineHeight: 22.5 },
  cap: { fontSize: 13, fontFamily: fonts.medium, lineHeight: 18.2 },
} as const;

export const radius = {
  kart: 20,
  duyme: 16,
  cip: 999,
  input: 14,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const shadow = {
  soft: {
    shadowColor: 'rgba(15, 98, 172, 0.08)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 4,
  },
} as const;

export const button = {
  height: 56,
  marginHorizontal: 16,
  marginBottom: 16,
} as const;
