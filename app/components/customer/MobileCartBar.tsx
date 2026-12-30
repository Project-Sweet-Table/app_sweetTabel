"use client";

import { ChevronRight, ShoppingBag } from "lucide-react";
import { formatRupiah } from "@/lib/customer-dummy";

interface MobileCartBarProps {
  totalItems: number;
  totalPrice: number;
  tableLabel?: string;
}

export function MobileCartBar({
  totalItems,
  totalPrice,
  tableLabel,
}: MobileCartBarProps) {
  if (totalItems <= 0) return null;

  const handleScrollToCart = () => {
    const target = document.getElementById("pesanan-meja");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 p-3 lg:hidden pointer-events-none">
      <button
        type="button"
        onClick={handleScrollToCart}
        className="pointer-events-auto w-full rounded-2xl bg-[#2C1A12] text-white px-4 py-3.5 shadow-xl border border-[#5A3720] flex items-center justify-between gap-3 hover:bg-[#3B2318] transition cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#472B1E] text-[#F3D5A5]">
            <ShoppingBag className="h-4 w-4" />
            <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C87D32] px-1 text-[10px] font-bold text-white">
              {totalItems}
            </span>
          </div>
          <div className="text-left min-w-0">
            <div className="text-xs font-bold leading-tight text-white">
              {totalItems} item • {formatRupiah(totalPrice)}
            </div>
            <div className="text-[11px] text-[#D7C3AE] truncate">
              {tableLabel ? tableLabel : "Lanjut ke keranjang & pilih meja"}
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 shrink-0 rounded-xl bg-[#C87D32] px-3 py-1.5 text-xs font-semibold text-white">
          <span>Checkout</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </span>
      </button>
    </div>
  );
}