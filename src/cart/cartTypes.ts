export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  image: string | number;
  accentColor: string;
  isFeatured?: boolean; // ✅ add this
  details: {
    material: string;
    fit: string;
  };
};

export type CartLine = {
  product: Product;
  quantity: number;
};

export type CartState = {
  lines: Record<string, CartLine>;
};

export type CartContextValue = {
  items: CartLine[];
  itemCount: number;
  total: number;
  addToCart: (p: Product) => void;
  decrement: (p: Product) => void;
  clearCart: () => void;
};
