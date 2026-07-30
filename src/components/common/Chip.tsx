import React from 'react';
import { Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/design-system/theme';
import { AppText } from './AppText';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  color?: string;
}

export function Chip({ label, selected, onPress, color }: ChipProps) {
  const theme = useTheme();
  const accent = color ?? theme.colors.brand;
  return (
    <Pressable
      onPress={() => {
        if (!onPress) return;
        Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      style={({ pressed }) => ({
        paddingHorizontal: 16,
        paddingVertical: 9,
        borderRadius: theme.radius.full,
        borderWidth: 1,
        borderColor: selected ? accent : theme.colors.outlineVariant,
        backgroundColor: selected ? `${accent}22` : theme.colors.surfaceContainer,
        opacity: pressed ? 0.85 : 1,
      })}
    >
      <AppText variant="labelCaps" color={selected ? accent : theme.colors.onSurfaceVariant}>
        {label}
      </AppText>
    </Pressable>
  );
}
