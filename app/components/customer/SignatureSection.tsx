"use client";

import { Sparkles } from "lucide-react";
import { ProductCard } from "@/components/customer/ProductCard";
import { SignatureSkeleton } from "@/components/customer/MenuSkeleton";
import type { Product } from "@/lib/customer-dummy";

interface SignatureSectionProps {
  products: Product[];
  cart: Record<string, number>;
  isLoading?: boolean;
  onAdd: (product: Product) => void;
  onDecrease: (productId: number | string) => void;
  onIncrease: (product: Product) => void;
}

export function SignatureSection({
  products,
  cart,
  isLoading = false,
  onAdd,
  onDecrease,
  onIncrease,
}: SignatureSectionProps) {
  if (!isLoading && products.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-[#2C1A12] text-[#F3D5A5] flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#2C1810]">
            SweetTable Signature
          </h2>
          <p className="text-xs text-[#6B4F3B]">
            3 menu andalan paling dicari di SweetTable
          </p>
        </div>
      </div>

      {isLoading ? (
        <SignatureSkeleton />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {products.map((item) => (
            <ProductCard
              key={String(item.id)}
              product={item}
              qty={cart[String(item.id)] ?? 0}
              variant="signature"
              onAdd={onAdd}
              onDecrease={onDecrease}
              onIncrease={onIncrease}
            />
          ))}
        </div>
      )}
    </section>
  );
}