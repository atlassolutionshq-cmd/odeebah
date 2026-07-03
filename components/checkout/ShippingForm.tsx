"use client";

import { Input } from "@/components/ui/Input";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setShippingField, selectCheckout } from "@/store/slices/checkoutSlice";

export function ShippingForm() {
  const dispatch = useAppDispatch();
  const { shipping } = useAppSelector(selectCheckout);

  const fields: { label: string; field: keyof typeof shipping; type?: string }[] = [
    { label: "Full Name", field: "name" },
    { label: "Phone Number", field: "phone", type: "tel" },
    { label: "Address", field: "address" },
    { label: "City", field: "city" },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-stone-900">
        Shipping Details
      </h2>
      {fields.map((f) => (
        <Input
          key={f.field}
          label={f.label}
          id={f.field}
          type={f.type}
          value={shipping[f.field]}
          onChange={(e) =>
            dispatch(
              setShippingField({ field: f.field, value: e.target.value })
            )
          }
          required
        />
      ))}
    </div>
  );
}
