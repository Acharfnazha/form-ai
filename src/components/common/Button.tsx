import React from 'react';
import { ActivityIndicator, Pressable, StyleProp, ViewStyle } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/design-system/theme';
import { AppText } from './AppText';
import { Row } from './Row';
import { Ionicons } from '@expo/vector-icons';

type Variant = 'primary' | 'secondary' | 'ghost' | 'destructive';
type Size = 'md' | 'lg';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: Variant;
  size?: Size;
  disabled?: boolean;
  loading?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  haptic?: boolean;
  accessibilityLabel?: string;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled,
  loading,
  icon,
  iconPosition = 'right',
  fullWidth = true,
  style,
  haptic = true,
  accessibilityLabel,
}: ButtonProps) {
  const theme = useTheme();
  const height = size === 'lg' ? 56 : 48;

  const palette: Record<Variant, { bg: string; fg: string; border?: string }> = {
    primary: { bg: theme.colors.brand, fg: theme.colors.onBrand },
    secondary: { bg: 'transparent', fg: theme.colors.brand, border: theme.colors.brand },
    ghost: { bg: 'transparent', fg: theme.colors.onSurfaceVariant },
    destructive: { bg: theme.colors.destructiveContainer, fg: theme.colors.onDestructiveContainer },
  };
  const p = palette[variant];

  const handlePress = () => {
    if (disabled || loading) return;
    if (haptic) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: disabled || loading }}
      hitSlop={8}
      style={({ pressed }) => [
        {
          height,
          borderRadius: theme.radius.button,
          backgroundColor: p.bg,
          borderWidth: p.border ? 1 : 0,
          borderColor: p.border,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: theme.spacing.lg,
          opacity: disabled ? 0.5 : pressed ? 0.9 : 1,
          transform: [{ scale: pressed ? 0.97 : 1 }],
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={p.fg} />
      ) : (
        <Row gap={8} justify="center">
          {icon && iconPosition === 'left' && <Ionicons name={icon} size={18} color={p.fg} />}
          <AppText variant="titleSm" color={p.fg} style={{ fontWeight: '700' }}>
            {label}
          </AppText>
          {icon && iconPosition === 'right' && <Ionicons name={icon} size={18} color={p.fg} />}
        </Row>
      )}
    </Pressable>
  );
}
