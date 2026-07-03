"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setSort, selectFilters } from "@/store/slices/filtersSlice";
import type { FilterState } from "@/types";

const options: { value: FilterState["sort"]; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "popularity", label: "Popularity" },
];

export function SortDropdown() {
  const dispatch = useAppDispatch();
  const { sort } = useAppSelector(selectFilters);

  return (
    <select
      value={sort}
      onChange={(e) => dispatch(setSort(e.target.value as FilterState["sort"]))}
      className="rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
      aria-label="Sort products"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
