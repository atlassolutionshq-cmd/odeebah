"use client";

import { useRef, useEffect } from "react";
import { Provider } from "react-redux";
import { makeStore, AppStore } from "./store";
import { loadState, saveState } from "./localStorage";
import { rehydrateCart } from "./slices/cartSlice";
import { rehydrateWishlist } from "./slices/wishlistSlice";

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const storeRef = useRef<AppStore | null>(null);
  const initialized = useRef(false);

  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const preloaded = loadState();
    if (preloaded) {
      if (preloaded.cart && preloaded.cart.items && preloaded.cart.items.length > 0) {
        storeRef.current!.dispatch(rehydrateCart(preloaded.cart.items));
      }
      if (preloaded.wishlist && preloaded.wishlist.items && preloaded.wishlist.items.length > 0) {
        storeRef.current!.dispatch(
          rehydrateWishlist(preloaded.wishlist.items)
        );
      }
    }

    const unsubscribe = storeRef.current!.subscribe(() => {
      const state = storeRef.current!.getState();
      saveState({
        cart: state.cart,
        wishlist: state.wishlist,
      });
    });

    return unsubscribe;
  }, []);

  return <Provider store={storeRef.current}>{children}</Provider>;
}
