import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@/design-system/theme';
import { AppText } from './AppText';

interface MetricTileProps {
  label: string;
  value: string;
  color?: string;
  flex?: number;
}

export function MetricTile({ label, value, color, flex = 1 }: MetricTileProps) {
  const theme = useTheme();
  return (
    <View
      style={{
        flex,
        borderRadius: theme.radius.lg,
        borderWidth: 1,
        borderColor: theme.colors.hairline,
        backgroundColor: theme.colors.surfaceContainerHigh,
        paddingVertical: 14,
        alignItems: 'center',
        gap: 4,
      }}
    >
      <AppText variant="titleSm" color={color ?? theme.colors.onBackground}>
        {value}
      </AppText>
      <AppText variant="caption" color={theme.colors.onSurfaceVariant} style={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>
        {label}
      </AppText>
    </View>
  );
}
