import type { Product } from "@/types";
import productsData, {
  getProductBySlug,
  getNewArrivals,
  getProductsByCollection,
} from "@/lib/data/products";

export type ProductsFilter = {
  category?: string[];
  size?: string[];
  color?: string[];
  priceRange?: [number, number];
  inStockOnly?: boolean;
  sort?: "newest" | "price-asc" | "price-desc" | "popularity";
  page?: number;
  limit?: number;
};

export type ProductsResult = {
  items: Product[];
  total: number;
  page: number;
  totalPages: number;
};

export function fetchProducts(
  filter: ProductsFilter = {}
): ProductsResult {
  let result = [...productsData];
  const page = filter.page || 1;
  const limit = filter.limit || 12;

  if (filter.category && filter.category.length > 0) {
    result = result.filter((p) => filter.category!.includes(p.category));
  }
  if (filter.size && filter.size.length > 0) {
    result = result.filter((p) =>
      p.sizes.some((s) => filter.size!.includes(s))
    );
  }
  if (filter.color && filter.color.length > 0) {
    result = result.filter((p) =>
      p.colors.some((c) => filter.color!.includes(c.name))
    );
  }
  if (filter.priceRange) {
    result = result.filter(
      (p) => p.price >= filter.priceRange![0] && p.price <= filter.priceRange![1]
    );
  }
  if (filter.inStockOnly) {
    result = result.filter((p) => p.inStock);
  }

  switch (filter.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "newest":
      result.sort((a, b) =>
        a.isNewArrival === b.isNewArrival ? 0 : a.isNewArrival ? -1 : 1
      );
      break;
    default:
      break;
  }

  const total = result.length;
  const totalPages = Math.ceil(total / limit);
  const items = result.slice((page - 1) * limit, page * limit);

  return { items, total, page, totalPages };
}

export { getProductBySlug, getNewArrivals, getProductsByCollection };
export type { Product };
