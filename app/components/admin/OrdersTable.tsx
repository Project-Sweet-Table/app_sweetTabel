"use client";

import { useMemo, useState } from "react";
import { Eye, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  OrderStatusBadge,
  PaymentStatusBadge,
} from "@/components/admin/StatusBadge";
import type { AdminOrder, OrderStatus } from "@/lib/admin-types";

type StatusFilter = "ALL" | OrderStatus;

const FILTER_TABS: { value: StatusFilter; label: string }[] = [
  { value: "ALL", label: "Semua" },
  { value: "PENDING", label: "Baru" },
  { value: "PROCESSING", label: "Dibuat Koki" },
  { value: "DELIVERED", label: "Diantar" },
  { value: "COMPLETED", label: "Selesai" },
];

const NEXT_ACTION: Partial<
  Record<OrderStatus, { label: string; next: OrderStatus; btnClass: string }>
> = {
  PENDING: {
    label: "Proses Dapur",
    next: "PROCESSING",
    btnClass: "bg-[#3E2723] text-white hover:bg-[#2C1A12]",
  },
  PROCESSING: {
    label: "Antar ke Meja",
    next: "DELIVERED",
    btnClass: "bg-[#C68B59] text-white hover:bg-[#A66E3E]",
  },
  DELIVERED: {
    label: "Selesai & Reset Meja",
    next: "COMPLETED",
    btnClass:
      "bg-[#F3EFEA] text-[#2C1A12] border border-[#E5DDD3] hover:bg-[#E5DDD3]",
  },
};

interface OrdersTableProps {
  orders: AdminOrder[];
  updatingOrderId?: number | null;
  onUpdateStatus: (orderId: number, nextStatus: OrderStatus) => void;
  onSelectOrder: (order: AdminOrder) => void;
}

export function OrdersTable({
  orders,
  updatingOrderId = null,
  onUpdateStatus,
  onSelectOrder,
}: OrdersTableProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredOrders = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      const matchStatus =
        statusFilter === "ALL" || order.status === statusFilter;
      const matchKeyword =
        !keyword ||
        order.customerName.toLowerCase().includes(keyword) ||
        order.orderCode.toLowerCase().includes(keyword) ||
        String(order.tableNumber).includes(keyword);
      return matchStatus && matchKeyword;
    });
  }, [orders, statusFilter, searchQuery]);

  return (
    <section className="rounded-2xl border border-[#E8DFD5] bg-white shadow-sm overflow-hidden">
      {/* Toolbar Filter & Pencarian */}
      <div className="flex flex-col gap-3 border-b border-[#EFE9E1] bg-[#FAF7F2] px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          {FILTER_TABS.map((tab) => {
            const active = statusFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setStatusFilter(tab.value)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                  active
                    ? "bg-[#2C1A12] text-white"
                    : "border border-[#E5DDD3] bg-white text-[#6B5B53] hover:bg-[#F3ECE2]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C7B72]" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama, kode, atau meja..."
            className="h-9 border-[#E5DDD3] bg-white pl-9 pr-8 text-xs focus-visible:ring-[#C68B59]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Hapus pencarian"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C7B72] hover:text-[#2C1A12]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Tabel Pesanan */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E8DFD5] bg-[#FDFBF7] text-xs text-[#6B5B53]">
              <th className="px-4 py-3 font-semibold">Nomor Meja</th>
              <th className="px-4 py-3 font-semibold">Nama Pemesan</th>
              <th className="px-4 py-3 font-semibold">Item</th>
              <th className="px-4 py-3 font-semibold">Total &amp; Bayar</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold text-right">
                Aksi Staf
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFE9E1]">
            {filteredOrders.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-10 text-center text-xs text-[#8C7B72]"
                >
                  Tidak ada pesanan yang cocok dengan filter saat ini.
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => {
                const action = NEXT_ACTION[order.status];
                const isUpdating = updatingOrderId === order.id;

                return (
                  <tr key={order.id} className="hover:bg-[#FAF7F2]/60">
                    <td className="px-4 py-3.5 align-top">
                      <span className="inline-flex items-center justify-center rounded-lg bg-[#2C1A12] px-2.5 py-1 font-mono text-xs font-bold text-white">
                        #{String(order.tableNumber).padStart(2, "0")}
                      </span>
                      <p className="mt-1 text-[11px] text-[#8C7B72]">
                        Lantai {order.floor}
                      </p>
                    </td>

                    <td className="px-4 py-3.5 align-top">
                      <p className="font-semibold text-[#2C1A12]">
                        {order.customerName}
                      </p>
                      <p className="font-mono text-[11px] text-[#8C7B72]">
                        {order.orderCode} • {order.createdAt}
                      </p>
                    </td>

                    <td className="px-4 py-3.5 align-top">
                      <p className="text-xs text-[#2C1A12]">
                        {order.items.reduce(
                          (sum, item) => sum + item.quantity,
                          0
                        )}{" "}
                        item menu
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectOrder(order)}
                        className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#8B4E1B] hover:text-[#2C1A12] cursor-pointer"
                      >
                        <Eye className="h-3 w-3" />
                        Lihat Rincian
                      </button>
                    </td>

                    <td className="px-4 py-3.5 align-top">
                      <p className="font-bold text-[#2C1A12]">
                        Rp {order.totalPrice.toLocaleString("id-ID")}
                      </p>
                      <div className="mt-1">
                        <PaymentStatusBadge status={order.paymentStatus} />
                      </div>
                    </td>

                    <td className="px-4 py-3.5 align-top">
                      <OrderStatusBadge status={order.status} />
                    </td>

                    <td className="px-4 py-3.5 align-top text-right">
                      {action ? (
                        <Button
                          type="button"
                          size="sm"
                          disabled={isUpdating}
                          onClick={() =>
                            onUpdateStatus(order.id, action.next)
                          }
                          className={`rounded-full text-xs whitespace-nowrap ${action.btnClass}`}
                        >
                          {isUpdating ? "Memproses..." : action.label}
                        </Button>
                      ) : (
                        <span className="text-xs text-[#8C7B72]">
                          Meja Direset
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}