"use client";

import { CreditCard, QrCode, Smartphone } from "lucide-react";
import {
  PAYMENT_METHODS,
  type PaymentMethodId,
} from "@/lib/customer-dummy";

interface PaymentMethodSelectorProps {
  value: PaymentMethodId;
  onChange: (method: PaymentMethodId) => void;
}

export function PaymentMethodSelector({
  value,
  onChange,
}: PaymentMethodSelectorProps) {
  return (
    <div className="space-y-2">
      <span className="block text-xs font-semibold text-[#3B2314]">
        Metode Pembayaran Digital
      </span>

      <div className="space-y-2">
        {PAYMENT_METHODS.map((method) => {
          const isSelected = value === method.id;
          return (
            <label
              key={method.id}
              className={`flex items-start gap-2.5 rounded-xl border p-3 transition cursor-pointer ${
                isSelected
                  ? "border-[#C87D32] bg-[#FBF4EA]"
                  : "border-[#E6D8C7] bg-[#FFFDF9] hover:bg-[#F8F1E7]"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={method.id}
                checked={isSelected}
                onChange={() => onChange(method.id)}
                className="mt-0.5 accent-[#2C1A12]"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2C1810]">
                  {method.id === "QRIS" && (
                    <QrCode className="h-3.5 w-3.5 text-[#8B4E1B]" />
                  )}
                  {method.id === "EWALLET" && (
                    <Smartphone className="h-3.5 w-3.5 text-[#8B4E1B]" />
                  )}
                  {method.id === "VIRTUAL_ACCOUNT" && (
                    <CreditCard className="h-3.5 w-3.5 text-[#8B4E1B]" />
                  )}
                  <span>{method.label}</span>
                </div>
                <p className="mt-0.5 text-[11px] text-[#7D614D]">
                  {method.description}
                </p>
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
}