import React from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { useCoachStore } from '@/store/coachStore';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { AppText } from '@/components/common/AppText';
import { Row } from '@/components/common/Row';
import { Card } from '@/components/common/Card';
import { IconButton } from '@/components/common/IconButton';
import { SettingsRow } from '@/components/common/SettingsRow';
import { EmptyState } from '@/components/common/EmptyState';

export default function AiMemoryScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const memory = useCoachStore((s) => s.memory);
  const toggleMemoryFact = useCoachStore((s) => s.toggleMemoryFact);

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <View style={{ paddingHorizontal: theme.spacing.containerPadding, paddingTop: 8 }}>
        <Row justify="space-between" style={{ marginBottom: 20 }}>
          <IconButton icon="arrow-back" accessibilityLabel={t('common.back')} background="transparent" onPress={() => router.back()} />
          <AppText variant="titleMd">{t('settings.aiMemory')}</AppText>
          <View style={{ width: 40 }} />
        </Row>

        <Card variant="glass" style={{ marginBottom: 20 }}>
          <Row gap={10} align="flex-start">
            <Ionicons name="sparkles" size={18} color={theme.colors.coach} />
            <AppText variant="bodySm" color={theme.colors.onSurfaceVariant} style={{ flex: 1 }}>
              Your coach remembers these facts to personalize meals and workouts. Disable anything you'd rather it forget.
            </AppText>
          </Row>
        </Card>

        {memory.length === 0 ? (
          <EmptyState icon="sparkles-outline" title="No memory yet" description="As you chat with your coach, useful facts will appear here." />
        ) : (
          <Card padding={0} style={{ overflow: 'hidden' }}>
            {memory.map((m, i) => (
              <SettingsRow
                key={m.id}
                icon="ellipse"
                label={m.label}
                toggle={m.enabled}
                onToggle={() => toggleMemoryFact(m.id)}
                last={i === memory.length - 1}
              />
            ))}
          </Card>
        )}
      </View>
    </ScreenContainer>
  );
}
