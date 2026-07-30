import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@/design-system/theme';

interface ProgressBarProps {
  progress: number; // 0-1
  color?: string;
  trackColor?: string;
  height?: number;
}

export function ProgressBar({ progress, color, trackColor, height = 6 }: ProgressBarProps) {
  const theme = useTheme();
  const clamped = Math.max(0, Math.min(1, progress));
  return (
    <View
      style={{
        height,
        borderRadius: theme.radius.full,
        backgroundColor: trackColor ?? theme.colors.hairline,
        overflow: 'hidden',
        width: '100%',
      }}
    >
      <View
        style={{
          height: '100%',
          width: `${clamped * 100}%`,
          borderRadius: theme.radius.full,
          backgroundColor: color ?? theme.colors.brand,
        }}
      />
    </View>
  );
}
