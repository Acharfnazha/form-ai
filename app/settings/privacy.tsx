import React from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { AppText } from '@/components/common/AppText';
import { Row } from '@/components/common/Row';
import { Card } from '@/components/common/Card';
import { IconButton } from '@/components/common/IconButton';

const SECTIONS = [
  {
    title: 'What we store',
    body: 'Your profile, meal logs, workout history, and coach conversation history are stored locally on this device. Nothing is uploaded to a server in this demo build.',
  },
  {
    title: 'Meal photos',
    body: 'Photos you scan are analyzed on-device in this build and are not shared with any third party.',
  },
  {
    title: 'Health data',
    body: 'Apple Health integration (when connected in a production build) only reads the metrics you approve, and never writes data back without your permission.',
  },
  {
    title: 'Your controls',
    body: 'You can review and disable individual AI coach memory facts, export your data, or delete your account at any time from Settings.',
  },
  {
    title: 'Terms of service',
    body: 'FORM AI is a wellness and performance coaching tool, not a medical device. Always consult a qualified professional for medical concerns.',
  },
];

export default function PrivacyScreen() {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <View style={{ paddingHorizontal: theme.spacing.containerPadding, paddingTop: 8 }}>
        <Row justify="space-between" style={{ marginBottom: 20 }}>
          <IconButton icon="arrow-back" accessibilityLabel={t('common.back')} background="transparent" onPress={() => router.back()} />
          <AppText variant="titleMd">{t('settings.privacyPolicy')}</AppText>
          <View style={{ width: 40 }} />
        </Row>

        <View style={{ gap: 12, marginBottom: 24 }}>
          {SECTIONS.map((s) => (
            <Card key={s.title}>
              <AppText variant="titleSm" style={{ marginBottom: 6 }}>
                {s.title}
              </AppText>
              <AppText variant="bodySm" color={theme.colors.onSurfaceVariant}>
                {s.body}
              </AppText>
            </Card>
          ))}
        </View>
      </View>
    </ScreenContainer>
  );
}
