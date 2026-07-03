"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setPaymentMethod,
  selectCheckout,
} from "@/store/slices/checkoutSlice";
import type { PaymentMethod } from "@/types";

const methods: {
  value: PaymentMethod;
  title: string;
  description: string;
}[] = [
  {
    value: "cod",
    title: "Cash on Delivery",
    description: "Pay when you receive your order.",
  },
  {
    value: "jazzcash",
    title: "JazzCash",
    description:
      "You'll receive payment instructions via WhatsApp after placing your order.",
  },
  {
    value: "easypaisa",
    title: "Easypaisa",
    description:
      "You'll receive payment instructions via WhatsApp after placing your order.",
  },
];

export function PaymentMethodSelector() {
  const dispatch = useAppDispatch();
  const { paymentMethod } = useAppSelector(selectCheckout);

  return (
    <div>
      <h2 className="text-sm font-semibold uppercase tracking-widest text-stone-900 mb-4">
        Payment Method
      </h2>
      <div className="space-y-3">
        {methods.map((method) => (
          <button
            key={method.value}
            type="button"
            onClick={() => dispatch(setPaymentMethod(method.value))}
            className={`w-full rounded-md border p-4 text-left transition-all ${
              paymentMethod === method.value
                ? "border-stone-900 bg-stone-50"
                : "border-stone-300 hover:border-stone-500"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                  paymentMethod === method.value
                    ? "border-stone-900"
                    : "border-stone-300"
                }`}
              >
                {paymentMethod === method.value && (
                  <div className="h-2.5 w-2.5 rounded-full bg-stone-900" />
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-stone-900">
                  {method.title}
                </p>
                <p className="text-xs text-stone-500 mt-0.5">
                  {method.description}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
