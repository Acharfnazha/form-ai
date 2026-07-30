import { Platform } from 'react-native';
import type { ThemeName } from './colors';

// DESIGN.md favors tonal layering + glassmorphism over drop shadows; native shadows are
// kept minimal (used only for floating controls like the shutter button and FAB).
export function getElevation(theme: ThemeName, level: 'none' | 'low' | 'high') {
  if (level === 'none') return {};
  const opacity = theme === 'dark' ? (level === 'high' ? 0.4 : 0.25) : level === 'high' ? 0.15 : 0.08;
  const radius = level === 'high' ? 24 : 12;
  return Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOpacity: opacity,
      shadowRadius: radius,
      shadowOffset: { width: 0, height: level === 'high' ? 8 : 4 },
    },
    android: {
      elevation: level === 'high' ? 10 : 4,
    },
    default: {},
  });
}
