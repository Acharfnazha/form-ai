import React from 'react';
import { Alert, Image, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { useNutritionStore } from '@/store/nutritionStore';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { AppText } from '@/components/common/AppText';
import { Row } from '@/components/common/Row';
import { Card } from '@/components/common/Card';
import { MetricTile } from '@/components/common/MetricTile';
import { IconButton } from '@/components/common/IconButton';
import { ConfidenceBadge } from '@/components/common/ConfidenceBadge';
import { EmptyState } from '@/components/common/EmptyState';

export default function MealDetailScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const { id } = useLocalSearchParams<{ id: string }>();
  const meals = useNutritionStore((s) => s.meals);
  const removeMeal = useNutritionStore((s) => s.removeMeal);
  const meal = meals.find((m) => m.id === id);

  if (!meal) {
    return (
      <ScreenContainer>
        <EmptyState icon="alert-circle-outline" title="Meal not found" actionLabel={t('common.close')} onAction={() => router.back()} />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <View style={{ position: 'relative' }}>
        {meal.imageUri ? (
          <Image source={{ uri: meal.imageUri }} style={{ width: '100%', height: 220 }} />
        ) : (
          <View style={{ width: '100%', height: 140, backgroundColor: theme.colors.surfaceContainerHigh }} />
        )}
        <View style={{ position: 'absolute', top: 16, left: 16 }}>
          <IconButton icon="close" accessibilityLabel={t('common.close')} onPress={() => router.back()} background="rgba(5,20,36,0.5)" color="#fff" />
        </View>
        <View style={{ position: 'absolute', top: 16, right: 16 }}>
          <IconButton
            icon="trash-outline"
            accessibilityLabel={t('common.delete')}
            background="rgba(5,20,36,0.5)"
            color="#fff"
            onPress={() =>
              Alert.alert(meal.name, 'Remove this meal from your log?', [
                { text: t('common.cancel'), style: 'cancel' },
                {
                  text: t('common.delete'),
                  style: 'destructive',
                  onPress: () => {
                    removeMeal(meal.id);
                    router.back();
                  },
                },
              ])
            }
          />
        </View>
      </View>

      <View style={{ paddingHorizontal: theme.spacing.containerPadding, paddingTop: 20 }}>
        <Row justify="space-between" align="flex-start" style={{ marginBottom: 16 }}>
          <View style={{ flex: 1 }}>
            <AppText variant="headlineLgMobile">{meal.name}</AppText>
            <AppText variant="caption" color={theme.colors.onSurfaceVariant} style={{ marginTop: 4 }}>
              {meal.type.toUpperCase()} • {new Date(meal.loggedAt).toLocaleString(undefined, { hour: 'numeric', minute: '2-digit', month: 'short', day: 'numeric' })}
            </AppText>
          </View>
          <AppText variant="displayLg">{meal.calories}</AppText>
        </Row>

        <ConfidenceBadge level={meal.confidence} />

        <Row gap={12} style={{ marginTop: 20, marginBottom: 20 }}>
          <MetricTile label={t('today.protein')} value={`${meal.protein}g`} color={theme.colors.protein} />
          <MetricTile label={t('today.carbs')} value={`${meal.carbs}g`} color={theme.colors.carbs} />
          <MetricTile label={t('today.fat')} value={`${meal.fat}g`} color={theme.colors.fat} />
        </Row>

        {meal.coachNote ? (
          <Card style={{ marginBottom: 20, backgroundColor: theme.colors.coachContainer, borderColor: `${theme.colors.coach}33` }}>
            <Row gap={10} align="flex-start">
              <Ionicons name="sparkles" size={18} color={theme.colors.coach} />
              <AppText variant="bodySm" color={theme.colors.onSurface} style={{ flex: 1 }}>
                {meal.coachNote}
              </AppText>
            </Row>
          </Card>
        ) : null}

        <AppText variant="titleMd" style={{ marginBottom: 12 }}>
          {t('meal.detectedIngredients')}
        </AppText>
        <View style={{ gap: 8, marginBottom: 24 }}>
          {meal.ingredients.map((ing) => (
            <Card key={ing.id} padding={12}>
              <Row justify="space-between">
                <View>
                  <AppText variant="bodySm" style={{ fontWeight: '600' }}>
                    {ing.name}
                  </AppText>
                  {ing.detail ? (
                    <AppText variant="caption" color={theme.colors.onSurfaceVariant}>
                      {ing.detail}
                    </AppText>
                  ) : null}
                </View>
                <AppText variant="monoData">{ing.quantity}</AppText>
              </Row>
            </Card>
          ))}
        </View>
      </View>
    </ScreenContainer>
  );
}
