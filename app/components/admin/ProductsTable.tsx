"use client";

import { useState } from "react";
import { Coffee, Edit3, Package, Star, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { AdminProduct } from "@/lib/admin-types";

interface ProductsTableProps {
  products: AdminProduct[];
  onEdit: (product: AdminProduct) => void;
  onDeleteRequest: (product: AdminProduct) => void;
}

function ProductThumbnail({
  src,
  alt,
  isPackage,
}: {
  src?: string;
  alt: string;
  isPackage?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E5DDD3] bg-[#FAF7F2] text-[#8B4E1B]">
        {isPackage ? (
          <Package className="h-5 w-5" />
        ) : (
          <Coffee className="h-5 w-5" />
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-12 w-12 shrink-0 rounded-xl border border-[#E5DDD3] object-cover bg-[#FAF7F2]"
    />
  );
}

export function ProductsTable({
  products,
  onEdit,
  onDeleteRequest,
}: ProductsTableProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#D8CBB8] bg-white px-6 py-12 text-center">
        <Coffee className="mx-auto h-8 w-8 text-[#C68B59]" />
        <p className="mt-3 text-sm font-semibold text-[#2C1A12]">
          Menu tidak ditemukan
        </p>
        <p className="mt-1 text-xs text-[#8C7B72]">
          Ubah kata kunci pencarian atau pilih kategori lain.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#E8DFD5] bg-white shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E8DFD5] bg-[#FAF7F2] text-xs text-[#6B5B53]">
              <th className="px-4 py-3 font-semibold">Menu</th>
              <th className="px-4 py-3 font-semibold">Kategori</th>
              <th className="px-4 py-3 font-semibold">Harga</th>
              <th className="px-4 py-3 font-semibold">Stok</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFE9E1]">
            {products.map((product) => {
              const isOutOfStock = product.stock <= 0;
              const isLowStock = product.stock > 0 && product.stock <= 5;
              const isAvailable = product.isAvailable !== false;

              return (
                <tr key={product.id} className="hover:bg-[#FAF7F2]/60">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <ProductThumbnail
                        src={product.imageUrl}
                        alt={product.name}
                        isPackage={product.isPackage}
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="truncate font-semibold text-[#2C1A12]">
                            {product.name}
                          </p>
                          {product.isSignature && (
                            <Star className="h-3.5 w-3.5 shrink-0 fill-amber-400 text-amber-500" />
                          )}
                        </div>
                        {product.description && (
                          <p className="max-w-xs truncate text-xs text-[#8C7B72]">
                            {product.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3">
                    <Badge
                      variant="outline"
                      className="border-[#E5DDD3] bg-[#FDFBF7] text-[11px] font-medium text-[#6B5B53]"
                    >
                      {product.category.replace("_", " ")}
                    </Badge>
                  </td>

                  <td className="px-4 py-3 font-semibold text-[#2C1A12]">
                    Rp {product.price.toLocaleString("id-ID")}
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#2C1A12]">
                        {product.stock}
                      </span>
                      {isOutOfStock && (
                        <Badge className="bg-red-100 text-[10px] text-red-700 hover:bg-red-100">
                          Habis
                        </Badge>
                      )}
                      {isLowStock && (
                        <Badge className="bg-amber-100 text-[10px] text-amber-800 hover:bg-amber-100">
                          Menipis
                        </Badge>
                      )}
                    </div>
                  </td>

                  <td className="px-4 py-3">
                    <Badge
                      className={
                        isAvailable && !isOutOfStock
                          ? "bg-emerald-100 text-[11px] text-emerald-800 hover:bg-emerald-100"
                          : "bg-stone-200 text-[11px] text-stone-700 hover:bg-stone-200"
                      }
                    >
                      {isAvailable && !isOutOfStock ? "Tersedia" : "Nonaktif"}
                    </Badge>
                  </td>

                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => onEdit(product)}
                        className="h-8 border-[#E5DDD3] px-2.5 text-xs text-[#2C1A12] hover:bg-[#F3ECE2]"
                      >
                        <Edit3 className="mr-1 h-3.5 w-3.5" />
                        Ubah
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => onDeleteRequest(product)}
                        className="h-8 border-red-200 px-2.5 text-xs text-red-600 hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}