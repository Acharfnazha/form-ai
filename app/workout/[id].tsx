import React from 'react';
import { Image, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { useTrainingStore } from '@/store/trainingStore';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { AppText } from '@/components/common/AppText';
import { Row } from '@/components/common/Row';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { IconButton } from '@/components/common/IconButton';
import { EmptyState } from '@/components/common/EmptyState';
import { demoImages } from '@/data/images';

export default function WorkoutDetailScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const { id } = useLocalSearchParams<{ id: string }>();
  const workoutsById = useTrainingStore((s) => s.workoutsById);
  const startWorkout = useTrainingStore((s) => s.startWorkout);
  const workout = id ? workoutsById[id] : undefined;

  if (!workout) {
    return (
      <ScreenContainer>
        <EmptyState icon="alert-circle-outline" title="Workout not found" actionLabel={t('common.close')} onAction={() => router.back()} />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <View style={{ position: 'relative' }}>
        <Image source={{ uri: demoImages.workoutHomeGym }} style={{ width: '100%', height: 200 }} />
        <View style={{ position: 'absolute', top: 16, left: 16 }}>
          <IconButton icon="close" accessibilityLabel={t('common.close')} onPress={() => router.back()} background="rgba(5,20,36,0.5)" color="#fff" />
        </View>
      </View>

      <View style={{ paddingHorizontal: theme.spacing.containerPadding, paddingTop: 20 }}>
        <AppText variant="labelCaps" color={theme.colors.brand}>
          {workout.tag}
        </AppText>
        <AppText variant="headlineLgMobile" style={{ marginBottom: 12 }}>
          {workout.name}
        </AppText>
        <Row gap={16} style={{ marginBottom: 20 }}>
          <Row gap={6}>
            <Ionicons name="time-outline" size={16} color={theme.colors.outline} />
            <AppText variant="monoData" color={theme.colors.onSurfaceVariant}>
              {workout.durationMin} {t('common.minutes')}
            </AppText>
          </Row>
          <Row gap={6}>
            <Ionicons name="flame-outline" size={16} color={theme.colors.outline} />
            <AppText variant="monoData" color={theme.colors.onSurfaceVariant}>
              {workout.estCalories} {t('common.kcal')}
            </AppText>
          </Row>
        </Row>

        <AppText variant="titleMd" style={{ marginBottom: 12 }}>
          Exercises
        </AppText>
        <View style={{ gap: 8, marginBottom: 24 }}>
          {workout.exercises.map((ex, idx) => (
            <Card key={ex.id} padding={12}>
              <Row justify="space-between">
                <Row gap={12}>
                  <View
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 14,
                      backgroundColor: theme.colors.surfaceContainerHigh,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <AppText variant="caption">{idx + 1}</AppText>
                  </View>
                  <View>
                    <AppText variant="bodySm" style={{ fontWeight: '600' }}>
                      {ex.name}
                    </AppText>
                    <AppText variant="caption" color={theme.colors.onSurfaceVariant}>
                      {ex.sets.length} sets × {ex.sets[0]?.targetRepsLow}-{ex.sets[0]?.targetRepsHigh} reps
                    </AppText>
                  </View>
                </Row>
                <AppText variant="monoData" color={theme.colors.brand}>
                  {ex.sets[0]?.weight}{ex.unit}
                </AppText>
              </Row>
            </Card>
          ))}
        </View>

        <Button
          label={t('training.startWorkout')}
          onPress={() => {
            startWorkout(workout.id);
            router.push('/workout/active');
          }}
          icon="play"
          size="lg"
        />
      </View>
    </ScreenContainer>
  );
}
