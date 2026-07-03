import { configureStore } from "@reduxjs/toolkit";
import {
  cartReducer,
  wishlistReducer,
  uiReducer,
  filtersReducer,
  checkoutReducer,
} from "./slices";

export const makeStore = () =>
  configureStore({
    reducer: {
      cart: cartReducer,
      wishlist: wishlistReducer,
      ui: uiReducer,
      filters: filtersReducer,
      checkout: checkoutReducer,
    },
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
