import React, { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { useSettingsStore } from '@/store/settingsStore';
import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { Button } from '@/components/common/Button';

export default function NotificationsStep() {
  const theme = useTheme();
  const { t } = useTranslation();
  const setNotificationsEnabled = useSettingsStore((s) => s.setNotificationsEnabled);
  const [requesting, setRequesting] = useState(false);

  function enable() {
    setRequesting(true);
    // Expo Go can request the OS permission, but delivering scheduled pushes reliably
    // needs a development build + push token registration — simulated here for the demo.
    setTimeout(() => {
      setNotificationsEnabled(true);
      setRequesting(false);
      router.push('/onboarding/ready');
    }, 700);
  }

  return (
    <OnboardingShell
      step={7}
      totalSteps={9}
      title={t('onboarding.notificationsTitle')}
      subtitle={t('onboarding.notificationsSubtitle')}
      ctaLabel={t('onboarding.notificationsEnable')}
      onContinue={enable}
      ctaDisabled={requesting}
    >
      <View style={{ alignItems: 'center', paddingVertical: 40 }}>
        <View
          style={{
            width: 96,
            height: 96,
            borderRadius: 48,
            backgroundColor: theme.colors.brandContainer,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 20,
          }}
        >
          <Ionicons name="notifications" size={44} color={theme.colors.brand} />
        </View>
        <Button label={t('common.no')} variant="ghost" onPress={() => router.push('/onboarding/ready')} />
      </View>
    </OnboardingShell>
  );
}
