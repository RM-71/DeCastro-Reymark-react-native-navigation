import type { CartState, Product } from './cartTypes';

type Action =
  | { type: 'ADD'; product: Product }
  | { type: 'DEC'; product: Product }
  | { type: 'CLEAR' };

export const initialCartState: CartState = { lines: {} };

export function cartReducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case 'ADD': {
      const id = action.product.id;
      const existing = state.lines[id];
      const nextQty = (existing?.quantity ?? 0) + 1;

      return {
        ...state,
        lines: {
          ...state.lines,
          [id]: { product: action.product, quantity: nextQty },
        },
      };
    }

    case 'DEC': {
      const id = action.product.id;
      const existing = state.lines[id];
      if (!existing) return state;

      const nextQty = existing.quantity - 1;
      const nextLines = { ...state.lines };

      if (nextQty <= 0) {
        delete nextLines[id];
      } else {
        nextLines[id] = { product: existing.product, quantity: nextQty };
      }

      return { ...state, lines: nextLines };
    }

    case 'CLEAR':
      return initialCartState;

    default:
      return state;
  }
}
