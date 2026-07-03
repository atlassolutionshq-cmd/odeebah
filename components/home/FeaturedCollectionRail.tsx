"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/shop/ProductCard";
import products from "@/lib/data/products";

export function FeaturedCollectionRail() {
  const railRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const bestsellers = products.filter((p) => !p.isNewArrival).slice(0, 8);

  function scroll(amount: number) {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: amount, behavior: "smooth" });
  }

  function handleScroll() {
    if (!railRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = railRef.current;
    setAtStart(scrollLeft < 10);
    setAtEnd(scrollLeft + clientWidth >= scrollWidth - 10);
  }

  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-clay-500">
              Editor&apos;s Pick
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-ink-800 sm:text-3xl">
              Bestsellers
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll(-340)}
              disabled={atStart}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-800/15 text-ink-600 hover:border-ink-800/40 hover:text-ink-800 disabled:opacity-30 disabled:pointer-events-none transition-all"
              aria-label="Scroll left"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => scroll(340)}
              disabled={atEnd}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-800/15 text-ink-600 hover:border-ink-800/40 hover:text-ink-800 disabled:opacity-30 disabled:pointer-events-none transition-all"
              aria-label="Scroll right"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
        <div
          ref={railRef}
          onScroll={handleScroll}
          className="flex gap-5 overflow-x-auto scrollbar-none pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory"
        >
          {bestsellers.map((product) => (
            <div
              key={product.id}
              className="min-w-[220px] w-[220px] flex-shrink-0 snap-start sm:min-w-[250px] sm:w-[250px]"
            >
              <ProductCard product={product} />
            </div>
          ))}
          <div className="min-w-[220px] w-[220px] flex-shrink-0 flex items-center justify-center sm:min-w-[250px] sm:w-[250px]">
            <Link
              href="/shop"
              className="flex flex-col items-center gap-2 text-center text-ink-400 hover:text-ink-800 transition-colors"
            >
              <span className="text-2xl font-serif">View All</span>
              <span className="text-[10px] uppercase tracking-[0.15em]">
                &rarr;
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
