import React, { useState } from 'react';
import { Image, Pressable, Share, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { useMealDraftStore } from '@/store/mealDraftStore';
import { useNutritionStore } from '@/store/nutritionStore';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { AppText } from '@/components/common/AppText';
import { Row } from '@/components/common/Row';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { IconButton } from '@/components/common/IconButton';
import { ConfidenceBadge } from '@/components/common/ConfidenceBadge';
import { MetricTile } from '@/components/common/MetricTile';
import { EmptyState } from '@/components/common/EmptyState';
import type { Ingredient, Meal } from '@/types/domain';

export default function MealResultScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const imageUris = useMealDraftStore((s) => s.imageUris);
  const mealType = useMealDraftStore((s) => s.mealType);
  const result = useMealDraftStore((s) => s.result);
  const updateResult = useMealDraftStore((s) => s.updateResult);
  const resetDraft = useMealDraftStore((s) => s.reset);
  const addMeal = useNutritionStore((s) => s.addMeal);

  const [editing, setEditing] = useState(false);
  const [editingIngredient, setEditingIngredient] = useState<Ingredient | null>(null);
  const [savedToast, setSavedToast] = useState(false);

  if (!result) {
    return (
      <ScreenContainer>
        <EmptyState
          icon="alert-circle-outline"
          title={t('scan.analysisFailedTitle')}
          description={t('scan.analysisFailedBody')}
          actionLabel={t('common.retry')}
          onAction={() => router.back()}
        />
      </ScreenContainer>
    );
  }

  function removeIngredient(id: string) {
    if (!result) return;
    updateResult({ ingredients: result.ingredients.filter((i) => i.id !== id) });
  }

  function saveIngredientEdit(id: string, quantity: string) {
    if (!result) return;
    updateResult({ ingredients: result.ingredients.map((i) => (i.id === id ? { ...i, quantity } : i)) });
    setEditingIngredient(null);
  }

  function handleAddToLog() {
    if (!result) return;
    const meal: Meal = {
      id: `meal-${Date.now()}`,
      name: result.name,
      type: mealType,
      loggedAt: new Date().toISOString(),
      imageUri: imageUris[0],
      calories: result.calories,
      calorieRangeLow: result.calorieRangeLow,
      calorieRangeHigh: result.calorieRangeHigh,
      protein: result.protein,
      carbs: result.carbs,
      fat: result.fat,
      fiber: result.fiber,
      method: result.method,
      confidence: result.confidence,
      confidenceNote: result.confidenceNote,
      ingredients: result.ingredients,
      coachNote: result.coachNote,
      source: 'scan',
    };
    addMeal(meal);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    setSavedToast(true);
    setTimeout(() => {
      resetDraft();
      router.replace('/(tabs)/today');
    }, 700);
  }

  return (
    <>
    <ScreenContainer scroll edges={['top', 'bottom']}>
      <View style={{ position: 'relative' }}>
        {imageUris[0] ? (
          <Image source={{ uri: imageUris[0] }} style={{ width: '100%', height: 260 }} />
        ) : (
          <View style={{ width: '100%', height: 260, backgroundColor: theme.colors.surfaceContainerHigh }} />
        )}
        <View style={{ position: 'absolute', top: 16, left: 16 }}>
          <IconButton icon="close" accessibilityLabel={t('common.close')} onPress={() => router.back()} background="rgba(5,20,36,0.5)" color="#fff" />
        </View>
        <View style={{ position: 'absolute', bottom: 16, left: 20 }}>
          <ConfidenceBadge level={result.confidence} />
          {result.confidenceNote ? (
            <AppText variant="bodySm" color="#fff" style={{ marginTop: 6, fontStyle: 'italic' }}>
              "{result.confidenceNote}"
            </AppText>
          ) : null}
        </View>
      </View>

      <View style={{ paddingHorizontal: theme.spacing.containerPadding, paddingTop: 20 }}>
        <Row justify="space-between" align="flex-start" style={{ marginBottom: 20 }}>
          <View style={{ flex: 1 }}>
            <AppText variant="headlineLgMobile">{result.name}</AppText>
            {result.method ? (
              <Row gap={6} style={{ marginTop: 4 }}>
                <Ionicons name="restaurant" size={16} color={theme.colors.brand} />
                <AppText variant="monoData" color={theme.colors.brand}>
                  {t('meal.method', { method: result.method })}
                </AppText>
              </Row>
            ) : null}
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <AppText variant="displayLg" color={theme.colors.onBackground}>
              {result.calories}
            </AppText>
            <AppText variant="caption" color={theme.colors.onSurfaceVariant}>
              {t('meal.estimatedKcal', { low: result.calorieRangeLow, high: result.calorieRangeHigh })}
            </AppText>
          </View>
        </Row>

        <Row gap={12} style={{ marginBottom: 20 }}>
          <MetricTile label={t('today.protein')} value={`${result.protein}g`} color={theme.colors.protein} />
          <MetricTile label={t('today.carbs')} value={`${result.carbs}g`} color={theme.colors.carbs} />
          <MetricTile label={t('today.fat')} value={`${result.fat}g`} color={theme.colors.fat} />
        </Row>

        {result.coachNote ? (
          <Card style={{ marginBottom: 20, backgroundColor: theme.colors.coachContainer, borderColor: `${theme.colors.coach}33` }}>
            <Row gap={10} align="flex-start">
              <Ionicons name="sparkles" size={18} color={theme.colors.coach} />
              <View style={{ flex: 1 }}>
                <AppText variant="labelCaps" color={theme.colors.coach} style={{ marginBottom: 4 }}>
                  {t('today.coachInsight').toUpperCase()}
                </AppText>
                <AppText variant="bodySm" color={theme.colors.onSurface}>
                  {result.coachNote}
                </AppText>
              </View>
            </Row>
          </Card>
        ) : null}

        <Row justify="space-between" style={{ marginBottom: 12 }}>
          <AppText variant="titleMd">{t('meal.detectedIngredients')}</AppText>
          <Pressable onPress={() => setEditing((e) => !e)}>
            <Row gap={4}>
              <Ionicons name="create-outline" size={16} color={theme.colors.brand} />
              <AppText variant="labelCaps" color={theme.colors.brand}>
                {t('meal.editIngredients').toUpperCase()}
              </AppText>
            </Row>
          </Pressable>
        </Row>

        <View style={{ gap: 8, marginBottom: 24 }}>
          {result.ingredients.map((ing) => (
            <Card key={ing.id} padding={12} onPress={() => editing && setEditingIngredient(ing)}>
              <Row justify="space-between">
                <Row gap={10} style={{ flex: 1 }}>
                  <View
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: theme.colors.surfaceContainerHigh,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons name="nutrition-outline" size={18} color={theme.colors.brand} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <AppText variant="bodySm" style={{ fontWeight: '600' }}>
                      {ing.name}
                    </AppText>
                    {ing.detail ? (
                      <AppText variant="caption" color={theme.colors.onSurfaceVariant}>
                        {ing.detail}
                      </AppText>
                    ) : null}
                  </View>
                </Row>
                <Row gap={10}>
                  <AppText variant="monoData">{ing.quantity}</AppText>
                  {editing ? (
                    <IconButton icon="trash-outline" accessibilityLabel="Remove" size={32} background="transparent" color={theme.colors.destructive} onPress={() => removeIngredient(ing.id)} />
                  ) : (
                    <Ionicons name="chevron-forward" size={16} color={theme.colors.outline} />
                  )}
                </Row>
              </Row>
            </Card>
          ))}
        </View>

        <Button label={t('meal.addToLog')} onPress={handleAddToLog} icon="checkmark-circle" size="lg" />
        <Row gap={12} style={{ marginTop: 12, marginBottom: 24 }}>
          <View style={{ flex: 1 }}>
            <Button label={t('meal.askCoach')} variant="secondary" onPress={() => router.push('/(tabs)/coach')} icon="chatbubble-outline" iconPosition="left" />
          </View>
          <View style={{ flex: 1 }}>
            <Button
              label={t('meal.share')}
              variant="ghost"
              onPress={() =>
                Share.share({
                  message: `${result.name} — ${result.calories} kcal (${result.protein}g protein, ${result.carbs}g carbs, ${result.fat}g fat) via FORM AI`,
                })
              }
              icon="share-outline"
              iconPosition="left"
            />
          </View>
        </Row>
      </View>
    </ScreenContainer>

      {editingIngredient ? (
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 100, elevation: 100 }}>
          <Pressable
            style={{ flex: 1, backgroundColor: theme.colors.overlayScrim, justifyContent: 'flex-end' }}
            onPress={() => setEditingIngredient(null)}
          >
            <Pressable
              onPress={(e) => e.stopPropagation()}
              style={{
                backgroundColor: theme.colors.surfaceContainerHigh,
                borderTopLeftRadius: 24,
                borderTopRightRadius: 24,
                padding: 24,
              }}
            >
              <IngredientEditor
                ingredient={editingIngredient}
                onCancel={() => setEditingIngredient(null)}
                onSave={(qty) => saveIngredientEdit(editingIngredient.id, qty)}
              />
            </Pressable>
          </Pressable>
        </View>
      ) : null}

      {savedToast ? (
        <View
          style={{
            position: 'absolute',
            bottom: 40,
            left: 20,
            right: 20,
            backgroundColor: theme.colors.success,
            borderRadius: 14,
            padding: 14,
            alignItems: 'center',
          }}
        >
          <AppText variant="bodySm" color={theme.colors.onBrand}>
            {t('meal.savedToLog')}
          </AppText>
        </View>
      ) : null}
    </>
  );
}

function IngredientEditor({
  ingredient,
  onSave,
  onCancel,
}: {
  ingredient: Ingredient;
  onSave: (quantity: string) => void;
  onCancel: () => void;
}) {
  const theme = useTheme();
  const { t } = useTranslation();
  const [quantity, setQuantity] = useState(ingredient.quantity);

  return (
    <View>
      <AppText variant="titleMd" style={{ marginBottom: 16 }}>
        {ingredient.name}
      </AppText>
      <TextInput
        value={quantity}
        onChangeText={setQuantity}
        style={{
          backgroundColor: theme.colors.surfaceContainerLow,
          borderRadius: theme.radius.lg,
          borderWidth: 1,
          borderColor: theme.colors.hairline,
          paddingHorizontal: 16,
          height: 52,
          color: theme.colors.onBackground,
          marginBottom: 16,
        }}
        autoFocus
      />
      <Row gap={12}>
        <View style={{ flex: 1 }}>
          <Button label={t('common.cancel')} variant="ghost" onPress={onCancel} />
        </View>
        <View style={{ flex: 1 }}>
          <Button label={t('common.save')} onPress={() => onSave(quantity)} />
        </View>
      </Row>
    </View>
  );
}
