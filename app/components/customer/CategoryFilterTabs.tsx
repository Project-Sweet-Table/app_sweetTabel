"use client";

import { Search, X } from "lucide-react";
import {
  CATEGORY_LABELS,
  type ProductCategory,
} from "@/lib/customer-dummy";

export type CustomerFilterTab = "ALL" | ProductCategory;

const FILTER_TABS: CustomerFilterTab[] = [
  "ALL",
  "PACKAGE",
  "COFFEE",
  "NON_COFFEE",
  "PASTRY",
  "DESSERT",
];

interface CategoryFilterTabsProps {
  activeCategory: CustomerFilterTab;
  onCategoryChange: (category: CustomerFilterTab) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  totalResults?: number;
}

export function CategoryFilterTabs({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  totalResults,
}: CategoryFilterTabsProps) {
  return (
    <div className="space-y-3">
      {/* Baris atas: Filter Pills + Input Cari */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onCategoryChange(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                  isActive
                    ? "bg-[#2C1A12] text-white shadow-xs"
                    : "bg-white border border-[#E2D2C0] text-[#5C402D] hover:bg-[#F5ECE1]"
                }`}
              >
                {CATEGORY_LABELS[tab]}
              </button>
            );
          })}
        </div>

        {/* Kolom Pencarian Menu */}
        <div className="relative w-full md:w-64 shrink-0">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C7B72]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari kopi, roti, atau paket..."
            aria-label="Cari menu SweetTable"
            className="w-full rounded-full border border-[#E2D2C0] bg-white py-2 pl-9 pr-8 text-xs text-[#2C1810] placeholder:text-[#A49080] focus:outline-none focus:ring-2 focus:ring-[#C87D32]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Hapus pencarian"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#8C7B72] hover:bg-[#F5ECE1] hover:text-[#2C1810] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {typeof totalResults === "number" && (
        <p className="text-xs text-[#6B4F3B]">
          Menampilkan <strong className="text-[#2C1810]">{totalResults}</strong>{" "}
          pilihan menu segar hari ini
          {searchQuery.trim() && (
            <>
              {" "}
              untuk kata kunci{" "}
              <span className="font-semibold text-[#2C1810]">
                &ldquo;{searchQuery.trim()}&rdquo;
              </span>
            </>
          )}
        </p>
      )}
    </div>
  );
}