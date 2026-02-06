import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/theme/ThemeProvider';
import { useToast } from './ToastProvider';
import { styles } from './ToastHost.styles';

export default function ToastHost() {
  const { toast, hideToast } = useToast();
  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();

  const translateY = useRef(new Animated.Value(16)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const bottom = useMemo(() => 14 + insets.bottom, [insets.bottom]);

  useEffect(() => {
    if (!toast) return;

    translateY.setValue(16);
    opacity.setValue(0);

    Animated.parallel([
      Animated.spring(translateY, { toValue: 0, useNativeDriver: true, damping: 18, stiffness: 220 }),
      Animated.timing(opacity, { toValue: 1, duration: 140, useNativeDriver: true }),
    ]).start();

    return () => {};
  }, [toast, translateY, opacity]);

  // Animate out when toast becomes null is optional; keeping simple + clean.

  if (!toast) return null;

  return (
    <Animated.View style={[styles.wrap, { bottom }, { opacity, transform: [{ translateY }] }]}>
      <Pressable
        onPress={hideToast}
        accessibilityRole="button"
        accessibilityLabel="Dismiss toast"
        android_ripple={{ color: 'transparent' }}
      >
        <View style={[styles.card, { borderColor: colors.border }]}>
          <BlurView intensity={30} tint={isDark ? 'dark' : 'light'}>
            <View
              style={[
                styles.inner,
                { backgroundColor: isDark ? 'rgba(18,22,26,0.55)' : 'rgba(255,255,255,0.75)' },
              ]}
            >
              <View style={styles.textWrap}>
                <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
                  {toast.title}
                </Text>
                {toast.message ? (
                  <Text style={[styles.message, { color: colors.textSecondary }]} numberOfLines={2}>
                    {toast.message}
                  </Text>
                ) : null}
              </View>

              {toast.actionLabel ? (
                <Pressable
                  onPress={() => {
                    toast.onAction?.();
                    hideToast();
                  }}
                  android_ripple={{ color: 'transparent' }}
                  style={[styles.action, { backgroundColor: colors.card, borderColor: colors.border }]}
                >
                  <Text style={[styles.actionText, { color: colors.tint }]}>{toast.actionLabel}</Text>
                </Pressable>
              ) : null}
            </View>
          </BlurView>
        </View>
      </Pressable>
    </Animated.View>
  );
}
