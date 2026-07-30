import React, { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { useSubscriptionStore } from '@/store/subscriptionStore';
import { subscriptionService } from '@/services/subscriptionService';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { AppText } from '@/components/common/AppText';
import { Row } from '@/components/common/Row';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { IconButton } from '@/components/common/IconButton';

const FEATURES: { label: string; free: 'check' | 'dash' | string; pro: 'check' }[] = [
  { label: 'Daily activity tracking', free: 'check', pro: 'check' },
  { label: 'AI performance coaching', free: 'dash', pro: 'check' },
  { label: 'Biometric data analysis', free: 'dash', pro: 'check' },
  { label: 'Custom training programs', free: 'Limited', pro: 'check' },
  { label: 'Offline mode & sync', free: 'dash', pro: 'check' },
];

export default function SubscriptionScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const plan = useSubscriptionStore((s) => s.plan);
  const setPlan = useSubscriptionStore((s) => s.setPlan);
  const [selected, setSelected] = useState<'monthly' | 'annual'>('annual');
  const [loading, setLoading] = useState(false);

  async function handleSubscribe() {
    setLoading(true);
    const res = await subscriptionService.purchase(selected === 'annual' ? 'premium_annual' : 'premium_monthly');
    setLoading(false);
    if (res.success) {
      setPlan(res.plan);
      router.back();
    }
  }

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <View style={{ paddingHorizontal: theme.spacing.containerPadding, paddingTop: 8 }}>
        <Row justify="flex-end" style={{ marginBottom: 12 }}>
          <IconButton icon="close" accessibilityLabel={t('common.close')} onPress={() => router.back()} />
        </Row>

        {plan !== 'free' ? (
          <Card style={{ marginBottom: 20, alignItems: 'center' }}>
            <Ionicons name="checkmark-circle" size={28} color={theme.colors.success} style={{ marginBottom: 8 }} />
            <AppText variant="titleSm">{t('subscription.currentPlanPremium')}</AppText>
          </Card>
        ) : null}

        <AppText variant="displayLg" align="center" style={{ marginBottom: 12, fontSize: 32 }}>
          {t('subscription.heroTitle')}
        </AppText>
        <AppText variant="bodyMd" color={theme.colors.onSurfaceVariant} align="center" style={{ marginBottom: 28 }}>
          {t('subscription.heroSubtitle')}
        </AppText>

        <Card
          onPress={() => setSelected('annual')}
          style={{
            marginBottom: 12,
            borderColor: selected === 'annual' ? theme.colors.brand : theme.colors.hairline,
            borderWidth: 2,
          }}
        >
          <Row justify="space-between">
            <Row gap={12}>
              <View style={{ backgroundColor: `${theme.colors.brand}22`, padding: 10, borderRadius: 12 }}>
                <Ionicons name="ribbon" size={20} color={theme.colors.brand} />
              </View>
              <View>
                <AppText variant="labelCaps" color={theme.colors.brand}>
                  {t('subscription.annual').toUpperCase()}
                </AppText>
                <AppText variant="titleSm">
                  $59.99 <AppText variant="bodySm" color={theme.colors.onSurfaceVariant}>{t('subscription.perYear')}</AppText>
                </AppText>
                <AppText variant="caption" color={theme.colors.success}>
                  {t('subscription.savesPerYear')}
                </AppText>
              </View>
            </Row>
            <View
              style={{
                paddingHorizontal: 8,
                paddingVertical: 3,
                borderRadius: 999,
                backgroundColor: theme.colors.brand,
                alignSelf: 'flex-start',
              }}
            >
              <AppText variant="caption" color={theme.colors.onBrand} style={{ fontWeight: '700' }}>
                {t('subscription.bestValue').toUpperCase()}
              </AppText>
            </View>
          </Row>
        </Card>

        <Card
          onPress={() => setSelected('monthly')}
          style={{ marginBottom: 24, borderColor: selected === 'monthly' ? theme.colors.brand : theme.colors.hairline, borderWidth: 2 }}
        >
          <Row gap={12}>
            <View style={{ backgroundColor: theme.colors.surfaceContainerHigh, padding: 10, borderRadius: 12 }}>
              <Ionicons name="calendar" size={20} color={theme.colors.outline} />
            </View>
            <View>
              <AppText variant="labelCaps" color={theme.colors.outline}>
                {t('subscription.monthly').toUpperCase()}
              </AppText>
              <AppText variant="titleSm">
                $9.99 <AppText variant="bodySm" color={theme.colors.onSurfaceVariant}>{t('subscription.perMonth')}</AppText>
              </AppText>
              <AppText variant="caption" color={theme.colors.onSurfaceVariant}>
                {t('subscription.cancelAnytime')}
              </AppText>
            </View>
          </Row>
        </Card>

        <Card padding={0} style={{ marginBottom: 24, overflow: 'hidden' }}>
          <View style={{ padding: 14, borderBottomWidth: 1, borderBottomColor: theme.colors.hairline }}>
            <AppText variant="titleSm">{t('subscription.featureComparison')}</AppText>
          </View>
          {FEATURES.map((f, i) => (
            <Row key={f.label} justify="space-between" style={{ padding: 14, borderBottomWidth: i === FEATURES.length - 1 ? 0 : 1, borderBottomColor: theme.colors.hairline }}>
              <AppText variant="bodySm" style={{ flex: 1 }}>
                {f.label}
              </AppText>
              <Row gap={20}>
                {f.free === 'check' ? (
                  <Ionicons name="checkmark" size={16} color={theme.colors.success} />
                ) : f.free === 'dash' ? (
                  <Ionicons name="remove" size={16} color={theme.colors.outline} />
                ) : (
                  <AppText variant="caption" color={theme.colors.outline}>
                    {f.free}
                  </AppText>
                )}
                <Ionicons name="checkmark" size={16} color={theme.colors.success} />
              </Row>
            </Row>
          ))}
        </Card>

        <Button label={t('subscription.startTrial')} onPress={handleSubscribe} loading={loading} icon="arrow-forward" size="lg" />

        <AppText variant="caption" color={theme.colors.outline} align="center" style={{ marginTop: 16, marginBottom: 8 }}>
          {t('subscription.legalDisclaimer')}
        </AppText>
        <Row gap={16} justify="center" style={{ marginBottom: 24 }}>
          <AppText variant="caption" color={theme.colors.brand} onPress={() => router.push('/settings/privacy')}>
            {t('settings.termsOfService')}
          </AppText>
          <AppText variant="caption" color={theme.colors.brand} onPress={() => router.push('/settings/privacy')}>
            {t('settings.privacyPolicy')}
          </AppText>
          <AppText
            variant="caption"
            color={theme.colors.brand}
            onPress={async () => {
              const res = await subscriptionService.restore();
              if (res.success) setPlan(res.plan);
            }}
          >
            {t('subscription.restorePurchases')}
          </AppText>
        </Row>
      </View>
    </ScreenContainer>
  );
}
