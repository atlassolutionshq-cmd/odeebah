"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export function CheckoutSuccessClient() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") || "";

  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-lg px-4 sm:px-6 lg:px-8 text-center">
        <CheckCircle size={48} className="mx-auto text-emerald-600" />
        <h1 className="mt-4 text-2xl font-bold text-stone-900 sm:text-3xl">
          Order Confirmed!
        </h1>
        <p className="mt-2 text-sm text-stone-500">
          Thank you for your order. You will receive a confirmation
          shortly.
        </p>
        {orderId && (
          <p className="mt-4 text-xs text-stone-400">
            Order ID: <span className="font-mono text-stone-600">{orderId}</span>
          </p>
        )}
        <Link
          href="/shop"
          className="mt-8 inline-flex rounded-md bg-stone-900 px-6 py-3 text-sm font-medium text-white hover:bg-stone-800 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
