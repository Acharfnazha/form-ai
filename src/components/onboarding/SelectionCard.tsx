import React from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/design-system/theme';
import { AppText } from '@/components/common/AppText';
import { Row } from '@/components/common/Row';

interface SelectionCardProps {
  title: string;
  description?: string;
  selected: boolean;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  multi?: boolean;
}

export function SelectionCard({ title, description, selected, onPress, icon, multi }: SelectionCardProps) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={() => {
        Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      accessibilityRole={multi ? 'checkbox' : 'radio'}
      accessibilityState={{ checked: selected }}
      style={({ pressed }) => ({
        borderRadius: theme.radius.card,
        borderWidth: 2,
        borderColor: selected ? theme.colors.brand : theme.colors.hairline,
        backgroundColor: selected ? `${theme.colors.brand}14` : theme.colors.surfaceContainer,
        padding: 16,
        marginBottom: 12,
        opacity: pressed ? 0.9 : 1,
      })}
    >
      <Row justify="space-between">
        <Row gap={12} style={{ flex: 1 }}>
          {icon ? <Ionicons name={icon} size={22} color={selected ? theme.colors.brand : theme.colors.onSurfaceVariant} /> : null}
          <View style={{ flex: 1 }}>
            <AppText variant="titleSm">{title}</AppText>
            {description ? (
              <AppText variant="bodySm" color={theme.colors.onSurfaceVariant} style={{ marginTop: 2 }}>
                {description}
              </AppText>
            ) : null}
          </View>
        </Row>
        <View
          style={{
            width: 22,
            height: 22,
            borderRadius: multi ? 6 : 11,
            borderWidth: 2,
            borderColor: selected ? theme.colors.brand : theme.colors.outline,
            backgroundColor: selected ? theme.colors.brand : 'transparent',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {selected ? <Ionicons name="checkmark" size={14} color={theme.colors.onBrand} /> : null}
        </View>
      </Row>
    </Pressable>
  );
}
