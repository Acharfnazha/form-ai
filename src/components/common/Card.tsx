import React from 'react';
import { Pressable, View, ViewProps, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { useTheme } from '@/design-system/theme';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  variant?: 'flat' | 'glass' | 'outline';
  padding?: number;
  onPress?: () => void;
  style?: ViewStyle;
}

export function Card({ children, variant = 'flat', padding = 16, onPress, style, ...rest }: CardProps) {
  const theme = useTheme();
  const base: ViewStyle = {
    borderRadius: theme.radius.card,
    padding,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    backgroundColor: theme.colors.surfaceContainer,
  };

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        style={({ pressed }) => [base, style, { transform: [{ scale: pressed ? 0.98 : 1 }] }]}
      >
        {variant === 'glass' ? (
          <BlurView
            intensity={30}
            tint={theme.isDark ? 'dark' : 'light'}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: theme.radius.card }}
          />
        ) : null}
        {children}
      </Pressable>
    );
  }

  return (
    <View style={[base, style]} {...rest}>
      {children}
    </View>
  );
}
