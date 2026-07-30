import React from 'react';
import { Image, Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { useProfileStore } from '@/store/profileStore';
import { useNutritionStore, selectTodayMeals, selectTodayTotals } from '@/store/nutritionStore';
import { useTrainingStore } from '@/store/trainingStore';
import { useCoachStore } from '@/store/coachStore';
import { useSettingsStore } from '@/store/settingsStore';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { AppText } from '@/components/common/AppText';
import { Row } from '@/components/common/Row';
import { Card } from '@/components/common/Card';
import { RingProgress } from '@/components/common/RingProgress';
import { EmptyState } from '@/components/common/EmptyState';
import { IconButton } from '@/components/common/IconButton';
import { demoImages } from '@/data/images';

function greetingKey() {
  const hour = new Date().getHours();
  if (hour < 12) return 'today.greetingMorning';
  if (hour < 18) return 'today.greetingAfternoon';
  return 'today.greetingEvening';
}

export default function TodayScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const profile = useProfileStore((s) => s.profile);
  const targets = useProfileStore((s) => s.targets);
  const meals = useNutritionStore((s) => s.meals);
  const addWater = useNutritionStore((s) => s.addWater);
  const waterMl = useNutritionStore((s) => s.waterMl);
  const waterTargetMl = useNutritionStore((s) => s.waterTargetMl);
  const gentleTracking = useSettingsStore((s) => s.gentleTracking);

  const weeklySchedule = useTrainingStore((s) => s.weeklySchedule);
  const workoutsById = useTrainingStore((s) => s.workoutsById);
  const dailyPriorityTitle = useCoachStore((s) => s.dailyPriorityTitle);
  const dailyPriorityBody = useCoachStore((s) => s.dailyPriorityBody);

  const todayMeals = selectTodayMeals(meals);
  const totals = selectTodayTotals(meals);
  const caloriesRemaining = Math.max(targets.calories - totals.calories, 0);
  const progress = Math.min(totals.calories / targets.calories, 1);

  const todayEntry = weeklySchedule.find((d) => d.status === 'active');
  const todayWorkout = todayEntry?.workoutId ? workoutsById[todayEntry.workoutId] : undefined;

  const dateLabel = new Date()
    .toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })
    .toUpperCase();

  return (
    <ScreenContainer>
      <View style={{ paddingHorizontal: theme.spacing.containerPadding, paddingTop: 8 }}>
        <Row justify="space-between" style={{ marginBottom: 20 }}>
          <Row gap={10}>
            <Image source={{ uri: demoImages.avatarSmall }} style={{ width: 32, height: 32, borderRadius: 16 }} />
            <AppText variant="titleMd">{t('common.appName')}</AppText>
          </Row>
          <IconButton
            icon="settings-outline"
            accessibilityLabel="Settings"
            background="transparent"
            onPress={() => router.push('/settings/index')}
          />
        </Row>

        <View style={{ marginBottom: 20 }}>
          <AppText variant="labelCaps" color={theme.colors.brand}>
            {dateLabel}
          </AppText>
          <AppText variant="headlineLgMobile" style={{ marginTop: 4 }}>
            {t(greetingKey(), { name: profile.name })}
          </AppText>
        </View>

        <Row gap={16} style={{ marginBottom: 16 }} wrap>
          {/* Nutrition card */}
          <Card style={{ flex: 1, minWidth: 260 }}>
            <Row justify="space-between" align="flex-start" style={{ marginBottom: 16 }}>
              <View>
                <AppText variant="labelCaps" color={theme.colors.onSurfaceVariant}>
                  {t('today.calories').toUpperCase()}
                </AppText>
                <Row gap={6} align="baseline">
                  <AppText variant="displayLg" color={theme.colors.brand}>
                    {totals.calories}
                  </AppText>
                  <AppText variant="titleSm" color={theme.colors.outline}>
                    {' '}/ {targets.calories}
                  </AppText>
                </Row>
              </View>
              <RingProgress size={64} strokeWidth={6} progress={progress} trackColor={theme.colors.hairline} fillColor={theme.colors.brand}>
                <Ionicons name="flash" size={20} color={theme.colors.brand} />
              </RingProgress>
            </Row>
            <Row justify="space-around" style={{ borderTopWidth: 1, borderTopColor: theme.colors.hairline, paddingTop: 12 }}>
              <MacroStat label={t('today.protein')} value={totals.protein} color={theme.colors.protein} />
              <MacroStat label={t('today.carbs')} value={totals.carbs} color={theme.colors.carbs} />
              <MacroStat label={t('today.fat')} value={totals.fat} color={theme.colors.fat} />
            </Row>
          </Card>

          {/* Coach insight */}
          <Card style={{ flex: 1, minWidth: 260, position: 'relative', overflow: 'hidden' }}>
            <Row gap={6} style={{ marginBottom: 8 }}>
              <Ionicons name="sparkles" size={16} color={theme.colors.coach} />
              <AppText variant="labelCaps" color={theme.colors.coach}>
                {t('today.coachInsight').toUpperCase()}
              </AppText>
            </Row>
            <AppText variant="bodySm" color={theme.colors.onSurface} numberOfLines={4}>
              {dailyPriorityBody}
            </AppText>
            <Pressable onPress={() => router.push('/(tabs)/coach')} style={{ marginTop: 12 }}>
              <Row gap={4}>
                <AppText variant="labelCaps" color={theme.colors.brand}>
                  {t('today.viewRecommendation').toUpperCase()}
                </AppText>
                <Ionicons name="arrow-forward" size={14} color={theme.colors.brand} />
              </Row>
            </Pressable>
          </Card>
        </Row>

        {/* Workout preview */}
        <Row justify="space-between" style={{ marginBottom: 10, marginTop: 8 }}>
          <AppText variant="titleMd">{t('today.todaysWorkout')}</AppText>
          <AppText
            variant="labelCaps"
            color={theme.colors.brand}
            onPress={() => router.push('/(tabs)/training')}
          >
            {t('common.viewAll').toUpperCase()}
          </AppText>
        </Row>

        {todayWorkout ? (
          <Card padding={0} style={{ marginBottom: 20, overflow: 'hidden' }} onPress={() => router.push(`/workout/${todayWorkout.id}`)}>
            <Image source={{ uri: demoImages.workoutHomeGym }} style={{ width: '100%', height: 140 }} />
            <View style={{ padding: 16 }}>
              <Row justify="space-between" align="center">
                <View>
                  <AppText variant="labelCaps" color={theme.colors.brand}>
                    {todayWorkout.tag}
                  </AppText>
                  <AppText variant="titleMd">{todayWorkout.name}</AppText>
                  <Row gap={12} style={{ marginTop: 6 }}>
                    <Row gap={4}>
                      <Ionicons name="time-outline" size={14} color={theme.colors.outline} />
                      <AppText variant="monoData" color={theme.colors.onSurfaceVariant}>
                        {todayWorkout.durationMin}{t('common.minutes')}
                      </AppText>
                    </Row>
                    <Row gap={4}>
                      <Ionicons name="flame-outline" size={14} color={theme.colors.outline} />
                      <AppText variant="monoData" color={theme.colors.onSurfaceVariant}>
                        {todayWorkout.estCalories} {t('common.kcal')}
                      </AppText>
                    </Row>
                  </Row>
                </View>
              </Row>
            </View>
          </Card>
        ) : (
          <Card style={{ marginBottom: 20 }}>
            <AppText variant="titleSm">{t('today.restDay')}</AppText>
            <AppText variant="bodySm" color={theme.colors.onSurfaceVariant} style={{ marginTop: 4 }}>
              {t('today.restDayDesc')}
            </AppText>
          </Card>
        )}

        <Row gap={16} wrap style={{ marginBottom: 20 }}>
          {/* Water */}
          <Card style={{ flex: 1, minWidth: 260 }}>
            <Row justify="space-between">
              <Row gap={12}>
                <View
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 14,
                    backgroundColor: `${theme.colors.brand}22`,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="water" size={20} color={theme.colors.brand} />
                </View>
                <View>
                  <AppText variant="labelCaps" color={theme.colors.onSurfaceVariant}>
                    {t('today.hydration').toUpperCase()}
                  </AppText>
                  <AppText variant="titleMd">
                    {(waterMl / 1000).toFixed(1)} <AppText variant="bodySm" color={theme.colors.outline}>/ {(waterTargetMl / 1000).toFixed(1)} L</AppText>
                  </AppText>
                </View>
              </Row>
              <IconButton
                icon="add"
                accessibilityLabel="Add water"
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                  addWater(250);
                }}
              />
            </Row>
          </Card>
        </Row>

        {!gentleTracking && (
          <>
            <Row justify="space-between" style={{ marginBottom: 10 }}>
              <AppText variant="titleMd">{t('today.recentMeals')}</AppText>
              <IconButton
                icon="add-circle"
                accessibilityLabel="Add meal"
                background="transparent"
                color={theme.colors.brand}
                onPress={() => router.push('/(tabs)/scan')}
              />
            </Row>

            {todayMeals.length === 0 ? (
              <EmptyState
                icon="restaurant-outline"
                title={t('today.noMealsYet')}
                description={t('today.noMealsYetDesc')}
                actionLabel={t('tabs.scan')}
                onAction={() => router.push('/(tabs)/scan')}
              />
            ) : (
              <View style={{ gap: 8 }}>
                {todayMeals.map((meal) => (
                  <Card key={meal.id} padding={10} onPress={() => router.push(`/meal/${meal.id}`)}>
                    <Row justify="space-between">
                      <Row gap={10} style={{ flex: 1 }}>
                        {meal.imageUri ? (
                          <Image source={{ uri: meal.imageUri }} style={{ width: 40, height: 40, borderRadius: 10 }} />
                        ) : (
                          <View style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: theme.colors.surfaceContainerHigh }} />
                        )}
                        <View style={{ flex: 1 }}>
                          <AppText variant="bodySm" style={{ fontWeight: '600' }} numberOfLines={1}>
                            {meal.name}
                          </AppText>
                          <AppText variant="caption" color={theme.colors.outline}>
                            {meal.type.toUpperCase()} • {new Date(meal.loggedAt).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}
                          </AppText>
                        </View>
                      </Row>
                      <AppText variant="monoData" color={theme.colors.brand}>
                        {meal.calories} {t('common.kcal')}
                      </AppText>
                    </Row>
                  </Card>
                ))}
              </View>
            )}
          </>
        )}
      </View>
    </ScreenContainer>
  );
}

function MacroStat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <AppText variant="labelCaps" color={color}>
        {value}g
      </AppText>
      <AppText variant="caption" color="#909097">
        {label.toUpperCase()}
      </AppText>
    </View>
  );
}
