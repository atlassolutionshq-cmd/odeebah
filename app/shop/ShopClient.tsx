"use client";

import { useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { FilterSidebar } from "@/components/shop/FilterSidebar";
import { SortDropdown } from "@/components/shop/SortDropdown";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { selectFilters, setFiltersFromParams, setPage } from "@/store/slices/filtersSlice";
import { selectWishlistItems } from "@/store/slices/wishlistSlice";
import {
  openFilter,
  closeFilter,
  selectFilterOpen,
} from "@/store/slices/uiSlice";
import { SlidersHorizontal } from "lucide-react";
import { fetchProducts } from "@/lib/api/products";
import type { ProductsFilter } from "@/lib/api/products";

const ITEMS_PER_PAGE = 12;

export function ShopClient() {
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectFilters);
  const wishlistItems = useAppSelector(selectWishlistItems);
  const filterOpen = useAppSelector(selectFilterOpen);

  useEffect(() => {
    const params: Record<string, string> = {};
    searchParams.forEach((value, key) => {
      params[key] = value;
    });

    if (params.wishlist === "1") {
      return;
    }

    if (Object.keys(params).length > 0) {
      const filter: Record<string, unknown> = {};
      if (params.category) filter.category = [params.category];
      if (params.sort) filter.sort = params.sort;
      dispatch(setFiltersFromParams(filter));
    }
  }, []);

  const apiFilter: ProductsFilter = useMemo(
    () => ({
      category: filters.category.length > 0 ? filters.category : undefined,
      size: filters.size.length > 0 ? filters.size : undefined,
      color: filters.color.length > 0 ? filters.color : undefined,
      priceRange: filters.priceRange,
      inStockOnly: filters.inStockOnly,
      sort: filters.sort,
      page: filters.page,
      limit: ITEMS_PER_PAGE,
    }),
    [filters]
  );

  const { items: paginatedProducts, total, totalPages } = useMemo(
    () => fetchProducts(apiFilter),
    [apiFilter]
  );

  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-stone-900 sm:text-4xl">
              Shop
            </h1>
            <p className="mt-1 text-sm text-stone-500">
              {total} products
            </p>
          </div>
          <div className="flex items-center gap-3">
            <SortDropdown />
            <button
              onClick={() => dispatch(openFilter())}
              className="lg:hidden inline-flex items-center gap-2 rounded-md border border-stone-300 bg-transparent px-4 py-2 text-sm font-medium text-stone-700 hover:border-stone-900 hover:text-stone-900 transition-colors"
            >
              <SlidersHorizontal size={14} />
              Filters
            </button>
          </div>
        </div>

        <div className="flex gap-8">
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <FilterSidebar />
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            <ProductGrid products={paginatedProducts} />
            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => dispatch(setPage(i + 1))}
                    className={`flex h-9 w-9 items-center justify-center rounded-md text-sm font-medium transition-colors ${
                      filters.page === i + 1
                        ? "bg-stone-900 text-white"
                        : "text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {filterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => dispatch(closeFilter())}
          />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white p-6 overflow-y-auto">
            <FilterSidebar onClose={() => dispatch(closeFilter())} />
          </div>
        </div>
      )}
    </div>
  );
}
