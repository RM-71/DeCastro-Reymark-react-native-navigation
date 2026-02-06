import React, { useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { useTheme } from '@/theme/ThemeProvider';
import { money } from '@/utils/money';
import type { Product } from '@/cart/cartTypes';
import { styles } from './CartItemRow.styles';

type Props = {
  product: Product;
  qty: number;
  onInc: (p: Product) => void;
  onDec: (p: Product) => void;
};

export default function CartItemRow({ product, qty, onInc, onDec }: Props) {
  const { colors, isDark } = useTheme();
  const [imageError, setImageError] = useState(false);
  const isRemoteImage = typeof product.image === 'string';
  const imageSource = isRemoteImage ? { uri: product.image } : product.image;

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      {imageError && isRemoteImage ? (
        <View style={[styles.image, styles.imageFallback, { backgroundColor: colors.border }]}>
          <Ionicons name="image-outline" size={18} color={colors.textSecondary} />
        </View>
      ) : (
        <Image
          source={imageSource}
          style={styles.image}
          onError={isRemoteImage ? () => setImageError(true) : undefined}
        />
      )}

      <View style={styles.middle}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={[styles.sub, { color: colors.textSecondary }]} numberOfLines={1}>
          {product.brand} - {product.category}
        </Text>
        <Text style={[styles.price, { color: colors.text }]}>{money(product.price * qty)}</Text>
      </View>

      <View style={styles.stepper}>
        <Pressable
          onPress={async () => {
            await Haptics.selectionAsync();
            onDec(product);
          }}
          android_ripple={{ color: 'transparent' }}
          style={[
            styles.stepBtn,
            { backgroundColor: isDark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.06)', borderColor: colors.border },
          ]}
        >
          <Ionicons name="remove" size={18} color={colors.text} />
        </Pressable>

        <View style={[styles.qtyPill, { backgroundColor: colors.background, borderColor: colors.border }]}>
          <Text style={[styles.qtyText, { color: colors.text }]}>{qty}</Text>
        </View>

        <Pressable
          onPress={async () => {
            await Haptics.selectionAsync();
            onInc(product);
          }}
          android_ripple={{ color: 'transparent' }}
          style={[
            styles.stepBtn,
            { backgroundColor: isDark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.06)', borderColor: colors.border },
          ]}
        >
          <Ionicons name="add" size={18} color={colors.text} />
        </Pressable>
      </View>
    </View>
  );
}


