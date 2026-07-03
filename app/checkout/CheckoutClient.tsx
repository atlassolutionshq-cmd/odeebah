"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ShippingForm } from "@/components/checkout/ShippingForm";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { PaymentMethodSelector } from "@/components/checkout/PaymentMethodSelector";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { selectCartItems, clearCart } from "@/store/slices/cartSlice";
import {
  selectCheckout,
  submitOrderStart,
  submitOrderSuccess,
  submitOrderFailure,
  resetCheckout,
} from "@/store/slices/checkoutSlice";
import { selectCartSubtotal, selectCartTotal } from "@/store/slices/cartSlice";

export function CheckoutClient() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const total = useAppSelector(selectCartTotal);
  const { shipping, paymentMethod, isSubmitting } =
    useAppSelector(selectCheckout);

  async function handlePlaceOrder() {
    dispatch(submitOrderStart());
    try {
      const orderId = `ODB-${Date.now()}`;
      await new Promise((resolve) => setTimeout(resolve, 1000));
      dispatch(submitOrderSuccess(orderId));
      dispatch(clearCart());
      router.push(`/checkout/success?orderId=${orderId}`);
    } catch {
      dispatch(submitOrderFailure("Something went wrong. Please try again."));
    }
  }

  if (items.length === 0) {
    return (
      <div className="pt-24 pb-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl font-bold text-stone-900">Checkout</h1>
          <p className="mt-2 text-sm text-stone-500">Your cart is empty.</p>
          <Link
            href="/shop"
            className="mt-6 inline-flex rounded-md bg-stone-900 px-6 py-3 text-sm font-medium text-white hover:bg-stone-800 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-stone-900 sm:text-4xl mb-10">
          Checkout
        </h1>
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-8 lg:col-span-3">
            <ShippingForm />
            <PaymentMethodSelector />
          </div>
          <div className="lg:col-span-2">
            <div className="sticky top-24 rounded-lg border border-stone-200 p-6">
              <OrderSummary />
              <Button
                size="lg"
                className="mt-6 w-full"
                onClick={handlePlaceOrder}
                loading={isSubmitting}
                disabled={
                  !shipping.name ||
                  !shipping.phone ||
                  !shipping.address ||
                  !shipping.city
                }
              >
                Place Order
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
