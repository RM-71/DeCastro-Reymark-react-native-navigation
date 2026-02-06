import React, { useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { useTheme } from '@/theme/ThemeProvider';
import { money } from '@/utils/money';
import type { Product } from '@/cart/cartTypes';
import { styles } from './ProductCard.styles';

type Props = {
  product: Product;
  index: number;
  onAdd: (p: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  const { colors } = useTheme();
  const [imageError, setImageError] = useState(false);
  const isRemoteImage = typeof product.image === 'string';
  const imageSource = isRemoteImage ? { uri: product.image } : product.image;

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 0.5 }]}>
      {imageError && isRemoteImage ? (
        <View style={[styles.image, styles.imageFallback, { backgroundColor: colors.border }]}>
          <Ionicons name="image-outline" size={24} color={colors.textSecondary} />
        </View>
      ) : (
        <Image
          source={imageSource}
          style={styles.image}
          onError={isRemoteImage ? () => setImageError(true) : undefined}
        />
      )}

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
            {product.name}
          </Text>
          <View style={[styles.pill, { backgroundColor: 'rgba(0,0,0,0.06)' }]}>
            <Text style={[styles.pillText, { color: colors.textSecondary }]}>{product.category}</Text>
          </View>
        </View>

        <Text style={[styles.sub, { color: colors.textSecondary }]} numberOfLines={2}>
          {product.brand} - {product.details.material} - {product.details.fit}
        </Text>

        <View style={styles.bottomRow}>
          <Text style={[styles.price, { color: colors.text }]}>{money(product.price)}</Text>

          <Pressable
            onPress={async () => {
              await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              onAdd(product);
            }}
            android_ripple={{ color: 'transparent' }}
            style={[styles.addBtn, { backgroundColor: colors.tint }]}
          >
            {/* consistent dot color */}
            <View style={[styles.dot, { backgroundColor: colors.tint }]} />
            <Text style={styles.addBtnText} numberOfLines={1}>
              Add to Cart
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}


