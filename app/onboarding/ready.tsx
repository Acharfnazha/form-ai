import React, { useEffect } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { useProfileStore } from '@/store/profileStore';
import { useSettingsStore } from '@/store/settingsStore';
import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { MetricTile } from '@/components/common/MetricTile';
import { Row } from '@/components/common/Row';

export default function ReadyStep() {
  const theme = useTheme();
  const { t } = useTranslation();
  const profile = useProfileStore((s) => s.profile);
  const targets = useProfileStore((s) => s.targets);
  const recalculateTargets = useProfileStore((s) => s.recalculateTargets);
  const setOnboardingComplete = useSettingsStore((s) => s.setOnboardingComplete);

  useEffect(() => {
    recalculateTargets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <OnboardingShell
      step={8}
      totalSteps={9}
      title={t('onboarding.readyTitle', { name: profile.name })}
      subtitle={t('onboarding.targetsSubtitle')}
      ctaLabel={t('onboarding.readyCta')}
      onContinue={() => {
        setOnboardingComplete(true);
        router.replace('/(tabs)/today');
      }}
    >
      <View style={{ marginTop: 8 }}>
        <MetricTile label={t('onboarding.targetCalories')} value={`${targets.calories}`} color={theme.colors.brand} />
        <View style={{ height: 12 }} />
        <Row gap={12}>
          <MetricTile label={t('onboarding.targetProtein')} value={`${targets.protein}g`} color={theme.colors.protein} />
          <MetricTile label={t('onboarding.targetCarbs')} value={`${targets.carbs}g`} color={theme.colors.carbs} />
          <MetricTile label={t('onboarding.targetFat')} value={`${targets.fat}g`} color={theme.colors.fat} />
        </Row>
      </View>
    </OnboardingShell>
  );
}
