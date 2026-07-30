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
import { MetricTile } from '@/components/common/MetricTile';
import { Button } from '@/components/common/Button';

export default function WorkoutSummaryScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const session = useTrainingStore((s) => s.workoutHistory[0]);

  if (!session) {
    router.replace('/(tabs)/training');
    return null;
  }

  const mins = Math.floor(session.durationSec / 60);
  const secs = session.durationSec % 60;

  return (
    <ScreenContainer scroll={false} edges={['top', 'bottom']}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: theme.spacing.containerPadding }}>
        <View
          style={{
            width: 88,
            height: 88,
            borderRadius: 44,
            backgroundColor: `${theme.colors.success}22`,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 20,
          }}
        >
          <Ionicons name="trophy" size={40} color={theme.colors.success} />
        </View>
        <AppText variant="headlineLgMobile" align="center" style={{ marginBottom: 4 }}>
          {t('workout.summaryTitle')}
        </AppText>
        <AppText variant="bodyMd" color={theme.colors.onSurfaceVariant} align="center" style={{ marginBottom: 28 }}>
          {session.workoutName}
        </AppText>

        {session.isPersonalRecord ? (
          <Row gap={8} style={{ marginBottom: 20, backgroundColor: `${theme.colors.warning}22`, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 999 }}>
            <Ionicons name="star" size={16} color={theme.colors.warning} />
            <AppText variant="labelCaps" color={theme.colors.warning}>
              {t('workout.newRecord').toUpperCase()}
            </AppText>
          </Row>
        ) : null}

        <Row gap={12} style={{ width: '100%', marginBottom: 32 }}>
          <MetricTile label={t('workout.summaryDuration')} value={`${mins}:${secs.toString().padStart(2, '0')}`} color={theme.colors.brand} />
          <MetricTile label={t('workout.summaryVolume')} value={`${session.totalVolume.toLocaleString()}`} color={theme.colors.coach} />
          <MetricTile label={t('workout.summarySets')} value={`${session.setsCompleted}`} color={theme.colors.onBackground} />
        </Row>

        <Button label={t('workout.backToTraining')} onPress={() => router.replace('/(tabs)/training')} size="lg" />
      </View>
    </ScreenContainer>
  );
}
