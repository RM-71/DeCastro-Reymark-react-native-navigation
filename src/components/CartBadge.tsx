import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { styles } from './CartBadge.styles';

type Props = { count: number };

export default function CartBadge({ count }: Props) {
  const { colors } = useTheme();

  if (count <= 0) return null;

  return (
    <View style={[styles.badge, { backgroundColor: colors.destructive }]}>
      <Text style={styles.text}>{count}</Text>
    </View>
  );
}
