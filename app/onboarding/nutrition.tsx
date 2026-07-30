import React, { useState } from 'react';
import { TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { useProfileStore } from '@/store/profileStore';
import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { SelectionCard } from '@/components/onboarding/SelectionCard';
import { Chip } from '@/components/common/Chip';
import { AppText } from '@/components/common/AppText';
import { Row } from '@/components/common/Row';
import type { DietaryPreference } from '@/types/domain';

const DIETS: DietaryPreference[] = ['omnivore', 'vegetarian', 'vegan', 'pescatarian', 'halal'];
const dietLabel = (v: DietaryPreference) =>
  ({ omnivore: 'Omnivore', vegetarian: 'Vegetarian', vegan: 'Vegan', pescatarian: 'Pescatarian', halal: 'Halal' }[v]);

const COMMON_ALLERGIES = ['Dairy', 'Peanuts', 'Shellfish', 'Gluten', 'Eggs', 'Soy'];

export default function NutritionStep() {
  const theme = useTheme();
  const { t } = useTranslation();
  const profile = useProfileStore((s) => s.profile);
  const updateProfile = useProfileStore((s) => s.updateProfile);

  const [diets, setDiets] = useState<DietaryPreference[]>(profile.dietaryPreferences);
  const [allergies, setAllergies] = useState<string[]>(profile.allergies);
  const [customAllergy, setCustomAllergy] = useState('');

  function toggleDiet(d: DietaryPreference) {
    setDiets((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]));
  }
  function toggleAllergy(a: string) {
    setAllergies((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]));
  }

  return (
    <OnboardingShell
      step={4}
      totalSteps={9}
      title={t('onboarding.nutritionTitle')}
      subtitle={t('onboarding.nutritionSubtitle')}
      ctaLabel={t('common.continue')}
      onContinue={() => {
        const finalAllergies = customAllergy.trim() ? [...allergies, customAllergy.trim()] : allergies;
        updateProfile({ dietaryPreferences: diets.length ? diets : ['omnivore'], allergies: finalAllergies });
        router.push('/onboarding/coach-style');
      }}
    >
      {DIETS.map((d) => (
        <SelectionCard
          key={d}
          multi
          title={t(`onboarding.diet${dietLabel(d)}`)}
          selected={diets.includes(d)}
          onPress={() => toggleDiet(d)}
        />
      ))}

      <AppText variant="labelCaps" color={theme.colors.onSurfaceVariant} style={{ marginTop: 8, marginBottom: 10 }}>
        {t('onboarding.allergiesTitle')}
      </AppText>
      <AppText variant="bodySm" color={theme.colors.onSurfaceVariant} style={{ marginBottom: 12 }}>
        {t('onboarding.allergiesSubtitle')}
      </AppText>
      <Row gap={8} wrap style={{ marginBottom: 16 }}>
        {COMMON_ALLERGIES.map((a) => (
          <Chip key={a} label={a} selected={allergies.includes(a)} onPress={() => toggleAllergy(a)} />
        ))}
      </Row>
      <TextInput
        value={customAllergy}
        onChangeText={setCustomAllergy}
        placeholder="Other (optional)"
        placeholderTextColor={theme.colors.outline}
        style={{
          backgroundColor: theme.colors.surfaceContainerLow,
          borderRadius: theme.radius.lg,
          borderWidth: 1,
          borderColor: theme.colors.hairline,
          paddingHorizontal: 16,
          height: 48,
          color: theme.colors.onBackground,
        }}
      />
      <View style={{ height: 8 }} />
    </OnboardingShell>
  );
}
