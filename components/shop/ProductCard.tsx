"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Eye } from "lucide-react";
import { PriceTag } from "@/components/ui/PriceTag";
import { QuickViewModal } from "./QuickViewModal";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { toggleWishlist, selectIsWishlisted } from "@/store/slices/wishlistSlice";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

const statusTags: Record<string, { label: string; className: string }> = {
  new: {
    label: "New",
    className: "bg-ivory-50/90 text-ink-700",
  },
  sale: {
    label: "Sale",
    className: "bg-clay-500/90 text-ivory-50",
  },
  bestseller: {
    label: "Bestseller",
    className: "bg-ink-800/80 text-ivory-50",
  },
};

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const isWishlisted = useAppSelector(selectIsWishlisted(product.id));
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const tag = product.isNewArrival
    ? statusTags.new
    : product.compareAtPrice
    ? statusTags.sale
    : null;

  return (
    <>
      <div className="group relative flex flex-col">
        <Link
          href={`/shop/${product.slug}`}
          className="relative aspect-[3/4] overflow-hidden bg-ivory-200"
        >
          {!imageLoaded && (
            <div className="absolute inset-0 animate-shimmer" />
          )}
          <div
            className={`absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out group-hover:opacity-0 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${product.images[0]})` }}
          />
          {product.images[1] && (
            <div
              className="absolute inset-0 bg-cover bg-center opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-105"
              style={{ backgroundImage: `url(${product.images[1]})` }}
            />
          )}

          {tag && (
            <span
              className={`absolute top-3 left-3 rounded-sm px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] ${tag.className}`}
            >
              {tag.label}
            </span>
          )}

          {!product.inStock && (
            <div className="absolute inset-0 bg-ivory-50/80 flex items-center justify-center">
              <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-ink-500">
                Out of Stock
              </span>
            </div>
          )}

          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={(e) => {
                e.preventDefault();
                setQuickViewOpen(true);
              }}
              className="flex items-center gap-1.5 rounded-sm bg-ivory-50/90 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-800 hover:bg-ivory-50 transition-all translate-y-2 group-hover:translate-y-0 duration-300"
            >
              <Eye size={12} />
              Quick View
            </button>
          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
              dispatch(toggleWishlist(product.id));
            }}
            className={`absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full transition-all duration-200 ${
              isWishlisted
                ? "bg-clay-500/15 text-clay-500"
                : "bg-ivory-50/80 text-ink-400 opacity-0 group-hover:opacity-100 hover:bg-ivory-50"
            }`}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart size={12} fill={isWishlisted ? "currentColor" : "none"} />
          </button>
        </Link>

        <Link
          href={`/shop/${product.slug}`}
          className="mt-3 flex flex-col gap-0.5"
        >
          <p className="text-xs font-medium text-ink-800 leading-tight group-hover:text-clay-600 transition-colors">
            {product.name}
          </p>
          <PriceTag
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            className="text-xs"
          />
        </Link>
      </div>

      <QuickViewModal
        product={product}
        open={quickViewOpen}
        onClose={() => setQuickViewOpen(false)}
      />
    </>
  );
}
