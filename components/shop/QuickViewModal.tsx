"use client";

import { useState, useEffect } from "react";
import { X, Heart } from "lucide-react";
import { PriceTag } from "@/components/ui/PriceTag";
import { Button } from "@/components/ui/Button";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addItem } from "@/store/slices/cartSlice";
import { toggleWishlist, selectIsWishlisted } from "@/store/slices/wishlistSlice";
import { openCart } from "@/store/slices/uiSlice";
import type { Product } from "@/types";

interface QuickViewModalProps {
  product: Product;
  open: boolean;
  onClose: () => void;
}

export function QuickViewModal({ product, open, onClose }: QuickViewModalProps) {
  const dispatch = useAppDispatch();
  const isWishlisted = useAppSelector(selectIsWishlisted(product.id));
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "");
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || "");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  function handleAdd() {
    dispatch(
      addItem({
        productId: product.id,
        name: product.name,
        image: product.images[0],
        price: product.price,
        size: selectedSize,
        color: selectedColor,
        quantity,
      })
    );
    dispatch(openCart());
    onClose();
  }

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/40" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div
          className="relative w-full max-w-2xl bg-ivory-50 shadow-xl animate-fade-in-up"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view: ${product.name}`}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-ivory-50/90 text-ink-500 hover:text-ink-800 transition-colors"
            aria-label="Close"
          >
            <X size={16} />
          </button>
          <div className="grid sm:grid-cols-2">
            <div className="aspect-[3/4] bg-ivory-200">
              <div
                className="h-full w-full bg-cover bg-center"
                style={{ backgroundImage: `url(${product.images[0]})` }}
              />
            </div>
            <div className="flex flex-col gap-4 p-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-clay-500">
                {product.category}
              </p>
              <h3 className="font-serif text-xl font-semibold text-ink-800">
                {product.name}
              </h3>
              <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} />

              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.1em] text-ink-500 mb-2">
                  Size
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-all ${
                        selectedSize === size
                          ? "border-ink-800 bg-ink-800 text-ivory-50"
                          : "border-ink-800/15 text-ink-600 hover:border-ink-800/40"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.1em] text-ink-500 mb-2">
                  Color
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`flex items-center gap-2 rounded-sm border px-3 py-1.5 text-xs font-medium transition-all ${
                        selectedColor === color.name
                          ? "border-ink-800 bg-ink-50"
                          : "border-ink-800/15 text-ink-600 hover:border-ink-800/40"
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-ink-800/10"
                        style={{ backgroundColor: color.hex }}
                      />
                      {color.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <QuantityStepper value={quantity} onChange={setQuantity} />
                <Button size="sm" className="flex-1" onClick={handleAdd}>
                  Add to Cart
                </Button>
                <button
                  onClick={() => dispatch(toggleWishlist(product.id))}
                  className={`flex h-9 w-9 items-center justify-center rounded-sm border transition-all ${
                    isWishlisted
                      ? "border-clay-400 text-clay-500"
                      : "border-ink-800/15 text-ink-500 hover:border-ink-800/40"
                  }`}
                  aria-label="Toggle wishlist"
                >
                  <Heart size={14} fill={isWishlisted ? "currentColor" : "none"} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
