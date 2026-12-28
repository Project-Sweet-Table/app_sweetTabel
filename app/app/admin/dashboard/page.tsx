"use client";

import { useState } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { StatsCards } from "@/components/admin/StatsCards";
import {
  OrderStatusBadge,
  PaymentStatusBadge,
} from "@/components/admin/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DUMMY_ORDERS, DUMMY_TABLES } from "@/lib/admin-dummy";
import type { AdminOrder, OrderStatus } from "@/lib/admin-types";

export default function AdminDashboardPage() {
  const [orders, setOrders] = useState<AdminOrder[]>(DUMMY_ORDERS);

  const activeOrdersCount = orders.filter(
    (order) => order.status !== "COMPLETED"
  ).length;

  const occupiedTablesCount = DUMMY_TABLES.filter(
    (table) => table.isOccupied
  ).length;

  const handleUpdateStatus = (orderId: number, nextStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: nextStatus } : order
      )
    );
  };

  return (
    <div className="flex min-h-screen w-full bg-[#F8F7F4] text-[#2C1A12]">
      <AdminSidebar activeOrderCount={activeOrdersCount} />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader
          title="Pantauan Pesanan Meja"
          subtitle="Daftar pesanan pelanggan masuk secara real-time (Data Dummy Progres 1)"
          rightAction={
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E7DDD2] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#2C1A12]">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
              Dapur Aktif • {activeOrdersCount} Pesanan
            </div>
          }
        />

        <main className="flex-1 space-y-6 p-6">
          <StatsCards
            orders={orders}
            occupiedTablesCount={occupiedTablesCount}
            totalTables={DUMMY_TABLES.length}
          />

          <section className="overflow-hidden rounded-2xl border border-[#E7DDD2] bg-white shadow-xs">
            <Table>
              <TableHeader>
                <TableRow className="border-b border-[#E7DDD2] bg-[#FAF7F2] hover:bg-[#FAF7F2]">
                  <TableHead className="font-bold text-[#6B5447]">
                    Nomor Meja
                  </TableHead>
                  <TableHead className="font-bold text-[#6B5447]">
                    Nama Pemesan
                  </TableHead>
                  <TableHead className="font-bold text-[#6B5447]">
                    Detail Pesanan
                  </TableHead>
                  <TableHead className="font-bold text-[#6B5447]">
                    Total &amp; Bayar
                  </TableHead>
                  <TableHead className="font-bold text-[#6B5447]">
                    Status
                  </TableHead>
                  <TableHead className="text-right font-bold text-[#6B5447]">
                    Aksi Staf
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody className="divide-y divide-[#E7DDD2]">
                {orders.map((order) => (
                  <TableRow
                    key={order.id}
                    className="border-0 hover:bg-[#FAF7F2]/60"
                  >
                    <TableCell className="align-top py-4">
                      <span className="inline-flex items-center justify-center rounded-xl bg-[#2C1A12] px-3 py-2 font-mono text-sm font-bold text-[#FAF7F2]">
                        #{order.tableNumber.toString().padStart(2, "0")}
                      </span>
                      <p className="mt-1 text-[11px] text-[#8F706A]">
                        Lantai {order.floor}
                      </p>
                    </TableCell>

                    <TableCell className="align-top py-4">
                      <p className="font-bold text-[#2C1A12]">
                        {order.customerName}
                      </p>
                      <p className="font-mono text-xs text-[#6B5447]">
                        {order.orderCode} • {order.createdAt}
                      </p>
                    </TableCell>

                    <TableCell className="align-top py-4">
                      <ul className="space-y-1 text-sm text-[#2C1A12]">
                        {order.items.map((item, idx) => (
                          <li key={idx}>
                            <span className="font-bold">{item.quantity}x</span>{" "}
                            {item.name}
                          </li>
                        ))}
                      </ul>
                    </TableCell>

                    <TableCell className="align-top py-4">
                      <p className="font-bold text-[#2C1A12]">
                        Rp {order.totalPrice.toLocaleString("id-ID")}
                      </p>
                      <div className="mt-1">
                        <PaymentStatusBadge status={order.paymentStatus} />
                      </div>
                    </TableCell>

                    <TableCell className="align-top py-4">
                      <OrderStatusBadge status={order.status} />
                    </TableCell>

                    <TableCell className="align-top py-4 text-right">
                      {order.status === "PENDING" && (
                        <Button
                          size="sm"
                          onClick={() =>
                            handleUpdateStatus(order.id, "PROCESSING")
                          }
                          className="rounded-full bg-[#5D4037] text-xs font-bold text-white hover:bg-[#3E2723]"
                        >
                          Proses Dapur
                        </Button>
                      )}
                      {order.status === "PROCESSING" && (
                        <Button
                          size="sm"
                          onClick={() =>
                            handleUpdateStatus(order.id, "DELIVERED")
                          }
                          className="rounded-full bg-[#D7A86E] text-xs font-bold text-[#2A1700] hover:bg-[#C68B59]"
                        >
                          Antar ke Meja
                        </Button>
                      )}
                      {order.status === "DELIVERED" && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            handleUpdateStatus(order.id, "COMPLETED")
                          }
                          className="rounded-full border-[#E7DDD2] bg-[#FAF7F2] text-xs font-bold text-[#2C1A12] hover:bg-[#EFE7DC]"
                        >
                          Selesai &amp; Reset Meja
                        </Button>
                      )}
                      {order.status === "COMPLETED" && (
                        <span className="inline-flex rounded-full bg-stone-100 px-3 py-1.5 text-xs font-semibold text-stone-500">
                          Meja Direset
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </section>
        </main>
      </div>
    </div>
  );
}