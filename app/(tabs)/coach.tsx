import React, { useRef, useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { useCoachStore } from '@/store/coachStore';
import { useProfileStore } from '@/store/profileStore';
import { useNutritionStore, selectTodayTotals } from '@/store/nutritionStore';
import { useTrainingStore } from '@/store/trainingStore';
import { useProgressStore } from '@/store/progressStore';
import { AppText } from '@/components/common/AppText';
import { Row } from '@/components/common/Row';
import { Card } from '@/components/common/Card';
import { Chip } from '@/components/common/Chip';
import { IconButton } from '@/components/common/IconButton';
import { coachService, type CoachContext, type SuggestedPrompt } from '@/services/coachService';
import type { ChatMessage, Meal } from '@/types/domain';

function useCoachContext(): CoachContext {
  const profile = useProfileStore((s) => s.profile);
  const targets = useProfileStore((s) => s.targets);
  const meals = useNutritionStore((s) => s.meals);
  const weeklySchedule = useTrainingStore((s) => s.weeklySchedule);
  const workoutsById = useTrainingStore((s) => s.workoutsById);
  const weightHistory = useProgressStore((s) => s.weightHistory);

  const totals = selectTodayTotals(meals);
  const todayEntry = weeklySchedule.find((d) => d.status === 'active');
  const last = weightHistory[weightHistory.length - 1];
  const prev = weightHistory[weightHistory.length - 2];
  const weightTrendKg = last && prev ? Number((last.kg - prev.kg).toFixed(1)) : 0;

  return {
    name: profile.name,
    coachingStyle: profile.coachingStyle,
    remainingCalories: targets.calories - totals.calories,
    remainingProtein: targets.protein - totals.protein,
    todayWorkoutName: todayEntry?.workoutId ? workoutsById[todayEntry.workoutId]?.name : undefined,
    missedWorkout: !todayEntry,
    weightTrendKg,
    goal: profile.goal,
  };
}

export default function CoachScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const messages = useCoachStore((s) => s.messages);
  const addMessage = useCoachStore((s) => s.addMessage);
  const dailyPriorityTitle = useCoachStore((s) => s.dailyPriorityTitle);
  const dailyPriorityBody = useCoachStore((s) => s.dailyPriorityBody);
  const addMeal = useNutritionStore((s) => s.addMeal);
  const moveTodayWorkout = useTrainingStore((s) => s.moveTodayWorkout);
  const recalculateTargets = useProfileStore((s) => s.recalculateTargets);

  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<ScrollView>(null);
  const context = useCoachContext();

  function scrollToEnd() {
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 80);
  }

  async function handlePrompt(prompt: SuggestedPrompt, label: string) {
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text: label, timestamp: new Date().toISOString() };
    addMessage(userMsg);
    setThinking(true);
    scrollToEnd();
    const reply = await coachService.respondToPrompt(prompt, context);
    addMessage(reply);
    setThinking(false);
    scrollToEnd();
  }

  async function handleSend() {
    const text = input.trim();
    if (!text) return;
    setInput('');
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text, timestamp: new Date().toISOString() };
    addMessage(userMsg);
    setThinking(true);
    scrollToEnd();
    const reply = await coachService.respondToText(text, context);
    addMessage(reply);
    setThinking(false);
    scrollToEnd();
  }

  function handleAction(action: NonNullable<ChatMessage['actions']>[number], message: ChatMessage) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    switch (action.type) {
      case 'move_workout':
        moveTodayWorkout((action.payload?.days as number) ?? 1);
        addMessage({
          id: `sys-${Date.now()}`,
          role: 'coach',
          timestamp: new Date().toISOString(),
          text: 'Done — your schedule has been updated.',
        });
        break;
      case 'add_meal': {
        if (message.recipe) {
          const meal: Meal = {
            id: `coach-meal-${Date.now()}`,
            name: message.recipe.title,
            type: 'dinner',
            loggedAt: new Date().toISOString(),
            calories: message.recipe.calories,
            calorieRangeLow: message.recipe.calories,
            calorieRangeHigh: message.recipe.calories,
            protein: message.recipe.protein,
            carbs: message.recipe.netCarbs,
            fat: 0,
            fiber: 0,
            confidence: 'high',
            ingredients: [],
            source: 'manual',
          };
          addMeal(meal);
          addMessage({
            id: `sys-${Date.now()}`,
            role: 'coach',
            timestamp: new Date().toISOString(),
            text: `Added "${message.recipe.title}" to today's log.`,
          });
        }
        break;
      }
      case 'update_target':
        recalculateTargets();
        addMessage({ id: `sys-${Date.now()}`, role: 'coach', timestamp: new Date().toISOString(), text: 'Targets recalculated based on your latest data.' });
        break;
      case 'keep_target':
        addMessage({ id: `sys-${Date.now()}`, role: 'coach', timestamp: new Date().toISOString(), text: 'Sounds good — keeping everything as-is.' });
        break;
      case 'open_progress':
        router.push('/(tabs)/progress');
        break;
      case 'replace_exercise':
        router.push('/(tabs)/training');
        break;
      default:
        break;
    }
    scrollToEnd();
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background, paddingTop: insets.top }}>
      <Row justify="space-between" style={{ paddingHorizontal: theme.spacing.containerPadding, paddingBottom: 12 }}>
        <Row gap={10}>
          <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: theme.colors.coachContainer, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="sparkles" size={16} color={theme.colors.coach} />
          </View>
          <AppText variant="titleMd">{t('common.appName')}</AppText>
        </Row>
        <IconButton
          icon="notifications-outline"
          accessibilityLabel="Notifications"
          background="transparent"
          onPress={() => Alert.alert('Notifications', 'No new notifications right now.')}
        />
      </Row>

      <ScrollView ref={scrollRef} style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: theme.spacing.containerPadding, paddingBottom: 20, gap: 16 }}>
        <Card variant="glass" style={{ position: 'relative', overflow: 'hidden' }}>
          <Row gap={6} style={{ marginBottom: 8 }}>
            <Ionicons name="star" size={16} color={theme.colors.coach} />
            <AppText variant="labelCaps" color={theme.colors.coach}>
              {t('coach.dailyPriority').toUpperCase()}
            </AppText>
          </Row>
          <AppText variant="headlineLgMobile" style={{ marginBottom: 8 }}>
            {dailyPriorityTitle}
          </AppText>
          <AppText variant="bodySm" color={theme.colors.onSurfaceVariant}>
            {dailyPriorityBody}
          </AppText>
        </Card>

        {messages.map((msg) => (
          <CoachMessageBubble key={msg.id} message={msg} onAction={(a) => handleAction(a, msg)} />
        ))}

        {thinking ? (
          <Row gap={8}>
            <Ionicons name="ellipsis-horizontal" size={18} color={theme.colors.onSurfaceVariant} />
            <AppText variant="bodySm" color={theme.colors.onSurfaceVariant}>
              {t('common.loading')}
            </AppText>
          </Row>
        ) : null}

        <Row gap={8} wrap>
          <Chip label={t('coach.promptMissedWorkout')} onPress={() => handlePrompt('missed_workout', t('coach.promptMissedWorkout'))} />
          <Chip label={t('coach.promptReviewWeek')} onPress={() => handlePrompt('review_week', t('coach.promptReviewWeek'))} />
          <Chip label={t('coach.promptLowEnergy')} onPress={() => handlePrompt('low_energy', t('coach.promptLowEnergy'))} />
        </Row>
      </ScrollView>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={90}>
        <Row
          gap={8}
          style={{
            margin: theme.spacing.containerPadding,
            marginBottom: insets.bottom + 78,
            backgroundColor: theme.colors.surfaceContainerHigh,
            borderRadius: 20,
            padding: 6,
            borderWidth: 1,
            borderColor: theme.colors.hairline,
          }}
        >
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder={t('coach.messagePlaceholder')}
            placeholderTextColor={theme.colors.outline}
            style={{ flex: 1, paddingHorizontal: 12, color: theme.colors.onBackground, minHeight: 40 }}
            onSubmitEditing={handleSend}
            accessibilityLabel={t('coach.messagePlaceholder')}
          />
          <IconButton icon="send" accessibilityLabel="Send" onPress={handleSend} background={theme.colors.brand} color={theme.colors.onBrand} />
        </Row>
      </KeyboardAvoidingView>
    </View>
  );
}

