import React, { useState } from 'react';
import { TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { useProfileStore } from '@/store/profileStore';
import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { AppText } from '@/components/common/AppText';

function FieldInput({
  label,
  value,
  onChangeText,
  suffix,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  suffix?: string;
}) {
  const theme = useTheme();
  return (
    <View style={{ marginBottom: 20 }}>
      <AppText variant="labelCaps" color={theme.colors.onSurfaceVariant} style={{ marginBottom: 8 }}>
        {label}
      </AppText>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: theme.colors.surfaceContainerLow,
          borderRadius: theme.radius.lg,
          borderWidth: 1,
          borderColor: theme.colors.hairline,
          paddingHorizontal: 16,
          height: 56,
        }}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          keyboardType="decimal-pad"
          placeholder="0"
          placeholderTextColor={theme.colors.outline}
          style={{
            flex: 1,
            fontSize: 20,
            fontFamily: theme.type.monoDataLg.fontFamily as string,
            color: theme.colors.onBackground,
          }}
          accessibilityLabel={label}
        />
        {suffix ? (
          <AppText variant="bodySm" color={theme.colors.outline}>
            {suffix}
          </AppText>
        ) : null}
      </View>
    </View>
  );
}

export default function BodyStep() {
  const theme = useTheme();
  const { t } = useTranslation();
  const profile = useProfileStore((s) => s.profile);
  const updateProfile = useProfileStore((s) => s.updateProfile);

  const [height, setHeight] = useState(String(profile.heightCm));
  const [weight, setWeight] = useState(String(profile.weightKg));
  const [goalLow, setGoalLow] = useState(String(profile.goalWeightRangeKg[0]));
  const [goalHigh, setGoalHigh] = useState(String(profile.goalWeightRangeKg[1]));

  return (
    <OnboardingShell
      step={1}
      totalSteps={9}
      title={t('onboarding.bodyTitle')}
      subtitle={t('onboarding.bodySubtitle')}
      ctaLabel={t('common.continue')}
      onContinue={() => {
        updateProfile({
          heightCm: Number(height) || profile.heightCm,
          weightKg: Number(weight) || profile.weightKg,
          goalWeightRangeKg: [Number(goalLow) || goalLow, Number(goalHigh) || goalHigh].map(Number) as [
            number,
            number,
          ],
        });
        router.push('/onboarding/activity');
      }}
    >
      <FieldInput label={t('onboarding.heightLabel')} value={height} onChangeText={setHeight} suffix="cm" />
      <FieldInput label={t('onboarding.weightLabel')} value={weight} onChangeText={setWeight} suffix="kg" />
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <View style={{ flex: 1 }}>
          <FieldInput label={t('onboarding.targetWeightLabel')} value={goalLow} onChangeText={setGoalLow} suffix="kg" />
        </View>
        <View style={{ flex: 1 }}>
          <FieldInput label=" " value={goalHigh} onChangeText={setGoalHigh} suffix="kg" />
        </View>
      </View>
    </OnboardingShell>
  );
}
