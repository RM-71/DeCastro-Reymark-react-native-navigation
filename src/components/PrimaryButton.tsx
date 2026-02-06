import React from 'react';
import { Pressable, Text, ViewStyle } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { styles } from './PrimaryButton.styles';

type Props = {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
};

export default function PrimaryButton({ title, onPress, style }: Props) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: 'transparent' }}
      style={[styles.btn, { backgroundColor: colors.tint }, style]}
    >
      <Text style={styles.text} numberOfLines={1}>
        {title}
      </Text>
    </Pressable>
  );
}

