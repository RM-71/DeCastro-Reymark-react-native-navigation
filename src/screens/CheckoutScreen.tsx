import React from 'react';
import { Alert, FlatList, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useCart } from '@/cart/CartProvider';
import { useTheme } from '@/theme/ThemeProvider';
import { money } from '@/utils/money';
import PrimaryButton from '@/components/PrimaryButton';
import { styles } from './CheckoutScreen.styles';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Checkout'>;

const FOOTER_H = 128;

export default function CheckoutScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { items, total, clearCart } = useCart();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        contentInsetAdjustmentBehavior="automatic"
        data={items}
        keyExtractor={(i) => i.product.id}
        contentContainerStyle={[styles.content, { paddingBottom: FOOTER_H + insets.bottom + 16 }]}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        ListHeaderComponent={
          <View style={{ marginBottom: 8 }}>
            <Text style={[styles.title, { color: colors.text }]}>Review your order</Text>
            <Text style={[styles.sub, { color: colors.textSecondary }]}>Confirm totals before checkout.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.rowName, { color: colors.text }]} numberOfLines={1}>
              {item.product.name}
            </Text>
            <Text style={[styles.rowQty, { color: colors.textSecondary }]}>x{item.quantity}</Text>
            <Text style={[styles.rowPrice, { color: colors.text }]}>{money(item.product.price * item.quantity)}</Text>
          </View>
        )}
      />

      <View style={[styles.footer, { paddingBottom: insets.bottom + 12, borderColor: colors.border, backgroundColor: colors.card }]}>
        <View style={styles.totalRow}>
          <Text style={[styles.totalLabel, { color: colors.textSecondary }]}>Total</Text>
          <Text style={[styles.totalValue, { color: colors.text }]}>{money(total)}</Text>
        </View>

        <PrimaryButton
          title="Checkout"
          onPress={() => {
            Alert.alert('Checkout successful', 'Thank you!', [
              {
                text: 'OK',
                onPress: () => {
                    clearCart();
                    navigation.reset({
                      index: 0,
                      routes: [{ name: 'Home' }],
                    });
                  },
              },
            ]);
          }}
        />
      </View>
    </View>
  );
}
