import React, { createContext, useContext, useMemo } from 'react';
import { ColorTokens, ThemeName, darkColors, lightColors } from './colors';
import { typeScale, TypeScale } from './typography';
import { spacing, radius } from './spacing';

export interface Theme {
  name: ThemeName;
  isDark: boolean;
  colors: ColorTokens;
  type: TypeScale;
  spacing: typeof spacing;
  radius: typeof radius;
}

const ThemeContext = createContext<Theme | null>(null);

export function ThemeProvider({
  name,
  children,
}: {
  name: ThemeName;
  children: React.ReactNode;
}) {
  const value = useMemo<Theme>(
    () => ({
      name,
      isDark: name === 'dark',
      colors: name === 'dark' ? darkColors : lightColors,
      type: typeScale,
      spacing,
      radius,
    }),
    [name],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return ctx;
}
