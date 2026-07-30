import React from 'react';
import { ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { IconButton } from '@/components/common/IconButton';
import { AppText } from '@/components/common/AppText';
import { Button } from '@/components/common/Button';
import { Row } from '@/components/common/Row';

interface OnboardingShellProps {
  step: number;
  totalSteps: number;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  ctaLabel: string;
  onContinue: () => void;
  ctaDisabled?: boolean;
  showBack?: boolean;
}

export function OnboardingShell({
  step,
  totalSteps,
  title,
  subtitle,
  children,
  ctaLabel,
  onContinue,
  ctaDisabled,
  showBack = true,
}: OnboardingShellProps) {
  const theme = useTheme();
  const { isRTL } = useTranslation();

  return (
    <ScreenContainer scroll={false} edges={['top', 'bottom']}>
      <View style={{ paddingHorizontal: theme.spacing.containerPadding, paddingTop: 8 }}>
        <Row justify="space-between" style={{ marginBottom: 20 }}>
          {showBack && router.canGoBack() ? (
            <IconButton
              icon={isRTL ? 'chevron-forward' : 'chevron-back'}
              onPress={() => router.back()}
              accessibilityLabel="Back"
              background="transparent"
            />
          ) : (
            <View style={{ width: 40, height: 40 }} />
          )}
          <Row gap={6} style={{ flex: 1, marginHorizontal: 12 }}>
            {Array.from({ length: totalSteps }).map((_, i) => (
              <View
                key={i}
                style={{
                  flex: 1,
                  height: 4,
                  borderRadius: 2,
                  backgroundColor: i <= step ? theme.colors.brand : theme.colors.hairline,
                }}
              />
            ))}
          </Row>
          <View style={{ width: 40, height: 40 }} />
        </Row>

        <AppText variant="headlineLgMobile" style={{ marginBottom: subtitle ? 8 : 20 }}>
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="bodyMd" color={theme.colors.onSurfaceVariant} style={{ marginBottom: 20 }}>
            {subtitle}
          </AppText>
        ) : null}
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: theme.spacing.containerPadding, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>

      <View style={{ paddingHorizontal: theme.spacing.containerPadding, paddingTop: 12 }}>
        <Button label={ctaLabel} onPress={onContinue} disabled={ctaDisabled} size="lg" />
      </View>
    </ScreenContainer>
  );
}
