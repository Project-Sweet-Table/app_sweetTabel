"use client";

import { Pencil, Trash2, Sparkles, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { AdminProduct } from "@/lib/admin-types";

interface ProductsTableProps {
  products: AdminProduct[];
  onEdit: (product: AdminProduct) => void;
  onDelete: (product: AdminProduct) => void;
}

const CATEGORY_LABEL: Record<string, string> = {
  PACKAGE: "Paket Hemat",
  COFFEE: "Coffee",
  NON_COFFEE: "Non-Coffee",
  PASTRY: "Pastry",
  DESSERT: "Dessert",
};

const formatRupiah = (amount: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);

export function ProductsTable({
  products,
  onEdit,
  onDelete,
}: ProductsTableProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-[#E8DFD5] bg-white p-10 text-center shadow-sm">
        <p className="text-sm font-semibold text-[#2C1A12]">
          Menu tidak ditemukan
        </p>
        <p className="mt-1 text-xs text-[#8C7B72]">
          Coba ubah kata kunci pencarian atau pilih kategori lain.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#E8DFD5] bg-white shadow-sm">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#FAF7F2] hover:bg-[#FAF7F2] border-b border-[#E8DFD5]">
              <TableHead className="font-semibold text-[#6B5B53]">
                Nama Menu
              </TableHead>
              <TableHead className="font-semibold text-[#6B5B53]">
                Kategori
              </TableHead>
              <TableHead className="font-semibold text-[#6B5B53]">
                Harga
              </TableHead>
              <TableHead className="font-semibold text-[#6B5B53]">
                Stok
              </TableHead>
              <TableHead className="font-semibold text-[#6B5B53]">
                Status & Label
              </TableHead>
              <TableHead className="text-right font-semibold text-[#6B5B53]">
                Aksi
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {products.map((product) => {
              const isOutOfStock = product.stock <= 0;
              return (
                <TableRow
                  key={product.id}
                  className="border-b border-[#EFE9E1] hover:bg-[#FAF7F2]/60"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-[#F3ECE2] border border-[#E8DFD5]">
                        {product.imageUrl ? (
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[10px] font-medium text-[#8C7B72]">
                            Foto
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-[#2C1A12] truncate">
                          {product.name}
                        </p>
                        {product.description && (
                          <p className="text-xs text-[#8C7B72] line-clamp-1">
                            {product.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant="outline"
                      className="border-[#E5DDD3] bg-[#FAF7F2] text-[#5C3D28]"
                    >
                      {CATEGORY_LABEL[product.category] ?? product.category}
                    </Badge>
                  </TableCell>

                  <TableCell className="font-semibold text-[#2C1A12] whitespace-nowrap">
                    {formatRupiah(product.price)}
                  </TableCell>

                  <TableCell className="whitespace-nowrap">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        isOutOfStock
                          ? "bg-red-100 text-red-700"
                          : product.stock <= 5
                          ? "bg-amber-100 text-amber-800"
                          : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {isOutOfStock ? "Habis" : `${product.stock} porsi`}
                    </span>
                  </TableCell>

                  <TableCell>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {product.isSignature && (
                        <Badge className="bg-amber-100 text-amber-900 hover:bg-amber-100 border border-amber-200 gap-1">
                          <Sparkles className="h-3 w-3" />
                          Signature
                        </Badge>
                      )}
                      {product.isPackage && (
                        <Badge className="bg-[#2C1A12]/10 text-[#2C1A12] hover:bg-[#2C1A12]/10 gap-1">
                          <Package className="h-3 w-3" />
                          Paket
                        </Badge>
                      )}
                      {!product.isAvailable && (
                        <Badge variant="outline" className="text-red-700 border-red-200 bg-red-50">
                          Nonaktif
                        </Badge>
                      )}
                    </div>
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => onEdit(product)}
                        className="h-8 border-[#E5DDD3] text-[#2C1A12] hover:bg-[#FAF7F2]"
                      >
                        <Pencil className="h-3.5 w-3.5 mr-1" />
                        Edit
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => onDelete(product)}
                        className="h-8 border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}