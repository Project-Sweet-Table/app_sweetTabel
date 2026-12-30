"use client";

import { Tag } from "lucide-react";
import { ProductCard } from "@/components/customer/ProductCard";
import { PackageSkeleton } from "@/components/customer/MenuSkeleton";
import type { Product } from "@/lib/customer-dummy";

interface PackageSectionProps {
  products: Product[];
  cart: Record<string, number>;
  isLoading?: boolean;
  onAdd: (product: Product) => void;
  onDecrease: (productId: number | string) => void;
  onIncrease: (product: Product) => void;
}

export function PackageSection({
  products,
  cart,
  isLoading = false,
  onAdd,
  onDecrease,
  onIncrease,
}: PackageSectionProps) {
  if (!isLoading && products.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-[#F5E6D3] text-[#8B4E1B] flex items-center justify-center shrink-0">
          <Tag className="w-4 h-4" />
        </div>
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#2C1810]">
            Paket Hemat &amp; Bundling
          </h2>
          <p className="text-xs text-[#6B4F3B]">
            Kombinasi kopi &amp; pastry favorit dengan harga lebih hemat
          </p>
        </div>
      </div>

      {isLoading ? (
        <PackageSkeleton />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {products.map((item) => (
            <ProductCard
              key={String(item.id)}
              product={item}
              qty={cart[String(item.id)] ?? 0}
              variant="package"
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