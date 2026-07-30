import React, { createContext, useCallback, useContext, useMemo } from 'react';
import en from './en';
import ar from './ar';
import { useSettingsStore } from '@/store/settingsStore';
import type { Language } from '@/types/domain';

const dictionaries = { en, ar };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getPath(obj: any, path: string): unknown {
  return path.split('.').reduce((acc: any, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}

function interpolate(template: string, vars?: Record<string, string | number>) {
  if (!vars) return template;
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => String(vars[key] ?? ''));
}

interface LocalizationContextValue {
  t: (key: string, vars?: Record<string, string | number>) => string;
  language: Language;
  isRTL: boolean;
  setLanguage: (language: Language) => void;
}

const LocalizationContext = createContext<LocalizationContextValue | null>(null);

export function LocalizationProvider({ children }: { children: React.ReactNode }) {
  const language = useSettingsStore((s) => s.language);
  const setLanguage = useSettingsStore((s) => s.setLanguage);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      const value = getPath(dictionaries[language], key);
      if (typeof value !== 'string') return key;
      return interpolate(value, vars);
    },
    [language],
  );

  const value = useMemo<LocalizationContextValue>(
    () => ({ t, language, isRTL: language === 'ar', setLanguage }),
    [t, language, setLanguage],
  );

  return <LocalizationContext.Provider value={value}>{children}</LocalizationContext.Provider>;
}

export function useTranslation(): LocalizationContextValue {
  const ctx = useContext(LocalizationContext);
  if (!ctx) throw new Error('useTranslation must be used within a LocalizationProvider');
  return ctx;
}
