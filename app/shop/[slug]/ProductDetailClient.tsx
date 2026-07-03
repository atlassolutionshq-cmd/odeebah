"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { PriceTag } from "@/components/ui/PriceTag";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Accordion } from "@/components/ui/Accordion";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addItem } from "@/store/slices/cartSlice";
import { toggleWishlist, selectIsWishlisted } from "@/store/slices/wishlistSlice";
import { openCart } from "@/store/slices/uiSlice";
import type { Product } from "@/types";
import productsData from "@/lib/data/products";

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const dispatch = useAppDispatch();
  const isWishlisted = useAppSelector(selectIsWishlisted(product.id));
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "");
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || "");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);

  const relatedProducts = productsData
    .filter(
      (p) =>
        p.category === product.category &&
        p.id !== product.id &&
        p.inStock
    )
    .slice(0, 4);

  function handleAddToCart() {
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
    setAdded(true);
    setTimeout(() => {
      dispatch(openCart());
      setAdded(false);
    }, 300);
  }

  const accordionItems = [
    {
      title: "Description",
      content: <p className="leading-relaxed">{product.description}</p>,
    },
    {
      title: "Details & Care",
      content: (
        <ul className="space-y-1 list-disc list-inside text-sm text-stone-600">
          <li>Premium quality fabric</li>
          <li>Professional dry clean recommended</li>
          <li>Color may vary slightly from photos</li>
        </ul>
      ),
    },
    {
      title: "Shipping & Returns",
      content: (
        <div className="text-sm text-stone-600 space-y-1">
          <p>Free shipping on orders over Rs. 5,000</p>
          <p>Estimated delivery: 3-5 business days</p>
          <p>Easy returns within 7 days of delivery</p>
        </div>
      ),
    },
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/shop"
          className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-stone-500 hover:text-stone-900 transition-colors mb-6"
        >
          <ChevronLeft size={14} />
          Back to Shop
        </Link>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-stone-100">
              <div
                className="absolute inset-0 bg-cover bg-center transition-all duration-500"
                style={{
                  backgroundImage: `url(${product.images[activeImage]})`,
                }}
              />
              {product.isNewArrival && (
                <Badge variant="new" className="absolute top-4 left-4">
                  New
                </Badge>
              )}
              <button
                onClick={() => dispatch(toggleWishlist(product.id))}
                className={`absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm transition-colors hover:bg-white ${
                  isWishlisted ? "text-red-500" : "text-stone-500"
                }`}
                aria-label={
                  isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
              >
                <Heart
                  size={16}
                  fill={isWishlisted ? "currentColor" : "none"}
                />
              </button>
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`h-20 w-16 flex-shrink-0 overflow-hidden rounded-md bg-stone-100 border-2 transition-colors ${
                      i === activeImage
                        ? "border-stone-900"
                        : "border-transparent"
                    }`}
                  >
                    <div
                      className="h-full w-full bg-cover bg-center"
                      style={{ backgroundImage: `url(${img})` }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-stone-500">
                {product.category}
              </p>
              <h1 className="mt-1 text-2xl font-bold text-stone-900 sm:text-3xl">
                {product.name}
              </h1>
              <div className="mt-3">
                <PriceTag
                  price={product.price}
                  compareAtPrice={product.compareAtPrice}
                  className="text-xl"
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-stone-500 mb-3">
                Size
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-md border px-4 py-2 text-sm font-medium transition-all ${
                      selectedSize === size
                        ? "border-stone-900 bg-stone-900 text-white"
                        : "border-stone-300 text-stone-600 hover:border-stone-900 hover:text-stone-900"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-stone-500 mb-3">
                Color
              </p>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition-all ${
                      selectedColor === color.name
                        ? "border-stone-900 bg-stone-50"
                        : "border-stone-300 text-stone-600 hover:border-stone-900"
                    }`}
                  >
                    <span
                      className="h-4 w-4 rounded-full border border-stone-300"
                      style={{ backgroundColor: color.hex }}
                    />
                    {color.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-stone-500 mb-3">
                Quantity
              </p>
              <QuantityStepper value={quantity} onChange={setQuantity} />
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                {product.inStock
                  ? added
                    ? "Added!"
                    : "Add to Cart"
                  : "Out of Stock"}
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => dispatch(toggleWishlist(product.id))}
                aria-label={
                  isWishlisted
                    ? "Remove from wishlist"
                    : "Add to wishlist"
                }
              >
                <Heart
                  size={18}
                  fill={isWishlisted ? "currentColor" : "none"}
                />
              </Button>
            </div>

            <Accordion items={accordionItems} className="mt-4" />
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <h2 className="text-xl font-bold text-stone-900 mb-6">
              You May Also Like
            </h2>
            <ProductGrid products={relatedProducts} />
          </section>
        )}
      </div>
    </div>
  );
}
