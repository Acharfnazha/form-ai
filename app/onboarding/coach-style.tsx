import React, { useState } from 'react';
import { router } from 'expo-router';
import { useTranslation } from '@/localization/i18n';
import { useProfileStore } from '@/store/profileStore';
import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { SelectionCard } from '@/components/onboarding/SelectionCard';
import type { CoachingStyle } from '@/types/domain';

const STYLES: { value: CoachingStyle; icon: 'flash' | 'heart' | 'stats-chart' }[] = [
  { value: 'direct', icon: 'flash' },
  { value: 'gentle', icon: 'heart' },
  { value: 'data_driven', icon: 'stats-chart' },
];
const label = (v: CoachingStyle) => ({ direct: 'Direct', gentle: 'Gentle', data_driven: 'DataDriven' }[v]);

export default function CoachStyleStep() {
  const { t } = useTranslation();
  const profile = useProfileStore((s) => s.profile);
  const updateProfile = useProfileStore((s) => s.updateProfile);
  const [selected, setSelected] = useState<CoachingStyle>(profile.coachingStyle);

  return (
    <OnboardingShell
      step={5}
      totalSteps={9}
      title={t('onboarding.coachStyleTitle')}
      ctaLabel={t('common.continue')}
      onContinue={() => {
        updateProfile({ coachingStyle: selected });
        router.push('/onboarding/health');
      }}
    >
      {STYLES.map((s) => (
        <SelectionCard
          key={s.value}
          icon={s.icon}
          title={t(`onboarding.coachStyle${label(s.value)}`)}
          description={t(`onboarding.coachStyle${label(s.value)}Desc`)}
          selected={selected === s.value}
          onPress={() => setSelected(s.value)}
        />
      ))}
    </OnboardingShell>
  );
}
