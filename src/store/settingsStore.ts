import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Language, ThemeMode, Units } from '@/types/domain';

interface SettingsState {
  hasCompletedOnboarding: boolean;
  language: Language;
  themeMode: ThemeMode;
  units: Units;
  gentleTracking: boolean;
  notificationsEnabled: boolean;
  healthConnected: boolean;
  setOnboardingComplete: (value: boolean) => void;
  setLanguage: (language: Language) => void;
  setThemeMode: (mode: ThemeMode) => void;
  setUnits: (units: Units) => void;
  setGentleTracking: (value: boolean) => void;
  setNotificationsEnabled: (value: boolean) => void;
  setHealthConnected: (value: boolean) => void;
  resetDemoData: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      hasCompletedOnboarding: false,
      language: 'en',
      themeMode: 'system',
      units: 'metric',
      gentleTracking: false,
      notificationsEnabled: false,
      healthConnected: false,
      setOnboardingComplete: (value) => set({ hasCompletedOnboarding: value }),
      setLanguage: (language) => set({ language }),
      setThemeMode: (mode) => set({ themeMode: mode }),
      setUnits: (units) => set({ units }),
      setGentleTracking: (value) => set({ gentleTracking: value }),
      setNotificationsEnabled: (value) => set({ notificationsEnabled: value }),
      setHealthConnected: (value) => set({ healthConnected: value }),
      resetDemoData: () =>
        set({
          hasCompletedOnboarding: false,
          themeMode: 'system',
          units: 'metric',
          gentleTracking: false,
          notificationsEnabled: false,
          healthConnected: false,
        }),
    }),
    { name: 'formai/settings', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
