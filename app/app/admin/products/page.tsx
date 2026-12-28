"use client";

import { useMemo, useState } from "react";
import useSWR from "swr";
import { Plus } from "lucide-react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";
import {
  ProductFilterBar,
  type ProductCategoryFilter,
} from "@/components/admin/ProductFilterBar";
import { ProductsTable } from "@/components/admin/ProductsTable";
import {
  ProductFormModal,
  type ProductFormValues,
} from "@/components/admin/ProductFormModal";
import { Button } from "@/components/ui/button";
import { API_BASE_URL } from "@/lib/api";
import { DUMMY_PRODUCTS } from "@/lib/admin-dummy";
import type { AdminProduct } from "@/lib/admin-types";

const fetcher = async (url: string): Promise<AdminProduct[]> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Gagal mengambil data produk");
  const json = await res.json();
  return Array.isArray(json) ? json : (json.data ?? []);
};

export default function AdminProductsPage() {
  const { data: apiProducts, mutate } = useSWR<AdminProduct[]>(
    `${API_BASE_URL}/products`,
    fetcher,
    { shouldRetryOnError: false }
  );

  // State lokal sementara untuk preview/dummy saat API belum aktif
  const [localProducts, setLocalProducts] = useState<AdminProduct[]>(
    DUMMY_PRODUCTS as AdminProduct[]
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategoryFilter>("ALL");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(
    null
  );

  const isUsingApi = Array.isArray(apiProducts) && apiProducts.length > 0;
  const products = isUsingApi ? apiProducts : localProducts;

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchCategory =
        selectedCategory === "ALL" || product.category === selectedCategory;
      const matchSearch = product.name
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: AdminProduct) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleSubmitProduct = async (
    values: ProductFormValues,
    editingId?: number
  ) => {
    if (editingId) {
      // Update lokal dulu agar UI responsif
      setLocalProducts((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...item, ...values } : item
        )
      );
      if (isUsingApi) {
        try {
          await fetch(`${API_BASE_URL}/products/${editingId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(values),
          });
          await mutate();
        } catch {
          // Abaikan sementara jika endpoint terproteksi/offline
        }
      }
    } else {
      const newProduct = {
        id: Date.now(),
        ...values,
      } as AdminProduct;
      setLocalProducts((prev) => [newProduct, ...prev]);

      if (isUsingApi) {
        try {
          await fetch(`${API_BASE_URL}/products`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(values),
          });
          await mutate();
        } catch {
          // Abaikan sementara jika endpoint terproteksi/offline
        }
      }
    }

    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = async (product: AdminProduct) => {
    const confirmed = window.confirm(
      `Hapus menu "${product.name}" dari katalog?`
    );
    if (!confirmed) return;

    setLocalProducts((prev) => prev.filter((item) => item.id !== product.id));

    if (isUsingApi) {
      try {
        await fetch(`${API_BASE_URL}/products/${product.id}`, {
          method: "DELETE",
        });
        await mutate();
      } catch {
        // Abaikan sementara jika endpoint terproteksi/offline
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8F7F4]">
      <AdminSidebar />

      <div className="flex-1 min-w-0 flex flex-col">
        <AdminHeader
          title="Kelola Menu Produk"
          subtitle={
            isUsingApi
              ? "Terhubung langsung ke API Backend SweetTable"
              : "Mode Preview Data Dummy (Backend belum aktif)"
          }
          rightAction={
            <Button
              type="button"
              onClick={handleOpenAdd}
              className="rounded-full bg-[#2C1A12] text-white hover:bg-[#3E2723] gap-1.5"
            >
              <Plus className="h-4 w-4" />
              Tambah Menu
            </Button>
          }
        />

        <main className="p-6 space-y-5">
          <ProductFilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          <ProductsTable
            products={filteredProducts}
            onEdit={handleOpenEdit}
            onDelete={handleDeleteProduct}
          />
        </main>
      </div>

      <ProductFormModal
        isOpen={isModalOpen}
        editingProduct={editingProduct}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProduct(null);
        }}
        onSubmit={handleSubmitProduct}
      />
    </div>
  );
}