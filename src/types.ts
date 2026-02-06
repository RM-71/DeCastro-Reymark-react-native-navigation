export type Product = {
  id: string;
  name: string;
  brand: string;
  category: 'Outerwear' | 'Tops' | 'Bottoms' | 'Footwear' | 'Accessories';
  price: number;
  currency: 'USD';
  image: string | number;
  accentColor: string;
  details: {
    material: string;
    fit: string;
    care: string;
    sizes: Array<'XS' | 'S' | 'M' | 'L' | 'XL'>;
    colors: string[];
    rating: number;
    reviewCount: number;
    inStock: boolean;
    tags: string[];
  };
};

export type CartLine = {
  product: Product;
  quantity: number;
};

export type RootStackParamList = {
  Home: undefined;
  Cart: undefined;
  Checkout: undefined;
};
