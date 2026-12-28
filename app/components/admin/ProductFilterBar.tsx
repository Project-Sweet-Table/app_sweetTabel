"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export type ProductCategoryFilter =
  | "ALL"
  | "PACKAGE"
  | "COFFEE"
  | "NON_COFFEE"
  | "PASTRY"
  | "DESSERT";

const CATEGORIES: { value: ProductCategoryFilter; label: string }[] = [
  { value: "ALL", label: "Semua Menu" },
  { value: "PACKAGE", label: "Paket Hemat" },
  { value: "COFFEE", label: "Coffee" },
  { value: "NON_COFFEE", label: "Non-Coffee" },
  { value: "PASTRY", label: "Pastry" },
  { value: "DESSERT", label: "Dessert" },
];

interface ProductFilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: ProductCategoryFilter;
  onCategoryChange: (category: ProductCategoryFilter) => void;
}

export function ProductFilterBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}: ProductFilterBarProps) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      {/* Filter Kategori */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.value;
          return (
            <button
              key={cat.value}
              type="button"
              onClick={() => onCategoryChange(cat.value)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                isActive
                  ? "bg-[#2C1A12] text-white shadow-sm"
                  : "bg-white text-[#6B5B53] border border-[#E5DDD3] hover:bg-[#FAF7F2] hover:text-[#2C1A12]"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Kolom Pencarian */}
      <div className="relative w-full lg:w-72">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C7B72]" />
        <Input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari nama roti atau kopi..."
          className="pl-9 bg-white border-[#E5DDD3] focus-visible:ring-[#C68B59]"
        />
      </div>
    </div>
  );
}