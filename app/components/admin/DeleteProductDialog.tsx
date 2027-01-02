"use client";

import { AlertTriangle, Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AdminProduct } from "@/lib/admin-types";

interface DeleteProductDialogProps {
  product: AdminProduct | null;
  isDeleting?: boolean;
  onCancel: () => void;
  onConfirm: (product: AdminProduct) => void;
}

export function DeleteProductDialog({
  product,
  isDeleting = false,
  onCancel,
  onConfirm,
}: DeleteProductDialogProps) {
  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-product-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
    >
      <div className="w-full max-w-sm rounded-2xl border border-[#E8DFD5] bg-white p-6 shadow-xl space-y-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <h3
              id="delete-product-title"
              className="text-sm font-bold text-[#2C1A12]"
            >
              Hapus Menu Ini?
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#6B5B53]">
              Menu <strong className="text-[#2C1A12]">{product.name}</strong>{" "}
              akan dihapus dari katalog SweetTable. Tindakan ini tidak dapat
              dibatalkan.
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isDeleting}
            onClick={onCancel}
            className="border-[#E5DDD3] text-[#2C1A12]"
          >
            Batal
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={isDeleting}
            onClick={() => onConfirm(product)}
            className="bg-red-600 text-white hover:bg-red-700"
          >
            {isDeleting ? (
              <>
                <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                Menghapus...
              </>
            ) : (
              <>
                <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                Hapus Menu
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}