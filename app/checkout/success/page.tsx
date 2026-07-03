import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutSuccessClient } from "./CheckoutSuccessClient";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: "Your Odeebah order has been placed successfully.",
};

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <div className="pt-24 pb-20 flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-stone-300 border-t-stone-900" />
      </div>
    }>
      <CheckoutSuccessClient />
    </Suspense>
  );
}
