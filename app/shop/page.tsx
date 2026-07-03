import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopClient } from "./ShopClient";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse Odeebah's full collection of women's clothing — kurtis, suits, dresses, and more.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="pt-24 pb-20 flex items-center justify-center min-h-screen">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-stone-300 border-t-stone-900" />
      </div>
    }>
      <ShopClient />
    </Suspense>
  );
}
