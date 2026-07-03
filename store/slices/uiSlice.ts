import { createSlice } from "@reduxjs/toolkit";

type UiState = {
  cartOpen: boolean;
  searchOpen: boolean;
  mobileNavOpen: boolean;
  filterOpen: boolean;
  announcementDismissed: boolean;
};

const initialState: UiState = {
  cartOpen: false,
  searchOpen: false,
  mobileNavOpen: false,
  filterOpen: false,
  announcementDismissed: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openCart(state) {
      state.cartOpen = true;
    },
    closeCart(state) {
      state.cartOpen = false;
    },
    toggleCart(state) {
      state.cartOpen = !state.cartOpen;
    },
    openSearch(state) {
      state.searchOpen = true;
    },
    closeSearch(state) {
      state.searchOpen = false;
    },
    toggleMobileNav(state) {
      state.mobileNavOpen = !state.mobileNavOpen;
    },
    closeMobileNav(state) {
      state.mobileNavOpen = false;
    },
    openFilter(state) {
      state.filterOpen = true;
    },
    closeFilter(state) {
      state.filterOpen = false;
    },
    toggleFilter(state) {
      state.filterOpen = !state.filterOpen;
    },
    dismissAnnouncement(state) {
      state.announcementDismissed = true;
    },
  },
});

export const {
  openCart,
  closeCart,
  toggleCart,
  openSearch,
  closeSearch,
  toggleMobileNav,
  closeMobileNav,
  openFilter,
  closeFilter,
  toggleFilter,
  dismissAnnouncement,
} = uiSlice.actions;

export const selectCartOpen = (state: { ui: UiState }) => state.ui.cartOpen;
export const selectSearchOpen = (state: { ui: UiState }) => state.ui.searchOpen;
export const selectMobileNavOpen = (state: { ui: UiState }) =>
  state.ui.mobileNavOpen;
export const selectFilterOpen = (state: { ui: UiState }) => state.ui.filterOpen;
export const selectAnnouncementDismissed = (state: { ui: UiState }) => state.ui.announcementDismissed;

export default uiSlice.reducer;
