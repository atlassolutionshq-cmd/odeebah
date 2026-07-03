"use client";

import Link from "next/link";
import { Drawer } from "@/components/ui/Drawer";
import { PriceTag } from "@/components/ui/PriceTag";
import { CartLineItem } from "./CartLineItem";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import {
  selectCartItems,
  selectCartSubtotal,
  selectCartTotal,
} from "@/store/slices/cartSlice";
import {
  selectCartOpen,
  closeCart,
} from "@/store/slices/uiSlice";
import { formatPrice } from "@/lib/formatPrice";
import { SHIPPING_FEE, FREE_SHIPPING_THRESHOLD } from "@/lib/constants";

export function CartDrawer() {
  const dispatch = useAppDispatch();
  const open = useAppSelector(selectCartOpen);
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const total = useAppSelector(selectCartTotal);

  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;

  return (
    <Drawer open={open} onClose={() => dispatch(closeCart())} title="Shopping Bag">
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center px-5">
          <p className="text-sm text-stone-500">Your bag is empty.</p>
          <Link
            href="/shop"
            onClick={() => dispatch(closeCart())}
            className="mt-4 inline-flex items-center justify-center rounded-md border border-stone-300 bg-transparent px-5 py-2.5 text-sm font-medium text-stone-900 hover:border-stone-900 hover:bg-stone-50 transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col h-full">
          {remaining > 0 && (
            <div className="mx-5 mt-4 rounded-md bg-stone-50 px-4 py-3 text-xs text-stone-600">
              {formatPrice(remaining)} away from free shipping
            </div>
          )}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {items.map((item) => (
              <CartLineItem key={`${item.productId}-${item.size}-${item.color}`} item={item} />
            ))}
          </div>
          <div className="border-t border-stone-200 px-5 py-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-stone-500">Subtotal</span>
              <span className="font-medium text-stone-900">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-stone-500">Shipping</span>
              <span className="font-medium text-stone-900">
                {subtotal >= FREE_SHIPPING_THRESHOLD ? "Free" : formatPrice(SHIPPING_FEE)}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-stone-200 pt-3 text-sm">
              <span className="font-semibold text-stone-900">Total</span>
              <span className="font-semibold text-stone-900">{formatPrice(total)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={() => dispatch(closeCart())}
              className="block w-full rounded-md bg-stone-900 px-5 py-3 text-sm font-medium text-white text-center hover:bg-stone-800 transition-colors"
            >
              Checkout
            </Link>
          </div>
        </div>
      )}
    </Drawer>
  );
}
