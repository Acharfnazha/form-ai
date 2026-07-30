import React from 'react';
import { Pressable, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/design-system/theme';
import { AppText } from './AppText';
import { Row } from './Row';

interface Segment {
  label: string;
  value: string;
}

interface SegmentedControlProps {
  segments: Segment[];
  value: string;
  onChange: (value: string) => void;
}

export function SegmentedControl({ segments, value, onChange }: SegmentedControlProps) {
  const theme = useTheme();
  return (
    <Row
      gap={4}
      style={{
        backgroundColor: theme.colors.surfaceContainerLow,
        borderRadius: theme.radius.lg,
        padding: 4,
        borderWidth: 1,
        borderColor: theme.colors.hairline,
      }}
    >
      {segments.map((seg) => {
        const active = seg.value === value;
        return (
          <Pressable
            key={seg.value}
            onPress={() => {
              Haptics.selectionAsync().catch(() => {});
              onChange(seg.value);
            }}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={{
              flex: 1,
              paddingVertical: 8,
              borderRadius: theme.radius.md,
              backgroundColor: active ? theme.colors.brand : 'transparent',
              alignItems: 'center',
            }}
          >
            <AppText
              variant="labelCaps"
              color={active ? theme.colors.onBrand : theme.colors.onSurfaceVariant}
              align="center"
            >
              {seg.label}
            </AppText>
          </Pressable>
        );
      })}
    </Row>
  );
}
