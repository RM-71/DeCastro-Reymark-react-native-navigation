import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import type { RootStackParamList } from '@/types';
import { useTheme } from '@/theme/ThemeProvider';

import HomeScreen from '@/screens/HomeScreen';
import CartScreen from '@/screens/CartScreen';
import CheckoutScreen from '@/screens/CheckoutScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  const { isDark, colors } = useTheme();

  // Use RN Navigation themes for transitions, but force header colors ourselves.
  const navTheme = isDark ? DarkTheme : DefaultTheme;

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        screenOptions={({ navigation, route }) => ({
          headerShadowVisible: false,
          headerTransparent: false,
          headerTintColor: colors.text,
          headerPressColor: 'transparent',
          headerPressOpacity: 1,
          headerBackTitleVisible: false,
          headerStyle: { backgroundColor: colors.background, height: 56 },
          headerTitleStyle: { color: colors.text, fontWeight: '800' },
          contentStyle: { backgroundColor: colors.background },
          headerLeftContainerStyle: { paddingLeft: 12 },
          headerRightContainerStyle: { paddingRight: 12 },
          headerLeft:
            route.name === 'Home'
              ? undefined
              : () => (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Go back"
                    onPress={() => navigation.goBack()}
                    hitSlop={10}
                    android_ripple={{ color: 'transparent', borderless: true }}
                    style={[
                      styles.headerBackBtn,
                      { backgroundColor: colors.card, borderColor: colors.border },
                    ]}
                  >
                    <Ionicons name="chevron-back" size={18} color={colors.text} />
                  </Pressable>
                ),
        })}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'Store',
            // Reduce eating space: turn OFF large title (most consistent fix)
            headerLargeTitle: false,
          }}
        />
        <Stack.Screen
          name="Cart"
          component={CartScreen}
          options={{
            title: 'Cart',
            headerLargeTitle: false,
          }}
        />
        <Stack.Screen
          name="Checkout"
          component={CheckoutScreen}
          options={{
            title: 'Checkout',
            headerLargeTitle: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  headerBackBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

