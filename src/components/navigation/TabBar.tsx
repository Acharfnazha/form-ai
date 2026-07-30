import React from 'react';
import { Platform, Pressable, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from 'expo-router/build/react-navigation/bottom-tabs';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { AppText } from '@/components/common/AppText';

const ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  today: 'calendar',
  coach: 'sparkles',
  scan: 'scan',
  training: 'barbell',
  progress: 'analytics',
};

export function TabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const theme = useTheme();
  const { t, isRTL } = useTranslation();
  const insets = useSafeAreaInsets();

  const routes = isRTL ? [...state.routes].reverse() : state.routes;

  return (
    <View
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        paddingBottom: Math.max(insets.bottom, 12),
        paddingTop: 10,
      }}
    >
      <BlurView
        intensity={Platform.OS === 'ios' ? 50 : 0}
        tint={theme.isDark ? 'dark' : 'light'}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          borderTopWidth: 1,
          borderTopColor: theme.colors.hairline,
          backgroundColor: theme.colors.navMaterial,
        }}
      />
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end' }}>
        {routes.map((route) => {
          const originalIndex = state.routes.findIndex((r) => r.key === route.key);
          const { options } = descriptors[route.key];
          const isFocused = state.index === originalIndex;
          const isScan = route.name === 'scan';
          const label = t(`tabs.${route.name}`);

          const onPress = () => {
            Haptics.selectionAsync().catch(() => {});
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          if (isScan) {
            return (
              <Pressable
                key={route.key}
                onPress={onPress}
                accessibilityRole="button"
                accessibilityLabel={label}
                style={{ alignItems: 'center', marginTop: -22 }}
              >
                <View
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 28,
                    backgroundColor: theme.colors.brand,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: 4,
                    borderColor: theme.colors.background,
                  }}
                >
                  <Ionicons name={ICONS[route.name]} size={26} color={theme.colors.onBrand} />
                </View>
              </Pressable>
            );
          }

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              accessibilityRole="button"
              accessibilityLabel={label}
              accessibilityState={{ selected: isFocused }}
              style={{ alignItems: 'center', gap: 2, paddingVertical: 4, minWidth: 56 }}
            >
              <Ionicons
                name={ICONS[route.name]}
                size={22}
                color={isFocused ? theme.colors.brand : theme.colors.outline}
              />
              <AppText variant="caption" color={isFocused ? theme.colors.brand : theme.colors.outline}>
                {label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
