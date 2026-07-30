import React from 'react';
import { Alert, Image, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { useProfileStore } from '@/store/profileStore';
import { useSettingsStore } from '@/store/settingsStore';
import { useSubscriptionStore } from '@/store/subscriptionStore';
import { useCoachStore } from '@/store/coachStore';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { AppText } from '@/components/common/AppText';
import { Row } from '@/components/common/Row';
import { Card } from '@/components/common/Card';
import { IconButton } from '@/components/common/IconButton';
import { SettingsRow } from '@/components/common/SettingsRow';
import { demoImages } from '@/data/images';

export default function SettingsScreen() {
  const theme = useTheme();
  const { t, language, setLanguage } = useTranslation();
  const profile = useProfileStore((s) => s.profile);
  const targets = useProfileStore((s) => s.targets);

  const themeMode = useSettingsStore((s) => s.themeMode);
  const setThemeMode = useSettingsStore((s) => s.setThemeMode);
  const units = useSettingsStore((s) => s.units);
  const setUnits = useSettingsStore((s) => s.setUnits);
  const healthConnected = useSettingsStore((s) => s.healthConnected);
  const setHealthConnected = useSettingsStore((s) => s.setHealthConnected);
  const gentleTracking = useSettingsStore((s) => s.gentleTracking);
  const setGentleTracking = useSettingsStore((s) => s.setGentleTracking);
  const setOnboardingComplete = useSettingsStore((s) => s.setOnboardingComplete);
  const resetDemoData = useSettingsStore((s) => s.resetDemoData);
  const plan = useSubscriptionStore((s) => s.plan);
  const memory = useCoachStore((s) => s.memory);

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <View style={{ paddingHorizontal: theme.spacing.containerPadding, paddingTop: 8 }}>
        <Row justify="space-between" style={{ marginBottom: 24 }}>
          <IconButton icon="arrow-back" accessibilityLabel={t('common.back')} background="transparent" onPress={() => router.back()} />
          <AppText variant="titleMd">{t('settings.title')}</AppText>
          <IconButton
            icon="notifications-outline"
            accessibilityLabel="Notifications"
            background="transparent"
            onPress={() => Alert.alert('Notifications', 'No new notifications right now.')}
          />
        </Row>

        <View style={{ alignItems: 'center', marginBottom: 24 }}>
          <View style={{ padding: 3, borderRadius: 50, backgroundColor: theme.colors.brand, marginBottom: 12 }}>
            <Image source={{ uri: demoImages.avatarProfile }} style={{ width: 88, height: 88, borderRadius: 44, borderWidth: 3, borderColor: theme.colors.background }} />
          </View>
          <AppText variant="headlineLgMobile">{profile.name}</AppText>
          <AppText variant="bodySm" color={theme.colors.onSurfaceVariant}>
            {profile.goal.replace('_', ' ')} • {profile.trainingExperience}
          </AppText>
        </View>

        <Row gap={12} style={{ marginBottom: 20 }}>
          <Card style={{ flex: 1 }}>
            <Row gap={6} style={{ marginBottom: 8 }}>
              <Ionicons name="restaurant" size={16} color={theme.colors.brand} />
              <AppText variant="labelCaps" color={theme.colors.brand}>
                {t('settings.nutritionSummary').toUpperCase()}
              </AppText>
            </Row>
            <AppText variant="monoData">{targets.calories} {t('common.kcal')}</AppText>
          </Card>
          <Card style={{ flex: 1 }}>
            <Row gap={6} style={{ marginBottom: 8 }}>
              <Ionicons name="barbell" size={16} color={theme.colors.coach} />
              <AppText variant="labelCaps" color={theme.colors.coach}>
                {t('settings.trainingSummary').toUpperCase()}
              </AppText>
            </Row>
            <AppText variant="monoData">{profile.trainingDaysPerWeek}x / week</AppText>
          </Card>
        </Row>

        <Card onPress={() => router.push('/settings/ai-memory')} style={{ marginBottom: 20 }}>
          <Row gap={12} align="flex-start">
            <Ionicons name="sparkles" size={20} color={theme.colors.coach} />
            <View style={{ flex: 1 }}>
              <AppText variant="bodySm" style={{ marginBottom: 8 }}>
                FORM AI remembers your constraints to tailor every workout and meal.
              </AppText>
              <Row gap={8} wrap>
                {memory.filter((m) => m.enabled).map((m) => (
                  <View
                    key={m.id}
                    style={{
                      paddingHorizontal: 10,
                      paddingVertical: 4,
                      borderRadius: 999,
                      backgroundColor: theme.colors.surfaceContainerHigh,
                      borderWidth: 1,
                      borderColor: theme.colors.hairline,
                    }}
                  >
                    <AppText variant="caption">{m.label}</AppText>
                  </View>
                ))}
              </Row>
            </View>
          </Row>
        </Card>

        <Card padding={0} style={{ marginBottom: 20, overflow: 'hidden' }}>
          <SettingsRow
            icon="language"
            label={t('settings.language')}
            value={language === 'en' ? 'English' : 'العربية'}
            onPress={() => setLanguage(language === 'en' ? 'ar' : 'en')}
          />
          <SettingsRow
            icon="contrast"
            label={t('settings.appearance')}
            value={themeMode === 'system' ? t('settings.appearanceSystem') : themeMode === 'dark' ? t('settings.appearanceDark') : t('settings.appearanceLight')}
            onPress={() => setThemeMode(themeMode === 'system' ? 'light' : themeMode === 'light' ? 'dark' : 'system')}
          />
          <SettingsRow
            icon="resize"
            label={t('settings.units')}
            value={units === 'metric' ? t('settings.unitsMetric') : t('settings.unitsImperial')}
            onPress={() => setUnits(units === 'metric' ? 'imperial' : 'metric')}
          />
          <SettingsRow
            icon="heart"
            label={t('settings.appleHealth')}
            value={healthConnected ? t('settings.connected') : t('settings.notConnected')}
            onPress={() =>
              Alert.alert(
                t('settings.appleHealth'),
                healthConnected
                  ? 'Disconnect Apple Health? Your recovery insights will use in-app data only.'
                  : 'Connecting Apple Health requires a development build with HealthKit — this demo simulates the connection.',
                healthConnected
                  ? [
                      { text: t('common.cancel'), style: 'cancel' },
                      { text: t('common.delete'), style: 'destructive', onPress: () => setHealthConnected(false) },
                    ]
                  : [
                      { text: t('common.cancel'), style: 'cancel' },
                      { text: t('settings.appleHealth'), onPress: () => setHealthConnected(true) },
                    ],
              )
            }
            last
          />
        </Card>

        <Card padding={0} style={{ marginBottom: 20, overflow: 'hidden' }}>
          <SettingsRow icon="leaf-outline" label={t('settings.gentleTracking')} toggle={gentleTracking} onToggle={setGentleTracking} last />
        </Card>

        <Card padding={0} style={{ marginBottom: 20, overflow: 'hidden' }}>
          <SettingsRow icon="star-outline" label={t('settings.subscription')} value={plan === 'free' ? 'Free' : 'Premium'} onPress={() => router.push('/settings/subscription')} />
          <SettingsRow icon="shield-checkmark-outline" label={t('settings.privacyPolicy')} onPress={() => router.push('/settings/privacy')} />
          <SettingsRow icon="document-text-outline" label={t('settings.termsOfService')} onPress={() => router.push('/settings/privacy')} />
          <SettingsRow icon="download-outline" label={t('settings.dataExport')} onPress={() => Alert.alert(t('settings.dataExport'), 'Your data export would be emailed to you in a production build.')} last />
        </Card>

        <Card
          padding={16}
          onPress={() =>
            Alert.alert(t('settings.deleteAccountConfirmTitle'), t('settings.deleteAccountConfirmBody'), [
              { text: t('common.cancel'), style: 'cancel' },
              {
                text: t('common.delete'),
                style: 'destructive',
                onPress: () => {
                  resetDemoData();
                  setOnboardingComplete(false);
                  router.replace('/onboarding');
                },
              },
            ])
          }
          style={{ marginBottom: 20, borderColor: `${theme.colors.destructive}44`, backgroundColor: `${theme.colors.destructive}11` }}
        >
          <Row gap={8} justify="center">
            <Ionicons name="trash-outline" size={18} color={theme.colors.destructive} />
            <AppText variant="bodyMd" color={theme.colors.destructive}>
              {t('settings.deleteAccount')}
            </AppText>
          </Row>
        </Card>

        <Card padding={14} onPress={resetDemoData} style={{ marginBottom: 20 }}>
          <Row gap={8} justify="center">
            <Ionicons name="refresh-outline" size={16} color={theme.colors.onSurfaceVariant} />
            <AppText variant="bodySm" color={theme.colors.onSurfaceVariant}>
              {t('settings.developerReset')}
            </AppText>
          </Row>
        </Card>

        <AppText variant="caption" color={theme.colors.outline} align="center" style={{ marginBottom: 24 }}>
          {t('settings.version', { version: '1.0.0' })}
        </AppText>
      </View>
    </ScreenContainer>
  );
}
