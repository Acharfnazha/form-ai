import React, { useState } from 'react';
import { router } from 'expo-router';
import { useTranslation } from '@/localization/i18n';
import { useProfileStore } from '@/store/profileStore';
import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { SelectionCard } from '@/components/onboarding/SelectionCard';
import type { ActivityLevel } from '@/types/domain';

const LEVELS: { value: ActivityLevel; icon: 'bed' | 'walk' | 'bicycle' | 'flash' }[] = [
  { value: 'sedentary', icon: 'bed' },
  { value: 'light', icon: 'walk' },
  { value: 'moderate', icon: 'bicycle' },
  { value: 'very_active', icon: 'flash' },
];

function label(v: ActivityLevel) {
  return { sedentary: 'Sedentary', light: 'Light', moderate: 'Moderate', very_active: 'VeryActive' }[v];
}

export default function ActivityStep() {
  const { t } = useTranslation();
  const profile = useProfileStore((s) => s.profile);
  const updateProfile = useProfileStore((s) => s.updateProfile);
  const [selected, setSelected] = useState<ActivityLevel>(profile.activityLevel);

  return (
    <OnboardingShell
      step={2}
      totalSteps={9}
      title={t('onboarding.activityTitle')}
      ctaLabel={t('common.continue')}
      onContinue={() => {
        updateProfile({ activityLevel: selected });
        router.push('/onboarding/training');
      }}
    >
      {LEVELS.map((l) => (
        <SelectionCard
          key={l.value}
          icon={l.icon}
          title={t(`onboarding.activity${label(l.value)}`)}
          selected={selected === l.value}
          onPress={() => setSelected(l.value)}
        />
      ))}
    </OnboardingShell>
  );
}
