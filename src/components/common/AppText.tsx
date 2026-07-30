import React from 'react';
import { Text, TextProps, TextStyle } from 'react-native';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import type { TypeScale } from '@/design-system/typography';

type Variant = keyof TypeScale;

interface AppTextProps extends TextProps {
  variant?: Variant;
  color?: string;
  align?: 'left' | 'right' | 'center' | 'auto';
  children: React.ReactNode;
}

export function AppText({ variant = 'bodyMd', color, align, style, children, ...rest }: AppTextProps) {
  const theme = useTheme();
  const { isRTL } = useTranslation();
  const defaultAlign = align ?? (isRTL ? 'right' : 'left');
  const composed: TextStyle = {
    ...theme.type[variant],
    color: color ?? theme.colors.onBackground,
    textAlign: defaultAlign,
    writingDirection: isRTL ? 'rtl' : 'ltr',
  };
  return (
    <Text style={[composed, style]} {...rest}>
      {children}
    </Text>
  );
}
