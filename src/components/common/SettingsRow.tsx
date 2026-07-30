import React from 'react';
import { Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/design-system/theme';
import { Card } from './Card';
import { Row } from './Row';
import { AppText } from './AppText';

interface SettingsRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
  onPress?: () => void;
  toggle?: boolean;
  onToggle?: (v: boolean) => void;
  destructive?: boolean;
  last?: boolean;
}

export function SettingsRow({ icon, label, value, onPress, toggle, onToggle, destructive, last }: SettingsRowProps) {
  const theme = useTheme();
  return (
    <Card
      padding={16}
      onPress={onToggle ? undefined : onPress}
      style={{
        borderRadius: 0,
        borderWidth: 0,
        borderBottomWidth: last ? 0 : 1,
        borderBottomColor: theme.colors.hairline,
        backgroundColor: 'transparent',
      }}
    >
      <Row justify="space-between">
        <Row gap={14}>
          <Ionicons name={icon} size={20} color={destructive ? theme.colors.destructive : theme.colors.onSurfaceVariant} />
          <AppText variant="bodyMd" color={destructive ? theme.colors.destructive : theme.colors.onBackground}>
            {label}
          </AppText>
        </Row>
        {onToggle ? (
          <Switch value={!!toggle} onValueChange={onToggle} trackColor={{ true: theme.colors.brand }} />
        ) : (
          <Row gap={8}>
            {value ? (
              <AppText variant="bodySm" color={theme.colors.onSurfaceVariant}>
                {value}
              </AppText>
            ) : null}
            <Ionicons name="chevron-forward" size={16} color={theme.colors.outline} />
          </Row>
        )}
      </Row>
    </Card>
  );
}
