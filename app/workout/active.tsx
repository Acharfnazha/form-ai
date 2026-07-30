import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Pressable, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Svg, { Circle } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { useTrainingStore } from '@/store/trainingStore';
import { AppText } from '@/components/common/AppText';
import { Row } from '@/components/common/Row';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { IconButton } from '@/components/common/IconButton';

const REPLACEMENT_SUGGESTIONS: Record<string, string[]> = {
  'Bench Press': ['Dumbbell Bench Press', 'Machine Chest Press', 'Push-ups'],
  'Overhead Press': ['Dumbbell Shoulder Press', 'Landmine Press'],
  'Lat Pulldown': ['Assisted Pull-ups', 'Seated Cable Row'],
  'Incline Dumbbell Press': ['Incline Machine Press', 'Cable Fly'],
};

export default function ActiveWorkoutScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const activeWorkout = useTrainingStore((s) => s.activeWorkout);
  const setInputForSet = useTrainingStore((s) => s.setInputForSet);
  const completeSet = useTrainingStore((s) => s.completeSet);
  const addSet = useTrainingStore((s) => s.addSet);
  const replaceExercise = useTrainingStore((s) => s.replaceExercise);
  const goToExercise = useTrainingStore((s) => s.goToExercise);
  const finishWorkout = useTrainingStore((s) => s.finishWorkout);
  const abandonWorkout = useTrainingStore((s) => s.abandonWorkout);

  const [elapsed, setElapsed] = useState(0);
  const [resting, setResting] = useState(false);
  const [restTotal, setRestTotal] = useState(90);
  const [restLeft, setRestLeft] = useState(90);
  const [replaceModal, setReplaceModal] = useState(false);
  const restEndAt = useRef<number | null>(null);

  useEffect(() => {
    if (!activeWorkout) return;
    const start = new Date(activeWorkout.startedAt).getTime();
    const tick = setInterval(() => setElapsed(Math.floor((Date.now() - start) / 1000)), 1000);
    return () => clearInterval(tick);
  }, [activeWorkout?.startedAt]);

  // Rest countdown recomputed from an absolute end-timestamp each tick so it can never
  // freeze or drift regardless of re-renders (double effect invocation in dev, etc).
  useEffect(() => {
    if (!resting) return;
    const tick = setInterval(() => {
      const end = restEndAt.current;
      if (end == null) return;
      const secondsLeft = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setRestLeft(secondsLeft);
      if (secondsLeft <= 0) {
        setResting(false);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      }
    }, 250);
    return () => clearInterval(tick);
  }, [resting]);

  if (!activeWorkout) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.background, alignItems: 'center', justifyContent: 'center' }}>
        <AppText variant="titleMd">No active workout</AppText>
        <View style={{ height: 12 }} />
        <Button label={t('workout.backToTraining')} onPress={() => router.replace('/(tabs)/training')} fullWidth={false} />
      </View>
    );
  }

  const { workout, currentExerciseIndex } = activeWorkout;
  const exercise = workout.exercises[currentExerciseIndex];
  const currentSet = exercise.sets.find((s) => !s.completed) ?? exercise.sets[exercise.sets.length - 1];
  const allSetsDone = exercise.sets.every((s) => s.completed);
  const isLastExercise = currentExerciseIndex === workout.exercises.length - 1;

  function startRest() {
    restEndAt.current = Date.now() + exercise.restSeconds * 1000;
    setRestTotal(exercise.restSeconds);
    setRestLeft(exercise.restSeconds);
    setResting(true);
  }

  function skipRest() {
    restEndAt.current = null;
    setResting(false);
  }

  function addRestSeconds(seconds: number) {
    if (restEndAt.current == null) return;
    restEndAt.current += seconds * 1000;
    setRestLeft((prev) => prev + seconds);
  }

  function handleLogSet() {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    completeSet(exercise.id, currentSet.index);
    const doneCount = exercise.sets.filter((s) => s.completed).length + 1;
    if (doneCount < exercise.sets.length) {
      startRest();
    } else if (!isLastExercise) {
      startRest();
    }
  }

  function goNextExercise() {
    if (!isLastExercise) goToExercise(currentExerciseIndex + 1);
  }

  function handleFinish() {
    Alert.alert(t('workout.finishWorkout'), undefined, [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('workout.finishWorkout'),
        style: 'destructive',
        onPress: () => {
          finishWorkout();
          router.replace('/workout/summary');
        },
      },
    ]);
  }

  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;
  const restProgress = restTotal > 0 ? restLeft / restTotal : 0;
  const circumference = 2 * Math.PI * 120;

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background, paddingTop: insets.top }}>
      <Row justify="space-between" style={{ paddingHorizontal: theme.spacing.containerPadding, paddingBottom: 12 }}>
        <Row gap={10}>
          <IconButton
            icon="close"
            accessibilityLabel={t('common.close')}
            onPress={() =>
              Alert.alert(t('workout.finishWorkout'), 'Discard this workout session?', [
                { text: t('common.cancel'), style: 'cancel' },
                { text: t('common.delete'), style: 'destructive', onPress: () => { abandonWorkout(); router.replace('/(tabs)/training'); } },
              ])
            }
          />
          <AppText variant="titleMd" style={{ textTransform: 'uppercase' }}>
            {exercise.name}
          </AppText>
        </Row>
        <View style={{ alignItems: 'flex-end' }}>
          <AppText variant="caption" color={theme.colors.outline} style={{ textTransform: 'uppercase' }}>
            {t('workout.workoutTime')}
          </AppText>
          <AppText variant="monoDataLg" color={theme.colors.brand}>
            {mins}:{secs.toString().padStart(2, '0')}
          </AppText>
        </View>
      </Row>

      <View style={{ flex: 1, paddingHorizontal: theme.spacing.containerPadding }}>
        <Card style={{ marginBottom: 16 }}>
          <AppText variant="labelCaps" color={theme.colors.brand} style={{ marginBottom: 4 }}>
            {t('workout.setOf', { current: currentSet.index, total: exercise.sets.length }).toUpperCase()}
          </AppText>
          <AppText variant="bodySm" color={theme.colors.onSurfaceVariant}>
            {t('workout.target', { reps: `${currentSet.targetRepsLow}-${currentSet.targetRepsHigh}`, weight: currentSet.weight, unit: exercise.unit })}
          </AppText>
        </Card>

        <Card style={{ marginBottom: 16 }}>
          <Row gap={12} style={{ marginBottom: 20 }}>
            <NumberField
              label={t('workout.weight', { unit: exercise.unit })}
              value={currentSet.weight}
              onChange={(v) => setInputForSet(exercise.id, currentSet.index, 'weight', v)}
            />
            <NumberField label={t('workout.reps')} value={currentSet.reps} onChange={(v) => setInputForSet(exercise.id, currentSet.index, 'reps', v)} />
          </Row>
          {!allSetsDone ? (
            <Button label={t('workout.logSet', { n: currentSet.index })} onPress={handleLogSet} icon="checkmark-circle" size="lg" />
          ) : !isLastExercise ? (
            <Button label="Next exercise" onPress={goNextExercise} icon="arrow-forward" size="lg" />
          ) : (
            <Button label={t('workout.finishWorkout')} onPress={handleFinish} icon="trophy" size="lg" />
          )}
        </Card>

        <Row justify="space-between" style={{ marginBottom: 10 }}>
          <AppText variant="labelCaps" color={theme.colors.outline}>
            {t('workout.setHistory').toUpperCase()}
          </AppText>
          <AppText variant="monoData" color={theme.colors.brand}>
            {t('workout.totalSets', { n: exercise.sets.length })}
          </AppText>
        </Row>
        <View style={{ gap: 8, marginBottom: 16 }}>
          {exercise.sets.map((s) => (
            <Row
              key={s.index}
              justify="space-between"
              style={{
                padding: 12,
                borderRadius: theme.radius.lg,
                backgroundColor: s.index === currentSet.index && !allSetsDone ? theme.colors.surfaceContainerHigh : theme.colors.surfaceContainerLow,
                borderWidth: 1,
                borderColor: s.index === currentSet.index && !allSetsDone ? `${theme.colors.brand}55` : theme.colors.hairline,
                opacity: s.completed || s.index === currentSet.index ? 1 : 0.5,
              }}
            >
              <Row gap={12}>
                <View
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 13,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: s.completed ? theme.colors.success : theme.colors.surfaceContainerHighest,
                  }}
                >
                  {s.completed ? <Ionicons name="checkmark" size={14} color={theme.colors.onBrand} /> : <AppText variant="caption">{s.index}</AppText>}
                </View>
                <AppText variant="bodySm">Set {s.index}</AppText>
              </Row>
              {s.index === currentSet.index && !s.completed ? (
                <AppText variant="monoData" color={theme.colors.brand}>
                  {t('workout.active').toUpperCase()}
                </AppText>
              ) : (
                <AppText variant="monoData" color={theme.colors.onSurfaceVariant}>
                  {s.weight}{exercise.unit} × {s.reps}
                </AppText>
              )}
            </Row>
          ))}
          <Pressable onPress={() => addSet(exercise.id)}>
            <Row gap={6} justify="center" style={{ paddingVertical: 8 }}>
              <Ionicons name="add-circle-outline" size={16} color={theme.colors.brand} />
              <AppText variant="labelCaps" color={theme.colors.brand}>
                ADD SET
              </AppText>
            </Row>
          </Pressable>
        </View>

        <Row gap={12} style={{ marginBottom: 16 }}>
          <View style={{ flex: 1 }}>
            <Button label={t('workout.replace')} variant="secondary" icon="swap-horizontal" iconPosition="left" onPress={() => setReplaceModal(true)} />
          </View>
          <View style={{ flex: 1 }}>
            <Button label={t('workout.skip')} variant="secondary" icon="play-skip-forward-outline" iconPosition="left" onPress={goNextExercise} disabled={isLastExercise} />
          </View>
        </Row>
      </View>

      <View style={{ padding: theme.spacing.containerPadding, paddingBottom: insets.bottom + 16 }}>
        <Button label={t('workout.finishWorkout')} variant="secondary" onPress={handleFinish} icon="flag" />
      </View>

      {resting ? (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 100,
            elevation: 100,
            backgroundColor: 'rgba(5,20,36,0.96)',
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 24,
          }}
        >
          <View style={{ width: 240, height: 240, alignItems: 'center', justifyContent: 'center', marginBottom: 40 }}>
            <Svg width={240} height={240} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
              <Circle cx={120} cy={120} r={110} stroke="rgba(255,255,255,0.08)" strokeWidth={8} fill="transparent" />
              <Circle
                cx={120}
                cy={120}
                r={110}
                stroke={theme.colors.brand}
                strokeWidth={8}
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - restProgress)}
                strokeLinecap="round"
              />
            </Svg>
            <AppText variant="displayLg" color="#fff" style={{ fontSize: 64 }}>
              {restLeft}
            </AppText>
            <AppText variant="labelCaps" color={theme.colors.outline}>
              {t('workout.resting').toUpperCase()}
            </AppText>
          </View>
          <View style={{ width: '100%', gap: 12 }}>
            <Button label={t('workout.addSeconds')} variant="secondary" onPress={() => addRestSeconds(15)} />
            <Button label={t('workout.skipRest')} onPress={skipRest} />
          </View>
        </View>
      ) : null}

      {replaceModal ? (
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 100, elevation: 100 }}>
          <Pressable
            style={{ flex: 1, backgroundColor: theme.colors.overlayScrim, justifyContent: 'flex-end' }}
            onPress={() => setReplaceModal(false)}
          >
            <Pressable
              onPress={(e) => e.stopPropagation()}
              style={{ backgroundColor: theme.colors.surfaceContainerHigh, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, gap: 8 }}
            >
              <AppText variant="titleMd" style={{ marginBottom: 12 }}>
                Replace {exercise.name}
              </AppText>
              {(REPLACEMENT_SUGGESTIONS[exercise.name] ?? ['Alternate movement']).map((name) => (
                <Card
                  key={name}
                  onPress={() => {
                    replaceExercise(exercise.id, name);
                    setReplaceModal(false);
                  }}
                >
                  <AppText variant="bodySm">{name}</AppText>
                </Card>
              ))}
            </Pressable>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

function NumberField({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  const theme = useTheme();
  return (
    <View style={{ flex: 1, gap: 6 }}>
      <AppText variant="labelCaps" color={theme.colors.outline} align="center">
        {label.toUpperCase()}
      </AppText>
      <View
        style={{
          height: 76,
          borderRadius: theme.radius.lg,
          backgroundColor: theme.colors.surfaceContainerLow,
          borderWidth: 1,
          borderColor: theme.colors.hairline,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <TextInput
          value={String(value)}
          onChangeText={(t2) => onChange(Number(t2.replace(/[^0-9.]/g, '')) || 0)}
          keyboardType="decimal-pad"
          style={{ fontSize: 28, color: theme.colors.brand, textAlign: 'center', width: '100%' }}
          selectTextOnFocus
        />
      </View>
    </View>
  );
}
