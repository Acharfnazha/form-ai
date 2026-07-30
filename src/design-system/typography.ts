import { Platform, TextStyle } from 'react-native';

// Font families loaded via @expo-google-fonts/inter + @expo-google-fonts/geist-mono
// (see src/design-system/fonts.ts). Geist Mono stands in for the DESIGN.md "Geist" label
// treatment, giving tabular numerals for weights/reps/macros as the spec calls for.
export const fontFamily = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  mono: 'GeistMono_500Medium',
  monoSemibold: 'GeistMono_600SemiBold',
};

export interface TypeScale {
  displayLg: TextStyle;
  headlineLg: TextStyle;
  headlineLgMobile: TextStyle;
  titleMd: TextStyle;
  titleSm: TextStyle;
  bodyMd: TextStyle;
  bodySm: TextStyle;
  labelCaps: TextStyle;
  monoData: TextStyle;
  monoDataLg: TextStyle;
  caption: TextStyle;
}

export const typeScale: TypeScale = {
  displayLg: {
    fontFamily: fontFamily.bold,
    fontSize: 44,
    lineHeight: 50,
    letterSpacing: -0.5,
  },
  headlineLg: {
    fontFamily: fontFamily.semibold,
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: -0.3,
  },
  headlineLgMobile: {
    fontFamily: fontFamily.semibold,
    fontSize: 26,
    lineHeight: 32,
    letterSpacing: -0.2,
  },
  titleMd: {
    fontFamily: fontFamily.semibold,
    fontSize: 18,
    lineHeight: 24,
  },
  titleSm: {
    fontFamily: fontFamily.semibold,
    fontSize: 15,
    lineHeight: 20,
  },
  bodyMd: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
    lineHeight: 23,
  },
  bodySm: {
    fontFamily: fontFamily.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  labelCaps: {
    fontFamily: fontFamily.monoSemibold,
    fontSize: 11,
    lineHeight: 15,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  monoData: {
    fontFamily: fontFamily.mono,
    fontSize: 14,
    lineHeight: 19,
    fontVariant: Platform.OS === 'ios' ? ['tabular-nums'] : undefined,
  },
  monoDataLg: {
    fontFamily: fontFamily.monoSemibold,
    fontSize: 20,
    lineHeight: 26,
    fontVariant: Platform.OS === 'ios' ? ['tabular-nums'] : undefined,
  },
  caption: {
    fontFamily: fontFamily.regular,
    fontSize: 12,
    lineHeight: 16,
  },
};
