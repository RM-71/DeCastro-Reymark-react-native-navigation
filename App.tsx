import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ThemeProvider, useTheme } from '@/theme/ThemeProvider';
import { CartProvider } from '@/cart/CartProvider';
import { ToastProvider } from '@/toast/ToastProvider';
import ToastHost from '@/toast/ToastHost';
import { AppNavigator } from '@/navigation/AppNavigator';

function Root() {
  const { isDark } = useTheme();
  return (
    <>
      <AppNavigator />
      <ToastHost />
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <ToastProvider>
            <CartProvider>
              <Root />
            </CartProvider>
          </ToastProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
