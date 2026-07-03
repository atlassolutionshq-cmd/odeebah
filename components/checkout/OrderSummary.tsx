"use client";

import { useAppSelector } from "@/store/hooks";
import {
  selectCartItems,
  selectCartSubtotal,
  selectCartTotal,
} from "@/store/slices/cartSlice";
import { formatPrice } from "@/lib/formatPrice";
import { SHIPPING_FEE, FREE_SHIPPING_THRESHOLD } from "@/lib/constants";

export function OrderSummary() {
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const total = useAppSelector(selectCartTotal);

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

  return (
    <div>
      <h2 className="text-sm font-semibold uppercase tracking-widest text-stone-900 mb-4">
        Order Summary
      </h2>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={`${item.productId}-${item.size}-${item.color}`} className="flex justify-between text-sm">
            <span className="text-stone-600 truncate max-w-[200px]">
              {item.name} ({item.size}, {item.color}) &times; {item.quantity}
            </span>
            <span className="text-stone-900 font-medium">
              {formatPrice(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 border-t border-stone-200 pt-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-stone-500">Subtotal</span>
          <span className="text-stone-900">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-stone-500">Shipping</span>
          <span className="text-stone-900">
            {shipping === 0 ? "Free" : formatPrice(shipping)}
          </span>
        </div>
        <div className="flex justify-between border-t border-stone-200 pt-2 font-semibold">
          <span className="text-stone-900">Total</span>
          <span className="text-stone-900">{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  );
}
