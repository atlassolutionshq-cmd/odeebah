export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  category: string;
  collection?: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  description: string;
  isNewArrival?: boolean;
  inStock: boolean;
};

export type CartItem = {
  productId: string;
  name: string;
  image: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
};

export type Order = {
  id: string;
  items: CartItem[];
  shipping: { name: string; phone: string; address: string; city: string };
  paymentMethod: "cod" | "jazzcash" | "easypaisa";
  subtotal: number;
  shippingFee: number;
  total: number;
  status: "pending" | "confirmed";
};

export type FilterState = {
  category: string[];
  size: string[];
  color: string[];
  priceRange: [number, number];
  inStockOnly: boolean;
  sort: "newest" | "price-asc" | "price-desc" | "popularity";
  page: number;
};

export type PaymentMethod = "cod" | "jazzcash" | "easypaisa";
