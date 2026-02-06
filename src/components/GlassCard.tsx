import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';

import { useTheme } from '@/theme/ThemeProvider';
import { styles } from './GlassCard.styles';

type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
};

export default function GlassCard({ children, style, intensity = 35 }: Props) {
  const { isDark, colors } = useTheme();

  return (
    <View style={[styles.wrapper, { borderColor: colors.border }, style]}>
      <BlurView intensity={intensity} tint={isDark ? 'dark' : 'light'} style={styles.blur}>
        <View
          style={[
            styles.inner,
            { backgroundColor: isDark ? 'rgba(18,22,26,0.55)' : 'rgba(255,255,255,0.55)' },
          ]}
        >
          {children}
        </View>
      </BlurView>
    </View>
  );
}