function CoachMessageBubble({
  message,
  onAction,
}: {
  message: ChatMessage;
  onAction: (action: NonNullable<ChatMessage['actions']>[number]) => void;
}) {
  const theme = useTheme();
  const { t } = useTranslation();
  const isUser = message.role === 'user';

  return (
    <Row align="flex-start" gap={10} justify={isUser ? 'flex-end' : 'flex-start'}>
      {!isUser && (
        <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: theme.colors.coachContainer, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="sparkles" size={14} color={theme.colors.coach} />
        </View>
      )}
      <View style={{ maxWidth: '82%', gap: 10 }}>
        <View
          style={{
            backgroundColor: isUser ? theme.colors.brand : theme.colors.surfaceContainer,
            borderRadius: 16,
            padding: 14,
            borderWidth: isUser ? 0 : 1,
            borderColor: theme.colors.hairline,
          }}
        >
          <AppText variant="bodySm" color={isUser ? theme.colors.onBrand : theme.colors.onSurface}>
            {message.text}
          </AppText>
        </View>

        {message.recipe ? (
          <Card padding={0} style={{ overflow: 'hidden' }}>
            <Image source={{ uri: message.recipe.imageQuery }} style={{ width: '100%', height: 110 }} />
            <View style={{ padding: 12, gap: 8 }}>
              <AppText variant="titleSm">{message.recipe.title}</AppText>
              <AppText variant="caption" color={theme.colors.onSurfaceVariant}>
                {message.recipe.calories} {t('common.kcal')} • {message.recipe.protein}g protein • {message.recipe.netCarbs}g net carbs
              </AppText>
            </View>
          </Card>
        ) : null}

        {message.actions?.length ? (
          <Row gap={8} wrap>
            {message.actions.map((action, idx) => (
              <Chip key={idx} label={action.label} onPress={() => onAction(action)} color={theme.colors.coach} />
            ))}
          </Row>
        ) : null}
      </View>
    </Row>
  );
}
