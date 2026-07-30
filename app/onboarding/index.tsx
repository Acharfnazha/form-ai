import React from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { AppText } from '@/components/common/AppText';
import { Button } from '@/components/common/Button';

export default function Welcome() {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <ScreenContainer scroll={false} edges={['top', 'bottom']}>
      <View style={{ flex: 1, paddingHorizontal: theme.spacing.containerPadding }}>
        <LinearGradient
          colors={[theme.colors.brandContainer, theme.colors.background]}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 360,
            opacity: theme.isDark ? 0.5 : 0.6,
          }}
        />
        <View style={{ flex: 1 }} />

        <View
          style={{
            width: 64,
            height: 64,
            borderRadius: 20,
            backgroundColor: theme.colors.brand,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 24,
          }}
        >
          <Ionicons name="pulse" size={32} color={theme.colors.onBrand} />
        </View>

        <AppText variant="displayLg" style={{ marginBottom: 16 }}>
          {t('onboarding.welcomeTitle')}
        </AppText>
        <AppText variant="bodyMd" color={theme.colors.onSurfaceVariant} style={{ marginBottom: 40 }}>
          {t('onboarding.welcomeSubtitle')}
        </AppText>

        <View style={{ paddingBottom: 16, gap: 12 }}>
          <Button label={t('onboarding.getStarted')} onPress={() => router.push('/onboarding/goal')} size="lg" />
        </View>
      </View>
    </ScreenContainer>
  );
}
