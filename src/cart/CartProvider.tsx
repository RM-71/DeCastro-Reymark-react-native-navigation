import React, { createContext, useContext, useMemo, useReducer } from 'react';
import { cartReducer, initialCartState } from './cartReducer';
import type { CartContextValue, CartLine, Product } from './cartTypes';

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialCartState);

  const items: CartLine[] = useMemo(() => Object.values(state.lines), [state.lines]);

  const itemCount = useMemo(
    () => items.reduce((sum, line) => sum + line.quantity, 0),
    [items]
  );

  const total = useMemo(
    () => items.reduce((sum, line) => sum + line.product.price * line.quantity, 0),
    [items]
  );

  const value: CartContextValue = useMemo(
    () => ({
      items,
      itemCount,
      total,
      addToCart: (p: Product) => dispatch({ type: 'ADD', product: p }),
      decrement: (p: Product) => dispatch({ type: 'DEC', product: p }),
      clearCart: () => dispatch({ type: 'CLEAR' }),
    }),
    [items, itemCount, total]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
