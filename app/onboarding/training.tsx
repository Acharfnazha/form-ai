import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { useProfileStore } from '@/store/profileStore';
import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { SelectionCard } from '@/components/onboarding/SelectionCard';
import { AppText } from '@/components/common/AppText';
import { Row } from '@/components/common/Row';
import type { TrainingEnv, TrainingExperience } from '@/types/domain';

const ENVS: { value: TrainingEnv; icon: 'barbell' | 'home' | 'body' }[] = [
  { value: 'gym', icon: 'barbell' },
  { value: 'home', icon: 'home' },
  { value: 'bodyweight', icon: 'body' },
];
const envLabel = (v: TrainingEnv) => ({ gym: 'Gym', home: 'Home', bodyweight: 'Bodyweight' }[v]);

const EXPS: TrainingExperience[] = ['beginner', 'intermediate', 'advanced'];
const expLabel = (v: TrainingExperience) => ({ beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' }[v]);

export default function TrainingStep() {
  const theme = useTheme();
  const { t } = useTranslation();
  const profile = useProfileStore((s) => s.profile);
  const updateProfile = useProfileStore((s) => s.updateProfile);

  const [days, setDays] = useState(profile.trainingDaysPerWeek);
  const [env, setEnv] = useState<TrainingEnv>(profile.trainingEnv);
  const [experience, setExperience] = useState<TrainingExperience>(profile.trainingExperience);

  return (
    <OnboardingShell
      step={3}
      totalSteps={9}
      title={t('onboarding.trainingTitle')}
      ctaLabel={t('common.continue')}
      onContinue={() => {
        updateProfile({ trainingDaysPerWeek: days, trainingEnv: env, trainingExperience: experience });
        router.push('/onboarding/nutrition');
      }}
    >
      <AppText variant="labelCaps" color={theme.colors.onSurfaceVariant} style={{ marginBottom: 10 }}>
        {t('onboarding.trainingDaysLabel')}
      </AppText>
      <Row gap={8} style={{ marginBottom: 24 }} wrap>
        {[2, 3, 4, 5, 6].map((d) => (
          <Pressable
            key={d}
            onPress={() => setDays(d)}
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: days === d ? theme.colors.brand : theme.colors.surfaceContainer,
              borderWidth: 1,
              borderColor: days === d ? theme.colors.brand : theme.colors.hairline,
            }}
          >
            <AppText variant="titleSm" color={days === d ? theme.colors.onBrand : theme.colors.onBackground}>
              {d}
            </AppText>
          </Pressable>
        ))}
      </Row>

      <AppText variant="labelCaps" color={theme.colors.onSurfaceVariant} style={{ marginBottom: 10 }}>
        {t('onboarding.trainingEnvTitle')}
      </AppText>
      <View style={{ marginBottom: 12 }}>
        {ENVS.map((e) => (
          <SelectionCard
            key={e.value}
            icon={e.icon}
            title={t(`onboarding.trainingEnv${envLabel(e.value)}`)}
            selected={env === e.value}
            onPress={() => setEnv(e.value)}
          />
        ))}
      </View>

      <AppText variant="labelCaps" color={theme.colors.onSurfaceVariant} style={{ marginBottom: 10 }}>
        {t('onboarding.trainingExpTitle')}
      </AppText>
      <Row gap={8}>
        {EXPS.map((exp) => (
          <Pressable
            key={exp}
            onPress={() => setExperience(exp)}
            style={{
              flex: 1,
              paddingVertical: 12,
              borderRadius: theme.radius.lg,
              alignItems: 'center',
              backgroundColor: experience === exp ? theme.colors.brand : theme.colors.surfaceContainer,
              borderWidth: 1,
              borderColor: experience === exp ? theme.colors.brand : theme.colors.hairline,
            }}
          >
            <AppText variant="bodySm" color={experience === exp ? theme.colors.onBrand : theme.colors.onBackground}>
              {t(`onboarding.trainingExp${expLabel(exp)}`)}
            </AppText>
          </Pressable>
        ))}
      </Row>
    </OnboardingShell>
  );
}
