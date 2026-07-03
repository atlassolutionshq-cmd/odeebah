"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import {
  selectSearchOpen,
  closeSearch,
} from "@/store/slices/uiSlice";
import products from "@/lib/data/products";

export function SearchOverlay() {
  const dispatch = useAppDispatch();
  const open = useAppSelector(selectSearchOpen);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") dispatch(closeSearch());
    }
    if (open) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, dispatch]);

  const results = query
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-200 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => dispatch(closeSearch())}
      />
      <div
        className={`fixed top-0 left-0 right-0 z-50 bg-white shadow-xl transition-transform duration-200 ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="mx-auto max-w-2xl px-4 py-6">
          <div className="flex items-center gap-3 border-b border-stone-200 pb-3">
            <Search size={18} className="text-stone-400" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="flex-1 text-lg text-stone-900 placeholder:text-stone-400 focus:outline-none"
            />
            <button
              onClick={() => dispatch(closeSearch())}
              className="flex h-8 w-8 items-center justify-center rounded-full text-stone-500 hover:bg-stone-100 hover:text-stone-900 transition-colors"
              aria-label="Close search"
            >
              <X size={18} />
            </button>
          </div>
          {query && (
            <div className="mt-4 max-h-80 overflow-y-auto space-y-2">
              {results.length === 0 ? (
                <p className="text-sm text-stone-500 py-4 text-center">
                  No results found.
                </p>
              ) : (
                results.map((product) => (
                  <Link
                    key={product.id}
                    href={`/shop/${product.slug}`}
                    onClick={() => dispatch(closeSearch())}
                    className="flex items-center gap-3 rounded-md p-2 hover:bg-stone-50 transition-colors"
                  >
                    <div
                      className="h-12 w-10 flex-shrink-0 rounded bg-stone-100 bg-cover bg-center"
                      style={{ backgroundImage: `url(${product.images[0]})` }}
                    />
                    <div>
                      <p className="text-sm font-medium text-stone-900">
                        {product.name}
                      </p>
                      <p className="text-xs text-stone-500">
                        Rs. {product.price.toLocaleString("en-PK")}
                      </p>
                    </div>
                  </Link>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
