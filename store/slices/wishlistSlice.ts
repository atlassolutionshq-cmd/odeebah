import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type WishlistState = {
  items: string[];
};

const initialState: WishlistState = {
  items: [],
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    toggleWishlist(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.items.includes(id)) {
        state.items = state.items.filter((i) => i !== id);
      } else {
        state.items.push(id);
      }
    },
    rehydrateWishlist(state, action: PayloadAction<string[]>) {
      state.items = action.payload;
    },
  },
});

export const { toggleWishlist, rehydrateWishlist } = wishlistSlice.actions;
export const selectWishlistItems = (state: { wishlist: WishlistState }) =>
  state.wishlist.items;
export const selectIsWishlisted =
  (id: string) => (state: { wishlist: WishlistState }) =>
    state.wishlist.items.includes(id);

export default wishlistSlice.reducer;
