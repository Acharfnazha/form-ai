import React, { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';

import { useAppFonts } from '@/design-system/fonts';
import { ThemeProvider, useTheme } from '@/design-system/theme';
import { LocalizationProvider } from '@/localization/i18n';
import { useSettingsStore } from '@/store/settingsStore';

SplashScreen.preventAutoHideAsync().catch(() => {});

function RootStack() {
  const theme = useTheme();
  return (
    <>
      <StatusBar style={theme.isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.colors.background },
        }}
      >
        <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="meal/result" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
        <Stack.Screen name="meal/manual" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
        <Stack.Screen name="meal/[id]" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
        <Stack.Screen name="workout/active" options={{ presentation: 'fullScreenModal', gestureEnabled: false }} />
        <Stack.Screen name="workout/summary" options={{ presentation: 'fullScreenModal' }} />
        <Stack.Screen name="workout/[id]" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
        <Stack.Screen name="settings/index" options={{ presentation: 'card' }} />
        <Stack.Screen name="settings/subscription" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
        <Stack.Screen name="settings/privacy" options={{ presentation: 'card' }} />
        <Stack.Screen name="settings/ai-memory" options={{ presentation: 'card' }} />
      </Stack>
    </>
  );
}

function ThemedApp() {
  const themeMode = useSettingsStore((s) => s.themeMode);
  const systemScheme = useColorScheme();
  const resolved = themeMode === 'system' ? systemScheme ?? 'dark' : themeMode;

  return (
    <ThemeProvider name={resolved === 'light' ? 'light' : 'dark'}>
      <RootStack />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useAppFonts();

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <LocalizationProvider>
          <ThemedApp />
        </LocalizationProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
