"use client";

import { X } from "lucide-react";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { PriceTag } from "@/components/ui/PriceTag";
import { useAppDispatch } from "@/store/hooks";
import { removeItem, updateQuantity } from "@/store/slices/cartSlice";
import type { CartItem } from "@/types";

interface CartLineItemProps {
  item: CartItem;
}

export function CartLineItem({ item }: CartLineItemProps) {
  const dispatch = useAppDispatch();

  return (
    <div className="flex gap-4">
      <div className="h-20 w-16 flex-shrink-0 rounded-md bg-stone-100 overflow-hidden">
        <div
          className="h-full w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${item.image})` }}
        />
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-stone-900">{item.name}</p>
            <p className="text-xs text-stone-500">
              {item.size} / {item.color}
            </p>
          </div>
          <button
            onClick={() =>
              dispatch(
                removeItem({
                  productId: item.productId,
                  size: item.size,
                  color: item.color,
                })
              )
            }
            className="text-stone-400 hover:text-stone-900 transition-colors"
            aria-label={`Remove ${item.name}`}
          >
            <X size={14} />
          </button>
        </div>
        <div className="flex items-center justify-between mt-1">
          <QuantityStepper
            value={item.quantity}
            onChange={(qty) =>
              dispatch(
                updateQuantity({
                  productId: item.productId,
                  size: item.size,
                  color: item.color,
                  quantity: qty,
                })
              )
            }
          />
          <PriceTag price={item.price * item.quantity} />
        </div>
      </div>
    </div>
  );
}
