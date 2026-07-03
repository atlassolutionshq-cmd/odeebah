import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { FilterState } from "@/types";

const initialState: FilterState = {
  category: [],
  size: [],
  color: [],
  priceRange: [0, 99999],
  inStockOnly: false,
  sort: "newest",
  page: 1,
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setCategory(state, action: PayloadAction<string[]>) {
      state.category = action.payload;
      state.page = 1;
    },
    setSize(state, action: PayloadAction<string[]>) {
      state.size = action.payload;
      state.page = 1;
    },
    setColor(state, action: PayloadAction<string[]>) {
      state.color = action.payload;
      state.page = 1;
    },
    setPriceRange(state, action: PayloadAction<[number, number]>) {
      state.priceRange = action.payload;
      state.page = 1;
    },
    toggleInStock(state) {
      state.inStockOnly = !state.inStockOnly;
      state.page = 1;
    },
    setSort(state, action: PayloadAction<FilterState["sort"]>) {
      state.sort = action.payload;
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    setFiltersFromParams(state, action: PayloadAction<Partial<FilterState>>) {
      return { ...state, ...action.payload, page: 1 };
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const {
  setCategory,
  setSize,
  setColor,
  setPriceRange,
  toggleInStock,
  setSort,
  setPage,
  setFiltersFromParams,
  resetFilters,
} = filtersSlice.actions;

export const selectFilters = (state: { filters: FilterState }) => state.filters;

export default filtersSlice.reducer;
