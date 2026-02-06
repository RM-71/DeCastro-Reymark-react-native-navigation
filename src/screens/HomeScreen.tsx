import React, { useLayoutEffect, useMemo, useState } from 'react';
import { Alert, FlatList, ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { PRODUCTS } from '@/data/products';
import { useCart } from '@/cart/CartProvider';
import { useTheme } from '@/theme/ThemeProvider';

import ProductCard from '@/components/ProductCard';
import CartBadge from '@/components/CartBadge';
import GlassCard from '@/components/GlassCard';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/types';
import { styles } from './HomeScreen.styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const { colors, isDark, toggleMode } = useTheme();
  const { addToCart, itemCount } = useCart();

  const [heroImageError, setHeroImageError] = useState(false);
  const hero = useMemo(() => PRODUCTS[0] ?? null, []);
  if (!hero) return null;
  const isHeroRemote = typeof hero.image === 'string';
  const heroSource = heroImageError
    ? require('../../assets/RUNNING SHOE.jpg')
    : isHeroRemote
      ? { uri: hero.image }
      : hero.image;

  useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: { backgroundColor: colors.background, height: 56 }, // fixes nav bar color sync
      headerTitleStyle: { color: colors.text, fontWeight: '800' },
      headerTintColor: colors.text,
      headerRight: () => (
        <View style={styles.headerRightWrap}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Toggle theme"
            onPress={toggleMode}
            hitSlop={10}
            android_ripple={{ color: 'transparent', borderless: true }}
            style={[styles.headerBtn, { borderColor: colors.border, backgroundColor: colors.card }]}
          >
            <Ionicons name={isDark ? 'moon' : 'sunny-outline'} size={16} color={colors.text} />
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go to cart"
            onPress={() => navigation.navigate('Cart')}
            hitSlop={10}
            android_ripple={{ color: 'transparent', borderless: true }}
            style={[styles.headerBtn, { borderColor: colors.border, backgroundColor: colors.card, overflow: 'visible' }]}
          >
            <View style={{ overflow: 'visible' }}>
              <Ionicons name="bag-outline" size={16} color={colors.text} />
              <CartBadge count={itemCount} />
            </View>
          </Pressable>
        </View>
      ),
    });
  }, [navigation, colors, isDark, toggleMode, itemCount]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={isDark ? ['#0B0F10', '#0B0F10', '#102014'] : ['#F2F2F7', '#F2F2F7', '#E9F8EF']}
        locations={[0, 0.55, 1]}
        style={StyleSheet.absoluteFill}
      />

      <FlatList
        contentInsetAdjustmentBehavior="automatic"
        data={PRODUCTS}
        keyExtractor={(p) => p.id}
        contentContainerStyle={styles.content} // reduced top padding in styles file below
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <ImageBackground
              source={heroSource}
              resizeMode={heroImageError ? 'contain' : 'cover'}
              onError={isHeroRemote ? () => setHeroImageError(true) : undefined}
              style={[styles.hero, heroImageError && { backgroundColor: colors.card }]}
              imageStyle={styles.heroImage}
            >
              <View style={[styles.heroOverlay, heroImageError && { backgroundColor: 'rgba(0,0,0,0.15)' }]} />
              <View style={styles.heroContent}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Explore new collection"
                  onPress={() => {}}
                  android_ripple={{ color: 'transparent' }}
                  style={styles.heroEyebrowPill}
                >
                  <Text style={styles.heroEyebrow}>Explore new collection</Text>
                  <View style={styles.heroNewPill}>
                    <Text style={styles.heroNewText}>NEW</Text>
                  </View>
                </Pressable>
                <Text style={styles.heroTitle}>Made for everyday movement.</Text>

                <GlassCard style={{ marginTop: 12 }} intensity={30}>
                  <View style={styles.heroRow}>
                    <View style={[styles.heroDot, { backgroundColor: colors.tint }]} />
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text style={[styles.heroMiniTitle, { color: colors.text }]} numberOfLines={1}>
                        {hero.name}
                      </Text>
                      <Text style={[styles.heroMiniSub, { color: colors.textSecondary }]} numberOfLines={1}>
                        {hero.brand} - {hero.details.material}
                      </Text>
                    </View>

                    <Pressable
                      onPress={async () => {
                        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                        addToCart(hero);
                        Alert.alert('Added to cart', hero.name);
                      }}
                      android_ripple={{ color: 'transparent' }}
                      style={[styles.heroCta, { backgroundColor: colors.tint }]}
                    >
                      <Text style={styles.heroCtaText}>Add</Text>
                    </Pressable>
                  </View>
                </GlassCard>
              </View>
            </ImageBackground>

            <View style={styles.productsHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Products</Text>
              <Text style={[styles.sectionSub, { color: colors.textSecondary }]}>
                Clothing essentials with a clean, Apple-like interface.
              </Text>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            index={0}
            onAdd={async (p) => {
              await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              addToCart(p);
              Alert.alert('Added to cart', p.name);
            }}
          />
        )}
      />
    </View>
  );
}








