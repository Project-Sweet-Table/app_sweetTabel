"use client";

import { useState } from "react";
import { RefreshCw, WifiOff } from "lucide-react";
import { toast } from "sonner";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { StatsCards } from "@/components/admin/StatsCards";
import { OrdersTable } from "@/components/admin/OrdersTable";
import { OrderDetailModal } from "@/components/admin/OrderDetailModal";
import { DashboardSkeleton } from "@/components/admin/DashboardSkeleton";
import { Button } from "@/components/ui/button";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { useAdminOrders } from "@/hooks/useAdminOrders";
import { adminApi, extractApiErrorMessage } from "@/lib/api";
import type { AdminOrder, OrderStatus } from "@/lib/admin-types";

export default function AdminDashboardPage() {
  useAdminAuth(false);
  const {
    orders,
    isLoading,
    isValidating,
    isUsingFallback,
    mutateOrders,
  } = useAdminOrders();

  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);
  const [updatingOrderId, setUpdatingOrderId] = useState<number | null>(null);

  // Hitung pesanan aktif & meja terisi di sini
  const activeOrdersCount = orders.filter(
    (order) => order.status !== "COMPLETED"
  ).length;

  const occupiedTablesCount = new Set(
    orders
      .filter((order) => order.status !== "COMPLETED")
      .map((order) => order.tableNumber)
  ).size;

  const handleUpdateStatus = async (
    orderId: number,
    nextStatus: OrderStatus
  ) => {
    setUpdatingOrderId(orderId);
    try {
      await adminApi.patch(`/orders/${orderId}/status`, {
        status: nextStatus,
      });
      await mutateOrders();
      toast.success(`Status pesanan berhasil diubah menjadi ${nextStatus}.`);
    } catch (error) {
      const message = extractApiErrorMessage(
        error,
        "Gagal memperbarui status pesanan."
      );

      // Fallback mode preview saat backend belum aktif
      if (message.includes("tidak dapat dijangkau")) {
        mutateOrders(
          orders.map((order) =>
            order.id === orderId ? { ...order, status: nextStatus } : order
          ),
          false
        );
        toast.info(`Mode preview: status pesanan diubah ke ${nextStatus}.`);
      } else {
        toast.error(message);
      }
    } finally {
      setUpdatingOrderId(null);
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-[#FAF7F2]">
      {/* Sidebar navigasi 3 menu di sebelah kiri */}
      <AdminSidebar activeOrderCount={activeOrdersCount} />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader
          title="Pantauan Pesanan & Dapur"
          subtitle="Kelola pesanan masuk dari pelanggan meja 1–12 secara real-time."
        />

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 p-6">
          {/* Bar Status Koneksi & Tombol Refresh */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            {isUsingFallback ? (
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
                <WifiOff className="h-3.5 w-3.5" />
                Backend offline — menampilkan data preview dummy
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Terhubung ke server (auto-refresh aktif)
              </div>
            )}

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => mutateOrders()}
              disabled={isValidating}
              className="border-[#E5DDD3] bg-white text-[#2C1A12] hover:bg-[#F3ECE2]"
            >
              <RefreshCw
                className={`mr-1.5 h-3.5 w-3.5 ${
                  isValidating ? "animate-spin" : ""
                }`}
              />
              Muat Ulang Data
            </Button>
          </div>

          {isLoading ? (
            <DashboardSkeleton />
          ) : (
            <>
              <StatsCards
                orders={orders}
                occupiedTablesCount={occupiedTablesCount}
                totalTables={12}
              />
              <OrdersTable
                orders={orders}
                updatingOrderId={updatingOrderId}
                onUpdateStatus={handleUpdateStatus}
                onSelectOrder={setSelectedOrder}
              />
            </>
          )}
        </main>
      </div>

      <OrderDetailModal
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />
    </div>
  );
}
