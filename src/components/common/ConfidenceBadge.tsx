import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/design-system/theme';
import { useTranslation } from '@/localization/i18n';
import { Row } from './Row';
import { AppText } from './AppText';
import type { Confidence } from '@/types/domain';

export function ConfidenceBadge({ level }: { level: Confidence }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const map = {
    high: { color: theme.colors.success, icon: 'checkmark-circle' as const, label: t('meal.confidenceHigh') },
    medium: { color: theme.colors.warning, icon: 'warning' as const, label: t('meal.confidenceMedium') },
    low: { color: theme.colors.destructive, icon: 'alert-circle' as const, label: t('meal.confidenceLow') },
  };
  const cfg = map[level];
  return (
    <Row
      gap={6}
      style={{
        alignSelf: 'flex-start',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: theme.radius.full,
        backgroundColor: `${cfg.color}22`,
        borderWidth: 1,
        borderColor: `${cfg.color}55`,
      }}
    >
      <Ionicons name={cfg.icon} size={16} color={cfg.color} />
      <AppText variant="labelCaps" color={cfg.color}>
        {cfg.label}
      </AppText>
    </Row>
  );
}
