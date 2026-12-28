"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { AdminProduct } from "@/lib/admin-types";

export type ProductFormValues = {
  name: string;
  category: "PACKAGE" | "COFFEE" | "NON_COFFEE" | "PASTRY" | "DESSERT";
  price: number;
  stock: number;
  description: string;
  imageUrl: string;
  isSignature: boolean;
  isPackage: boolean;
  isAvailable: boolean;
};

interface ProductFormModalProps {
  isOpen: boolean;
  editingProduct: AdminProduct | null;
  onClose: () => void;
  onSubmit: (values: ProductFormValues, editingId?: number) => void;
}

const DEFAULT_VALUES: ProductFormValues = {
  name: "",
  category: "COFFEE",
  price: 25000,
  stock: 20,
  description: "",
  imageUrl: "",
  isSignature: false,
  isPackage: false,
  isAvailable: true,
};

export function ProductFormModal({
  isOpen,
  editingProduct,
  onClose,
  onSubmit,
}: ProductFormModalProps) {
  const [form, setForm] = useState<ProductFormValues>(DEFAULT_VALUES);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg("");

    if (editingProduct) {
      setForm({
        name: editingProduct.name ?? "",
        category:
          (editingProduct.category as ProductFormValues["category"]) ?? "COFFEE",
        price: Number(editingProduct.price) || 0,
        stock: Number(editingProduct.stock) || 0,
        description: (editingProduct as any).description ?? "",
        imageUrl: (editingProduct as any).imageUrl ?? "",
        isSignature: Boolean((editingProduct as any).isSignature),
        isPackage: Boolean((editingProduct as any).isPackage),
        isAvailable: (editingProduct as any).isAvailable ?? true,
      });
    } else {
      setForm(DEFAULT_VALUES);
    }
  }, [isOpen, editingProduct]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setErrorMsg("Nama menu wajib diisi.");
      return;
    }
    if (form.price <= 0) {
      setErrorMsg("Harga harus lebih dari 0.");
      return;
    }
    if (form.stock < 0) {
      setErrorMsg("Stok tidak boleh bernilai negatif.");
      return;
    }

    onSubmit(
      {
        ...form,
        name: form.name.trim(),
        description: form.description.trim(),
        imageUrl: form.imageUrl.trim(),
      },
      editingProduct?.id
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[1px]">
      <div className="w-full max-w-lg rounded-2xl border border-[#E8DFD5] bg-white shadow-xl overflow-hidden">
        {/* Header Modal */}
        <div className="flex items-center justify-between border-b border-[#EFE9E1] bg-[#FAF7F2] px-6 py-4">
          <div>
            <h3 className="text-lg font-bold text-[#2C1A12]">
              {editingProduct ? "Edit Menu Produk" : "Tambah Menu Baru"}
            </h3>
            <p className="text-xs text-[#8C7B72]">
              Lengkapi detail menu, harga, dan ketersediaan stok.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-[#8C7B72] hover:bg-[#EFE9E1] hover:text-[#2C1A12]"
            aria-label="Tutup modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {errorMsg && (
            <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-semibold text-red-700">
              {errorMsg}
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="prod-name" className="text-xs font-bold text-[#2C1A12]">
              Nama Menu
            </Label>
            <Input
              id="prod-name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Contoh: SweetTable Aren Latte"
              className="border-[#E5DDD3] focus-visible:ring-[#C68B59]"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label
                htmlFor="prod-category"
                className="text-xs font-bold text-[#2C1A12]"
              >
                Kategori
              </Label>
              <select
                id="prod-category"
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value as ProductFormValues["category"],
                    isPackage: e.target.value === "PACKAGE" ? true : form.isPackage,
                  })
                }
                className="h-9 w-full rounded-md border border-[#E5DDD3] bg-white px-3 text-sm text-[#2C1A12] focus:outline-none focus:ring-2 focus:ring-[#C68B59]"
              >
                <option value="PACKAGE">Paket Hemat</option>
                <option value="COFFEE">Coffee</option>
                <option value="NON_COFFEE">Non-Coffee</option>
                <option value="PASTRY">Pastry</option>
                <option value="DESSERT">Dessert</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="prod-price"
                className="text-xs font-bold text-[#2C1A12]"
              >
                Harga (Rp)
              </Label>
              <Input
                id="prod-price"
                type="number"
                min={0}
                value={form.price}
                onChange={(e) =>
                  setForm({ ...form, price: Number(e.target.value) })
                }
                className="border-[#E5DDD3] focus-visible:ring-[#C68B59]"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="prod-stock"
                className="text-xs font-bold text-[#2C1A12]"
              >
                Stok
              </Label>
              <Input
                id="prod-stock"
                type="number"
                min={0}
                value={form.stock}
                onChange={(e) =>
                  setForm({ ...form, stock: Number(e.target.value) })
                }
                className="border-[#E5DDD3] focus-visible:ring-[#C68B59]"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="prod-desc" className="text-xs font-bold text-[#2C1A12]">
              Deskripsi Singkat
            </Label>
            <Input
              id="prod-desc"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Contoh: Espresso hangat dengan gula aren asli"
              className="border-[#E5DDD3] focus-visible:ring-[#C68B59]"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="prod-img" className="text-xs font-bold text-[#2C1A12]">
              URL Foto (Opsional)
            </Label>
            <Input
              id="prod-img"
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              placeholder="/images/menu/aren-latte.jpg"
              className="border-[#E5DDD3] focus-visible:ring-[#C68B59]"
            />
          </div>

          {/* Opsi Penanda */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#2C1A12] cursor-pointer">
              <input
                type="checkbox"
                checked={form.isSignature}
                onChange={(e) =>
                  setForm({ ...form, isSignature: e.target.checked })
                }
                className="rounded border-[#E5DDD3] accent-[#2C1A12]"
              />
              Menu Signature
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#2C1A12] cursor-pointer">
              <input
                type="checkbox"
                checked={form.isPackage}
                onChange={(e) =>
                  setForm({ ...form, isPackage: e.target.checked })
                }
                className="rounded border-[#E5DDD3] accent-[#2C1A12]"
              />
              Paket Hemat
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#2C1A12] cursor-pointer">
              <input
                type="checkbox"
                checked={form.isAvailable}
                onChange={(e) =>
                  setForm({ ...form, isAvailable: e.target.checked })
                }
                className="rounded border-[#E5DDD3] accent-[#2C1A12]"
              />
              Tersedia
            </label>
          </div>

          {/* Tombol Aksi */}
          <div className="flex items-center justify-end gap-2 border-t border-[#EFE9E1] pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="border-[#E5DDD3] text-[#6B5B53] hover:bg-[#FAF7F2]"
            >
              Batal
            </Button>
            <Button
              type="submit"
              className="bg-[#2C1A12] text-white hover:bg-[#3E2723]"
            >
              {editingProduct ? "Simpan Perubahan" : "Tambah Menu"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}               