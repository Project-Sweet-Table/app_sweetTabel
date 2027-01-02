"use client";

import { MapPin, ReceiptText, User, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  OrderStatusBadge,
  PaymentStatusBadge,
} from "@/components/admin/StatusBadge";
import type { AdminOrder } from "@/lib/admin-types";

interface OrderDetailModalProps {
  order: AdminOrder | null;
  onClose: () => void;
}

export function OrderDetailModal({ order, onClose }: OrderDetailModalProps) {
  if (!order) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#E8DFD5] bg-white shadow-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EFE9E1] bg-[#FAF7F2] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2C1A12] text-white">
              <ReceiptText className="h-4 w-4" />
            </div>
            <div>
              <h3
                id="order-detail-title"
                className="text-sm font-bold text-[#2C1A12]"
              >
                Detail Pesanan {order.orderCode}
              </h3>
              <p className="text-[11px] text-[#8C7B72]">
                Masuk pukul {order.createdAt}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup rincian pesanan"
            className="rounded-full p-1 text-[#8C7B72] hover:bg-[#EFE9E1] hover:text-[#2C1A12]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 text-xs">
          <div className="flex items-center justify-between">
            <OrderStatusBadge status={order.status} />
            <PaymentStatusBadge status={order.paymentStatus} />
          </div>

          <div className="rounded-xl border border-[#EFE9E1] bg-[#FDFBF7] p-3.5 space-y-2">
            <p className="flex items-center gap-2 text-[#2C1A12]">
              <User className="h-3.5 w-3.5 text-[#8B4E1B]" />
              <span>
                Pemesan: <strong>{order.customerName}</strong>
              </span>
            </p>
            <p className="flex items-center gap-2 text-[#2C1A12]">
              <MapPin className="h-3.5 w-3.5 text-[#8B4E1B]" />
              <span>
                Meja{" "}
                <strong>
                  #{String(order.tableNumber).padStart(2, "0")}
                </strong>{" "}
                • {order.zoneName}
              </span>
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-[#2C1A12]">Rincian Menu</p>
            <ul className="divide-y divide-[#EFE9E1] rounded-xl border border-[#EFE9E1] px-3.5">
              {order.items.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between py-2.5 text-[#2C1A12]"
                >
                  <span>
                    <strong className="font-mono">{item.quantity}x</strong>{" "}
                    {item.name}
                  </span>
                  <span className="font-semibold">
                    Rp{" "}
                    {(item.price * item.quantity).toLocaleString("id-ID")}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-[#FAF7F2] px-4 py-3 text-sm font-bold text-[#2C1A12]">
            <span>Total ({order.paymentMethod})</span>
            <span>Rp {order.totalPrice.toLocaleString("id-ID")}</span>
          </div>

          <Button
            type="button"
            onClick={onClose}
            className="w-full bg-[#2C1A12] text-white hover:bg-[#3E2723]"
          >
            Tutup Rincian
          </Button>
        </div>
      </div>
    </div>
  );
}