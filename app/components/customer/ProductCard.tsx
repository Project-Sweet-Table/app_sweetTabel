"use client";

import { Minus, Plus } from "lucide-react";
import {
  CATEGORY_LABELS,
  FALLBACK_FOOD_IMAGE,
  formatRupiah,
  type Product,
} from "@/lib/customer-dummy";

interface ProductCardProps {
  product: Product;
  qty: number;
  variant?: "package" | "signature" | "catalog";
  onAdd: (product: Product) => void;
  onDecrease: (productId: number | string) => void;
  onIncrease: (product: Product) => void;
}

function MenuImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src || FALLBACK_FOOD_IMAGE}
      alt={alt}
      loading="lazy"
      onError={(e) => {
        if (e.currentTarget.src !== FALLBACK_FOOD_IMAGE) {
          e.currentTarget.src = FALLBACK_FOOD_IMAGE;
        }
      }}
      className={className}
    />
  );
}

function ActionControl({
  qty,
  isOutOfStock,
  isMaxStock,
  onAdd,
  onDecrease,
  onIncrease,
}: {
  qty: number;
  isOutOfStock: boolean;
  isMaxStock: boolean;
  onAdd: () => void;
  onDecrease: () => void;
  onIncrease: () => void;
}) {
  if (isOutOfStock) {
    return (
      <span className="inline-flex items-center justify-center rounded-xl bg-[#EFE5D8] px-3 py-2 text-[11px] font-semibold text-[#8C7B72]">
        Habis
      </span>
    );
  }

  if (qty <= 0) {
    return (
      <button
        type="button"
        onClick={onAdd}
        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2C1A12] text-white text-xs font-semibold hover:bg-[#472B1E] transition cursor-pointer"
      >
        <Plus className="w-3.5 h-3.5" />
        <span>Tambah</span>
      </button>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 rounded-xl bg-[#F5ECE1] border border-[#DFCBB5] px-2 py-1">
      <button
        type="button"
        onClick={onDecrease}
        aria-label="Kurangi jumlah"
        className="w-6 h-6 rounded-lg bg-white text-[#2C1A12] border border-[#DFCBB5] flex items-center justify-center hover:bg-[#EFE2D2] transition cursor-pointer"
      >
        <Minus className="w-3 h-3" />
      </button>
      <span className="min-w-4 text-center text-xs font-bold text-[#2C1A12]">
        {qty}
      </span>
      <button
        type="button"
        disabled={isMaxStock}
        onClick={onIncrease}
        aria-label="Tambah jumlah"
        className="w-6 h-6 rounded-lg bg-[#2C1A12] text-white flex items-center justify-center hover:bg-[#472B1E] disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
      >
        <Plus className="w-3 h-3" />
      </button>
    </div>
  );
}

export function ProductCard({
  product,
  qty,
  variant = "catalog",
  onAdd,
  onDecrease,
  onIncrease,
}: ProductCardProps) {
  const isOutOfStock = !product.isAvailable || product.stock <= 0;
  const isMaxStock = qty >= product.stock;

  if (variant === "package" || variant === "signature") {
    const isPackage = variant === "package";
    return (
      <article
        className={`rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition flex flex-col ${
          isPackage
            ? "bg-white border border-[#E7D8C7]"
            : "bg-[#FFFDF9] border border-[#E5D3BF]"
        }`}
      >
        <div
          className={`relative bg-[#EFE5D8] overflow-hidden ${
            isPackage ? "h-40" : "h-44"
          }`}
        >
          <MenuImage
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover ${
              isOutOfStock ? "grayscale opacity-60" : ""
            }`}
          />
          {isPackage && product.badge ? (
            <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#C87D32] text-white text-[11px] font-semibold shadow-xs">
              {product.badge}
            </span>
          ) : (
            !isPackage && (
              <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#2C1A12]/90 text-[#F3D5A5] text-[11px] font-semibold">
                Signature
              </span>
            )
          )}
        </div>

        <div className="p-4 flex-1 flex flex-col justify-between gap-3">
          <div>
            <h3 className="font-semibold text-sm text-[#2C1810] line-clamp-2">
              {product.name}
            </h3>
            <p className="text-xs text-[#6B4F3B] mt-1 line-clamp-2">
              {product.description}
            </p>
            {product.stock > 0 && product.stock <= 5 && (
              <p className="text-[10px] font-semibold text-amber-700 mt-1.5">
                Tersisa {product.stock} porsi
              </p>
            )}
          </div>

          <div className="flex items-end justify-between gap-2 pt-2 border-t border-[#F3EAE0]">
            <div>
              {product.originalPrice && (
                <div className="text-[11px] text-[#9A806D] line-through">
                  {formatRupiah(product.originalPrice)}
                </div>
              )}
              <div className="text-sm font-bold text-[#2C1A12]">
                {formatRupiah(product.price)}
              </div>
            </div>
            <ActionControl
              qty={qty}
              isOutOfStock={isOutOfStock}
              isMaxStock={isMaxStock}
              onAdd={() => onAdd(product)}
              onDecrease={() => onDecrease(product.id)}
              onIncrease={() => onIncrease(product)}
            />
          </div>
        </div>
      </article>
    );
  }

  // Variant default: "catalog"
  return (
    <article className="rounded-2xl bg-white border border-[#E7D8C7] p-3 flex gap-3.5 shadow-xs hover:shadow-md transition">
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-xl overflow-hidden bg-[#EFE5D8]">
        <MenuImage
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover ${
            isOutOfStock ? "grayscale opacity-60" : ""
          }`}
        />
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-sm text-[#2C1810] leading-snug line-clamp-2">
              {product.name}
            </h3>
            <span className="shrink-0 text-[10px] px-2 py-0.5 rounded-full bg-[#F5ECE1] text-[#6B4F3B] font-medium">
              {CATEGORY_LABELS[product.category]}
            </span>
          </div>
          <p className="text-xs text-[#6B4F3B] mt-1 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div>
            {product.originalPrice && (
              <span className="text-[11px] text-[#9A806D] line-through mr-1.5">
                {formatRupiah(product.originalPrice)}
              </span>
            )}
            <span className="text-sm font-bold text-[#2C1A12]">
              {formatRupiah(product.price)}
            </span>
          </div>
          <ActionControl
            qty={qty}
            isOutOfStock={isOutOfStock}
            isMaxStock={isMaxStock}
            onAdd={() => onAdd(product)}
            onDecrease={() => onDecrease(product.id)}
            onIncrease={() => onIncrease(product)}
          />
        </div>
      </div>
    </article>
  );
}