import React, { useMemo, useState } from 'react';
import { TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { useNutritionStore } from '@/store/nutritionStore';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { AppText } from '@/components/common/AppText';
import { Row } from '@/components/common/Row';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { IconButton } from '@/components/common/IconButton';
import { EmptyState } from '@/components/common/EmptyState';
import { foodDatabase, type FoodItem } from '@/data/foodDatabase';
import type { Meal, MealType } from '@/types/domain';

export default function ManualLogScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const addMeal = useNutritionStore((s) => s.addMeal);

  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<FoodItem | null>(null);
  const [servings, setServings] = useState(1);

  const results = useMemo(
    () => foodDatabase.filter((f) => f.name.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  function addFood() {
    if (!selected) return;
    const meal: Meal = {
      id: `manual-${Date.now()}`,
      name: selected.name,
      type: 'snack' as MealType,
      loggedAt: new Date().toISOString(),
      calories: Math.round(selected.calories * servings),
      calorieRangeLow: Math.round(selected.calories * servings),
      calorieRangeHigh: Math.round(selected.calories * servings),
      protein: Math.round(selected.protein * servings),
      carbs: Math.round(selected.carbs * servings),
      fat: Math.round(selected.fat * servings),
      fiber: 0,
      confidence: 'high',
      ingredients: [
        { id: 'manual-1', name: selected.name, detail: `${servings} × ${selected.servingLabel}`, quantity: `${servings}`, icon: 'restaurant' },
      ],
      source: 'manual',
    };
    addMeal(meal);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    router.replace('/(tabs)/today');
  }

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <View style={{ paddingHorizontal: theme.spacing.containerPadding, paddingTop: 8 }}>
        <Row justify="space-between" style={{ marginBottom: 16 }}>
          <AppText variant="titleMd">{t('meal.manualTitle')}</AppText>
          <IconButton icon="close" accessibilityLabel={t('common.close')} onPress={() => router.back()} />
        </Row>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: theme.colors.surfaceContainerLow,
            borderRadius: theme.radius.lg,
            borderWidth: 1,
            borderColor: theme.colors.hairline,
            paddingHorizontal: 14,
            height: 48,
            marginBottom: 20,
            gap: 8,
          }}
        >
          <Ionicons name="search" size={18} color={theme.colors.outline} />
          <TextInput
            value={query}
            onChangeText={(v) => {
              setQuery(v);
              setSelected(null);
            }}
            placeholder={t('meal.searchPlaceholder')}
            placeholderTextColor={theme.colors.outline}
            style={{ flex: 1, color: theme.colors.onBackground }}
            accessibilityLabel={t('meal.searchPlaceholder')}
          />
        </View>

        {selected ? (
          <Card style={{ marginBottom: 20 }}>
            <AppText variant="titleSm" style={{ marginBottom: 12 }}>
              {selected.name}
            </AppText>
            <Row justify="space-between" align="center" style={{ marginBottom: 16 }}>
              <AppText variant="labelCaps" color={theme.colors.onSurfaceVariant}>
                {t('meal.servingQty')} ({selected.servingLabel})
              </AppText>
              <Row gap={16}>
                <IconButton icon="remove" accessibilityLabel="decrease" size={32} onPress={() => setServings((s) => Math.max(0.5, s - 0.5))} />
                <AppText variant="titleSm">{servings}</AppText>
                <IconButton icon="add" accessibilityLabel="increase" size={32} onPress={() => setServings((s) => s + 0.5)} />
              </Row>
            </Row>
            <Row gap={12} style={{ marginBottom: 16 }}>
              <AppText variant="monoData" color={theme.colors.brand}>
                {Math.round(selected.calories * servings)} {t('common.kcal')}
              </AppText>
              <AppText variant="monoData" color={theme.colors.protein}>
                P{Math.round(selected.protein * servings)}g
              </AppText>
              <AppText variant="monoData" color={theme.colors.carbs}>
                C{Math.round(selected.carbs * servings)}g
              </AppText>
              <AppText variant="monoData" color={theme.colors.fat}>
                F{Math.round(selected.fat * servings)}g
              </AppText>
            </Row>
            <Button label={t('meal.addFood')} onPress={addFood} icon="checkmark-circle" />
          </Card>
        ) : null}

        {results.length === 0 ? (
          <EmptyState icon="search-outline" title="No matches" description="Try a different search term." />
        ) : (
          <View style={{ gap: 8 }}>
            {results.map((food) => (
              <Card key={food.id} padding={12} onPress={() => setSelected(food)}>
                <Row justify="space-between">
                  <View>
                    <AppText variant="bodySm" style={{ fontWeight: '600' }}>
                      {food.name}
                    </AppText>
                    <AppText variant="caption" color={theme.colors.onSurfaceVariant}>
                      {food.servingLabel}
                    </AppText>
                  </View>
                  <AppText variant="monoData" color={theme.colors.brand}>
                    {food.calories} {t('common.kcal')}
                  </AppText>
                </Row>
              </Card>
            ))}
          </View>
        )}
      </View>
    </ScreenContainer>
  );
}
