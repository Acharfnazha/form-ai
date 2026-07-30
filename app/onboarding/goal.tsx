import React, { useState } from 'react';
import { router } from 'expo-router';
import { useTranslation } from '@/localization/i18n';
import { useProfileStore } from '@/store/profileStore';
import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { SelectionCard } from '@/components/onboarding/SelectionCard';
import type { Goal } from '@/types/domain';

const GOALS: { value: Goal; icon: 'body' | 'barbell' | 'flame' | 'speedometer' }[] = [
  { value: 'recomposition', icon: 'body' },
  { value: 'muscle', icon: 'barbell' },
  { value: 'fat_loss', icon: 'flame' },
  { value: 'performance', icon: 'speedometer' },
];

export default function GoalStep() {
  const { t } = useTranslation();
  const profile = useProfileStore((s) => s.profile);
  const updateProfile = useProfileStore((s) => s.updateProfile);
  const [selected, setSelected] = useState<Goal>(profile.goal);

  return (
    <OnboardingShell
      step={0}
      totalSteps={9}
      title={t('onboarding.goalTitle')}
      subtitle={t('onboarding.goalSubtitle')}
      ctaLabel={t('common.continue')}
      onContinue={() => {
        updateProfile({ goal: selected });
        router.push('/onboarding/body');
      }}
    >
      {GOALS.map((g) => (
        <SelectionCard
          key={g.value}
          icon={g.icon}
          title={t(`onboarding.goal${capitalize(g.value)}`)}
          description={t(`onboarding.goal${capitalize(g.value)}Desc`)}
          selected={selected === g.value}
          onPress={() => setSelected(g.value)}
        />
      ))}
    </OnboardingShell>
  );
}

function capitalize(value: string) {
  return value
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}
