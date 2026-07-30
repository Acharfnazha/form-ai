import React from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { useTrainingStore } from '@/store/trainingStore';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { AppText } from '@/components/common/AppText';
import { Row } from '@/components/common/Row';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { ProgressBar } from '@/components/common/ProgressBar';

const DAY_ICON: Record<string, keyof typeof Ionicons.glyphMap> = {
  complete: 'checkmark',
  active: 'flash',
  upcoming: 'time-outline',
  rest: 'bed-outline',
};

export default function TrainingScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const programName = useTrainingStore((s) => s.programName);
  const currentWeek = useTrainingStore((s) => s.currentWeek);
  const totalWeeks = useTrainingStore((s) => s.totalWeeks);
  const recoveryScore = useTrainingStore((s) => s.recoveryScore);
  const sorenessLabel = useTrainingStore((s) => s.sorenessLabel);
  const weeklySchedule = useTrainingStore((s) => s.weeklySchedule);
  const workoutsById = useTrainingStore((s) => s.workoutsById);
  const personalRecords = useTrainingStore((s) => s.personalRecords);

  const todayEntry = weeklySchedule.find((d) => d.status === 'active');
  const todayWorkout = todayEntry?.workoutId ? workoutsById[todayEntry.workoutId] : undefined;

  const readinessLabel =
    recoveryScore >= 75 ? t('training.optimalReadiness') : recoveryScore >= 50 ? t('training.moderateReadiness') : t('training.lowReadiness');

  return (
    <ScreenContainer>
      <View style={{ paddingHorizontal: theme.spacing.containerPadding, paddingTop: 8 }}>
        <Row justify="space-between" align="flex-end" style={{ marginBottom: 20 }}>
          <View>
            <AppText variant="labelCaps" color={theme.colors.brand}>
              {t('training.currentProgram').toUpperCase()}
            </AppText>
            <AppText variant="headlineLgMobile">{programName}</AppText>
          </View>
          <AppText variant="labelCaps" color={theme.colors.outline}>
            {t('training.weekOf', { week: currentWeek, total: totalWeeks })}
          </AppText>
        </Row>

        {todayWorkout ? (
          <Card style={{ marginBottom: 16 }} onPress={() => router.push(`/workout/${todayWorkout.id}`)}>
            <Row gap={8} style={{ marginBottom: 10 }}>
              <View style={{ backgroundColor: `${theme.colors.brand}22`, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 4 }}>
                <AppText variant="caption" color={theme.colors.brand} style={{ fontWeight: '700' }}>
                  {t('training.todaysSession').toUpperCase()}
                </AppText>
              </View>
              <AppText variant="caption" color={theme.colors.outline}>
                • {todayWorkout.durationMin} {t('common.minutes').toUpperCase()}
              </AppText>
            </Row>
            <AppText variant="titleMd" style={{ marginBottom: 16 }}>
              {todayWorkout.name}
            </AppText>
            <Button label={t('training.startWorkout')} onPress={() => router.push(`/workout/${todayWorkout.id}`)} icon="play" />
          </Card>
        ) : (
          <Card style={{ marginBottom: 16 }}>
            <AppText variant="titleSm">{t('training.restDayLabel')}</AppText>
          </Card>
        )}

        <Row gap={16} style={{ marginBottom: 20 }} wrap>
          <Card style={{ flex: 1, minWidth: 150 }}>
            <AppText variant="labelCaps" color={theme.colors.outline}>
              {t('training.recovery').toUpperCase()}
            </AppText>
            <AppText variant="displayLg" color={theme.colors.coach} style={{ fontSize: 36, marginVertical: 4 }}>
              {recoveryScore}%
            </AppText>
            <ProgressBar progress={recoveryScore / 100} color={theme.colors.coach} />
            <AppText variant="caption" color={theme.colors.coach} style={{ marginTop: 8 }}>
              {readinessLabel}
            </AppText>
          </Card>
          <Card style={{ flex: 1, minWidth: 150 }}>
            <AppText variant="labelCaps" color={theme.colors.outline} style={{ marginBottom: 8 }}>
              {t('training.soreness').toUpperCase()}
            </AppText>
            <Ionicons name="body-outline" size={40} color={theme.colors.onSurfaceVariant} style={{ alignSelf: 'center', marginVertical: 8 }} />
            <AppText variant="caption" color={theme.colors.outline} align="center">
              {sorenessLabel}
            </AppText>
          </Card>
        </Row>

        <Row justify="space-between" style={{ marginBottom: 12 }}>
          <AppText variant="titleMd">{t('training.weeklySchedule')}</AppText>
          <AppText variant="labelCaps" color={theme.colors.brand}>
            {t('training.history').toUpperCase()}
          </AppText>
        </Row>
        <Row justify="space-between" style={{ marginBottom: 24 }}>
          {weeklySchedule.map((d) => (
            <View key={d.day} style={{ alignItems: 'center', gap: 8 }}>
              <AppText variant="caption" color={d.status === 'active' ? theme.colors.brand : theme.colors.outline} style={{ fontWeight: '700' }}>
                {d.day}
              </AppText>
              <View
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 19,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: d.status === 'active' ? theme.colors.brand : 'transparent',
                  borderWidth: d.status === 'active' ? 0 : 1,
                  borderColor: theme.colors.hairline,
                }}
              >
                <Ionicons
                  name={DAY_ICON[d.status]}
                  size={16}
                  color={d.status === 'active' ? theme.colors.onBrand : d.status === 'complete' ? theme.colors.onSurfaceVariant : theme.colors.outline}
                />
              </View>
            </View>
          ))}
        </Row>

        <View style={{ gap: 8, marginBottom: 24 }}>
          <Card onPress={() => {}}>
            <Row justify="space-between">
              <Row gap={12}>
                <Ionicons name="list-outline" size={20} color={theme.colors.brand} />
                <View>
                  <AppText variant="bodySm" style={{ fontWeight: '600' }}>
                    {t('training.programDetails')}
                  </AppText>
                  <AppText variant="caption" color={theme.colors.onSurfaceVariant}>
                    {t('training.programDetailsDesc')}
                  </AppText>
                </View>
              </Row>
              <Ionicons name="chevron-forward" size={16} color={theme.colors.outline} />
            </Row>
          </Card>
          <Card onPress={() => router.push('/(tabs)/progress')}>
            <Row justify="space-between">
              <Row gap={12}>
                <Ionicons name="trophy-outline" size={20} color={theme.colors.coach} />
                <View>
                  <AppText variant="bodySm" style={{ fontWeight: '600' }}>
                    {t('training.personalRecords')}
                  </AppText>
                  {personalRecords[0] ? (
                    <AppText variant="caption" color={theme.colors.onSurfaceVariant}>
                      {personalRecords[0].exerciseName}: {personalRecords[0].weight}{personalRecords[0].unit} (+{personalRecords[0].delta}{personalRecords[0].unit})
                    </AppText>
                  ) : null}
                </View>
              </Row>
              <Ionicons name="chevron-forward" size={16} color={theme.colors.outline} />
            </Row>
          </Card>
        </View>
      </View>
    </ScreenContainer>
  );
}
