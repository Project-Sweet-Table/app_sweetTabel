"use client";

import { useMemo, useState } from "react";
import useSWR from "swr";
import { Plus, RefreshCw, WifiOff } from "lucide-react";
import { toast } from "sonner";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";
import {
  ProductFilterBar,
  type ProductCategoryFilter,
} from "@/components/admin/ProductFilterBar";
import { ProductsTable } from "@/components/admin/ProductsTable";
import { ProductsSkeleton } from "@/components/admin/ProductsSkeleton";
import { ProductFormModal } from "@/components/admin/ProductFormModal";
import { DeleteProductDialog } from "@/components/admin/DeleteProductDialog";
import { Button } from "@/components/ui/button";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { adminApi, extractApiErrorMessage } from "@/lib/api";
import { DUMMY_PRODUCTS } from "@/lib/admin-dummy";
import type { AdminProduct } from "@/lib/admin-types";

const fetchProducts = async (url: string): Promise<AdminProduct[]> => {
  const { data } = await adminApi.get(url);
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  return [];
};

export default function AdminProductsPage() {
  useAdminAuth(false);

  const {
    data: apiProducts,
    error,
    isLoading,
    isValidating,
    mutate,
  } = useSWR<AdminProduct[]>("/products", fetchProducts, {
    shouldRetryOnError: false,
  });

  const [localProducts, setLocalProducts] = useState<AdminProduct[]>(
    DUMMY_PRODUCTS as AdminProduct[]
  );
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategoryFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(
    null
  );
  const [deletingProduct, setDeletingProduct] =
    useState<AdminProduct | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const safeApiProducts = Array.isArray(apiProducts) ? apiProducts : [];
  const isUsingFallback =
    Boolean(error) || (!isLoading && safeApiProducts.length === 0);
  const products = isUsingFallback ? localProducts : safeApiProducts;

  const filteredProducts = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchCategory =
        selectedCategory === "ALL" || item.category === selectedCategory;
      const matchKeyword =
        !keyword || item.name.toLowerCase().includes(keyword);
      return matchCategory && matchKeyword;
    });
  }, [products, selectedCategory, searchQuery]);

  const handleOpenCreate = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: AdminProduct) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleSaveProduct = async (
    payload: Omit<AdminProduct, "id"> & { id?: number }
  ) => {
    const isEdit = Boolean(payload.id);
    try {
      if (isEdit) {
        await adminApi.patch(`/products/${payload.id}`, payload);
        toast.success(`Menu "${payload.name}" berhasil diperbarui.`);
      } else {
        await adminApi.post("/products", payload);
        toast.success(`Menu "${payload.name}" berhasil ditambahkan.`);
      }
      await mutate();
    } catch (err) {
      const message = extractApiErrorMessage(
        err,
        "Gagal menyimpan data menu."
      );
      if (message.includes("tidak dapat dijangkau")) {
        if (isEdit) {
          setLocalProducts((prev) =>
            prev.map((item) =>
              item.id === payload.id ? { ...item, ...payload } : item
            )
          );
          toast.info(`Mode preview: "${payload.name}" diperbarui lokal.`);
        } else {
          const nextId =
            Math.max(0, ...localProducts.map((p) => p.id)) + 1;
          setLocalProducts((prev) => [{ ...payload, id: nextId }, ...prev]);
          toast.info(`Mode preview: "${payload.name}" ditambahkan lokal.`);
        }
      } else {
        toast.error(message);
        return;
      }
    }
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleConfirmDelete = async (product: AdminProduct) => {
    setIsDeleting(true);
    try {
      await adminApi.delete(`/products/${product.id}`);
      await mutate();
      toast.success(`Menu "${product.name}" berhasil dihapus.`);
    } catch (err) {
      const message = extractApiErrorMessage(err, "Gagal menghapus menu.");
      if (message.includes("tidak dapat dijangkau")) {
        setLocalProducts((prev) =>
          prev.filter((item) => item.id !== product.id)
        );
        toast.info(`Mode preview: "${product.name}" dihapus lokal.`);
      } else {
        toast.error(message);
      }
    } finally {
      setIsDeleting(false);
      setDeletingProduct(null);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FAF7F2]">
      <AdminSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader
          title="Kelola Menu & Stok"
          subtitle="Tambah, perbarui harga, dan pantau ketersediaan produk SweetTable."
        />

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-5 p-6">
          {/* Bar Status & Tombol Aksi */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            {isUsingFallback ? (
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
                <WifiOff className="h-3.5 w-3.5" />
                Backend offline — mode preview data dummy
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Terhubung ke API katalog ({products.length} menu)
              </div>
            )}

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => mutate()}
                disabled={isValidating}
                className="border-[#E5DDD3] bg-white text-[#2C1A12] hover:bg-[#F3ECE2]"
              >
                <RefreshCw
                  className={`mr-1.5 h-3.5 w-3.5 ${
                    isValidating ? "animate-spin" : ""
                  }`}
                />
                Sinkronkan
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={handleOpenCreate}
                className="bg-[#2C1A12] text-white hover:bg-[#3E2723]"
              >
                <Plus className="mr-1.5 h-4 w-4" />
                Tambah Menu
              </Button>
            </div>
          </div>

          {isLoading ? (
            <ProductsSkeleton />
          ) : (
            <>
              <ProductFilterBar
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
              />
              <ProductsTable
                products={filteredProducts}
                onEdit={handleOpenEdit}
                onDeleteRequest={setDeletingProduct}
              />
            </>
          )}
        </main>
      </div>

      {isModalOpen && (
      <ProductFormModal
  isOpen={isModalOpen}
  editingProduct={editingProduct}
  onClose={() => {
    setIsModalOpen(false);
    setEditingProduct(null);
  }}
  onSubmit={handleSaveProduct}
/>

      )}

      <DeleteProductDialog
        product={deletingProduct}
        isDeleting={isDeleting}
        onCancel={() => setDeletingProduct(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
