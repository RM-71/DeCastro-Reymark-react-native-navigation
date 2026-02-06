import React from 'react';
import { Pressable, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';

import { useTheme } from '@/theme/ThemeProvider';
import { styles } from './QuantityStepper.styles';

type Props = {
  quantity: number;
  onInc: () => void;
  onDec: () => void;
};

export default function QuantityStepper({ quantity, onInc, onDec }: Props) {
  const { colors, isDark } = useTheme();
  const chipBg = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.05)';

  const btnStyle = [styles.btn, { backgroundColor: chipBg, borderColor: colors.border }];

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Decrease quantity"
        onPress={async () => {
          await Haptics.selectionAsync();
          onDec();
        }}
        android_ripple={{ color: 'transparent' }}
        style={btnStyle}
      >
        <Text style={[styles.symbol, { color: colors.text }]}>-</Text>
      </Pressable>

      <View style={[styles.qty, { borderColor: colors.border, backgroundColor: colors.card }]}>
        <Text style={[styles.qtyText, { color: colors.text }]}>{quantity}</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Increase quantity"
        onPress={async () => {
          await Haptics.selectionAsync();
          onInc();
        }}
        android_ripple={{ color: 'transparent' }}
        style={btnStyle}
      >
        <Text style={[styles.symbol, { color: colors.text }]}>+</Text>
      </Pressable>
    </View>
  );
}


