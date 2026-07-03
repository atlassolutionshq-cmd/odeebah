"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setCategory,
  setSize,
  setColor,
  setPriceRange,
  resetFilters,
  selectFilters,
} from "@/store/slices/filtersSlice";
import {
  getCategories,
  getUniqueSizes,
  getUniqueColors,
  getMinPrice,
  getMaxPrice,
} from "@/lib/data/products";
import { X } from "lucide-react";

interface FilterSidebarProps {
  onClose?: () => void;
}

export function FilterSidebar({ onClose }: FilterSidebarProps) {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectFilters);

  const categories = getCategories();
  const sizes = getUniqueSizes();
  const colors = getUniqueColors();
  const minPrice = getMinPrice();
  const maxPrice = getMaxPrice();

  function toggleArray(arr: string[], value: string): string[] {
    return arr.includes(value)
      ? arr.filter((v) => v !== value)
      : [...arr, value];
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-900">
          Filters
        </h3>
        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(resetFilters())}
            className="text-xs text-stone-500 hover:text-stone-900 transition-colors"
          >
            Reset
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="flex h-6 w-6 items-center justify-center rounded-full text-stone-500 hover:bg-stone-100 hover:text-stone-900 transition-colors"
              aria-label="Close filters"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-xs font-medium uppercase tracking-wider text-stone-500">
          Category
        </h4>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.category.includes(cat)}
                onChange={() => dispatch(setCategory(toggleArray(filters.category, cat)))}
                className="h-4 w-4 rounded border-stone-300 text-stone-900 focus:ring-stone-900"
              />
              <span className="text-sm text-stone-700">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-xs font-medium uppercase tracking-wider text-stone-500">
          Size
        </h4>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => dispatch(setSize(toggleArray(filters.size, size)))}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                filters.size.includes(size)
                  ? "border-stone-900 bg-stone-900 text-white"
                  : "border-stone-300 text-stone-600 hover:border-stone-900 hover:text-stone-900"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-xs font-medium uppercase tracking-wider text-stone-500">
          Color
        </h4>
        <div className="flex flex-wrap gap-2">
          {colors.map((color) => (
            <button
              key={color.name}
              onClick={() => dispatch(setColor(toggleArray(filters.color, color.name)))}
              className={`flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                filters.color.includes(color.name)
                  ? "border-stone-900 bg-stone-900 text-white"
                  : "border-stone-300 text-stone-600 hover:border-stone-900 hover:text-stone-900"
              }`}
            >
              <span
                className="h-3 w-3 rounded-full border border-stone-300"
                style={{ backgroundColor: color.hex }}
              />
              {color.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-xs font-medium uppercase tracking-wider text-stone-500">
          Price Range
        </h4>
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={filters.priceRange[0]}
            onChange={(e) =>
              dispatch(
                setPriceRange([Number(e.target.value), filters.priceRange[1]])
              )
            }
            className="w-full rounded-md border border-stone-300 px-3 py-1.5 text-sm text-stone-900 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
            placeholder={`${minPrice}`}
          />
          <span className="text-stone-400">-</span>
          <input
            type="number"
            value={filters.priceRange[1]}
            onChange={(e) =>
              dispatch(
                setPriceRange([filters.priceRange[0], Number(e.target.value)])
              )
            }
            className="w-full rounded-md border border-stone-300 px-3 py-1.5 text-sm text-stone-900 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
            placeholder={`${maxPrice}`}
          />
        </div>
      </div>
    </div>
  );
}
