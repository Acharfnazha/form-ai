import React, { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { useSettingsStore } from '@/store/settingsStore';
import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { AppText } from '@/components/common/AppText';
import { Button } from '@/components/common/Button';

export default function HealthStep() {
  const theme = useTheme();
  const { t } = useTranslation();
  const setHealthConnected = useSettingsStore((s) => s.setHealthConnected);
  const [connecting, setConnecting] = useState(false);

  function connect() {
    setConnecting(true);
    // Demo adapter: HealthKit requires a native development build and isn't available in
    // Expo Go. This simulates the connection so the rest of the UI stays functional.
    setTimeout(() => {
      setHealthConnected(true);
      setConnecting(false);
      router.push('/onboarding/notifications');
    }, 1000);
  }

  return (
    <OnboardingShell
      step={6}
      totalSteps={9}
      title={t('onboarding.healthTitle')}
      subtitle={t('onboarding.healthSubtitle')}
      ctaLabel={t('onboarding.healthConnect')}
      onContinue={connect}
      ctaDisabled={connecting}
    >
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          paddingVertical: 40,
        }}
      >
        <View
          style={{
            width: 96,
            height: 96,
            borderRadius: 48,
            backgroundColor: theme.colors.destructiveContainer,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 20,
          }}
        >
          <Ionicons name="heart" size={44} color={theme.colors.destructive} />
        </View>
        <Button label={t('onboarding.healthSkip')} variant="ghost" onPress={() => router.push('/onboarding/notifications')} />
      </View>
    </OnboardingShell>
  );
}
