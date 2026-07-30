import React from 'react';
import { View, ViewProps, ViewStyle } from 'react-native';
import { useTranslation } from '@/localization/i18n';

interface RowProps extends ViewProps {
  gap?: number;
  align?: ViewStyle['alignItems'];
  justify?: ViewStyle['justifyContent'];
  wrap?: boolean;
  children: React.ReactNode;
}

// Logical-direction row: flips flexDirection for Arabic without relying on native
// I18nManager.forceRTL (which needs a full app reload to take effect in Expo Go).
export function Row({ gap = 0, align = 'center', justify, wrap, style, children, ...rest }: RowProps) {
  const { isRTL } = useTranslation();
  return (
    <View
      style={[
        {
          flexDirection: isRTL ? 'row-reverse' : 'row',
          alignItems: align,
          justifyContent: justify,
          flexWrap: wrap ? 'wrap' : 'nowrap',
          gap,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}
