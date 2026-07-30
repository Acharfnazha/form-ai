// "Kinetic Precision" design system — extracted from the FORM AI Stitch source
// (stitch_form_ai_pro_nutrition_coach/kinetic_precision/DESIGN.md) and the shared
// Tailwind token block repeated across every screen export.

export interface ColorTokens {
  background: string;
  backgroundElevated: string;
  surface: string;
  surfaceContainerLowest: string;
  surfaceContainerLow: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  surfaceContainerHighest: string;
  surfaceBright: string;

  onBackground: string;
  onSurface: string;
  onSurfaceVariant: string;
  outline: string;
  outlineVariant: string;
  hairline: string;
  overlayScrim: string;
  navMaterial: string;

  brand: string;
  onBrand: string;
  brandContainer: string;
  onBrandContainer: string;

  coach: string;
  onCoach: string;
  coachContainer: string;
  onCoachContainer: string;

  protein: string;
  carbs: string;
  fat: string;
  recovery: string;

  success: string;
  warning: string;
  destructive: string;
  onDestructive: string;
  destructiveContainer: string;
  onDestructiveContainer: string;
}

// Dark theme = the literal Kinetic Precision Material tokens (surface: #051424 family).
export const darkColors: ColorTokens = {
  background: '#051424',
  backgroundElevated: '#0d1c2d',
  surface: '#051424',
  surfaceContainerLowest: '#010f1f',
  surfaceContainerLow: '#0d1c2d',
  surfaceContainer: '#122131',
  surfaceContainerHigh: '#1c2b3c',
  surfaceContainerHighest: '#273647',
  surfaceBright: '#2c3a4c',

  onBackground: '#d4e4fa',
  onSurface: '#d4e4fa',
  onSurfaceVariant: '#c6c6cd',
  outline: '#909097',
  outlineVariant: '#45464d',
  hairline: 'rgba(255,255,255,0.05)',
  overlayScrim: 'rgba(5,20,36,0.6)',
  navMaterial: 'rgba(5,20,36,0.8)',

  brand: '#7bd0ff',
  onBrand: '#00354a',
  brandContainer: '#00374d',
  onBrandContainer: '#c4e7ff',

  coach: '#3cddc7',
  onCoach: '#003731',
  coachContainer: '#001c18',
  onCoachContainer: '#62fae3',

  protein: '#3cddc7',
  carbs: '#7bd0ff',
  fat: '#f2a65a',
  recovery: '#3cddc7',

  success: '#3cddc7',
  warning: '#f0b429',
  destructive: '#ffb4ab',
  onDestructive: '#690005',
  destructiveContainer: '#93000a',
  onDestructiveContainer: '#ffdad6',
};

// Light theme — "Warm Bone" per DESIGN.md ("a premium, editorial feel rather than sterile
// white"), built as the same semantic shape with contrast-checked values for on-white text.
export const lightColors: ColorTokens = {
  background: '#fbfbf9',
  backgroundElevated: '#ffffff',
  surface: '#ffffff',
  surfaceContainerLowest: '#f5f4f0',
  surfaceContainerLow: '#f0efeb',
  surfaceContainer: '#eae9e3',
  surfaceContainerHigh: '#e2e1da',
  surfaceContainerHighest: '#dad9d1',
  surfaceBright: '#ffffff',

  onBackground: '#161d2b',
  onSurface: '#161d2b',
  onSurfaceVariant: '#565f6d',
  outline: '#767f8c',
  outlineVariant: '#d6d4cb',
  hairline: 'rgba(22,29,43,0.08)',
  overlayScrim: 'rgba(22,29,43,0.4)',
  navMaterial: 'rgba(251,251,249,0.85)',

  brand: '#0369a1',
  onBrand: '#ffffff',
  brandContainer: '#dcefff',
  onBrandContainer: '#00374d',

  coach: '#0f9488',
  onCoach: '#ffffff',
  coachContainer: '#d9f3ef',
  onCoachContainer: '#00504a',

  protein: '#0f9488',
  carbs: '#0369a1',
  fat: '#b45309',
  recovery: '#0f9488',

  success: '#0f9488',
  warning: '#b45309',
  destructive: '#dc2626',
  onDestructive: '#ffffff',
  destructiveContainer: '#fee2e2',
  onDestructiveContainer: '#7f1d1d',
};

export type ThemeName = 'light' | 'dark';
