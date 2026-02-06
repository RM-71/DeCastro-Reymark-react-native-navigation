import React from 'react';
import { FlatList, Image, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useCart } from '@/cart/CartProvider';
import { useTheme } from '@/theme/ThemeProvider';
import { money } from '@/utils/money';
import PrimaryButton from '@/components/PrimaryButton';
import CartItemRow from '@/components/CartItemRow';
import { styles } from './CartScreen.styles';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Cart'>;

const FOOTER_H = 128;

export default function CartScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { items, itemCount, total, addToCart, decrement } = useCart();

  if (!items.length) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.emptyWrap}>
          <View style={[styles.emptyCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Image source={require('../../assets/icon.png')} style={styles.emptyImage} resizeMode="contain" />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>Your cart is empty</Text>
            <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
              Add items from Home to see them here.
            </Text>
            <View style={{ marginTop: 14, alignSelf: 'stretch' }}>
              <PrimaryButton title="Go to Home" onPress={() => navigation.popToTop()} />
            </View>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        contentInsetAdjustmentBehavior="automatic"
        data={items}
        keyExtractor={(i) => i.product.id}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: FOOTER_H + insets.bottom + 16 },
        ]}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        renderItem={({ item }) => (
          <CartItemRow product={item.product} qty={item.quantity} onInc={addToCart} onDec={decrement} />
        )}
      />

      <View style={[styles.footer, { paddingBottom: insets.bottom + 12, borderColor: colors.border, backgroundColor: colors.card }]}>
        <View style={styles.totalRow}>
          <Text style={[styles.totalLabel, { color: colors.textSecondary }]}>Total</Text>
          <Text style={[styles.totalValue, { color: colors.text }]}>{money(total)}</Text>
        </View>

        <PrimaryButton title={`Go to Checkout (${itemCount})`} onPress={() => navigation.navigate('Checkout')} />
      </View>
    </View>
  );
}
