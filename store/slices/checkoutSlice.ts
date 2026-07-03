import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { PaymentMethod } from "@/types";

type CheckoutState = {
  shipping: {
    name: string;
    phone: string;
    address: string;
    city: string;
  };
  paymentMethod: PaymentMethod;
  isSubmitting: boolean;
  orderId: string | null;
  error: string | null;
};

const initialState: CheckoutState = {
  shipping: { name: "", phone: "", address: "", city: "" },
  paymentMethod: "cod",
  isSubmitting: false,
  orderId: null,
  error: null,
};

const checkoutSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    setShippingField(
      state,
      action: PayloadAction<{ field: keyof CheckoutState["shipping"]; value: string }>
    ) {
      state.shipping[action.payload.field] = action.payload.value;
    },
    setPaymentMethod(state, action: PayloadAction<PaymentMethod>) {
      state.paymentMethod = action.payload;
    },
    submitOrderStart(state) {
      state.isSubmitting = true;
      state.error = null;
    },
    submitOrderSuccess(state, action: PayloadAction<string>) {
      state.isSubmitting = false;
      state.orderId = action.payload;
    },
    submitOrderFailure(state, action: PayloadAction<string>) {
      state.isSubmitting = false;
      state.error = action.payload;
    },
    resetCheckout() {
      return initialState;
    },
  },
});

export const {
  setShippingField,
  setPaymentMethod,
  submitOrderStart,
  submitOrderSuccess,
  submitOrderFailure,
  resetCheckout,
} = checkoutSlice.actions;

export const selectCheckout = (state: { checkout: CheckoutState }) =>
  state.checkout;

export default checkoutSlice.reducer;
