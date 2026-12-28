"use client";

import { useState } from "react";
import { Check, Copy, MapPin, QrCode, RotateCcw, Users, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AdminTableItem } from "@/components/admin/FloorPlanGrid";
import type { AdminOrder } from "@/lib/admin-types";

interface TableDetailPanelProps {
  table: AdminTableItem | null;
  activeOrder?: AdminOrder | null;
  onClose: () => void;
  onResetTable?: (table: AdminTableItem) => void;
}

const formatRupiah = (amount: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);

export function TableDetailPanel({
  table,
  activeOrder,
  onClose,
  onResetTable,
}: TableDetailPanelProps) {
  const [copied, setCopied] = useState(false);

  if (!table) {
    return (
      <aside className="rounded-2xl border border-dashed border-[#D8CBB8] bg-white/70 p-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F3ECE2] text-[#8C7B72]">
          <QrCode className="h-5 w-5" />
        </div>
        <p className="mt-3 text-sm font-bold text-[#2C1A12]">
          Pilih Meja untuk Detail
        </p>
        <p className="mt-1 text-xs text-[#8C7B72]">
          Klik tombol <strong>Detail QR</strong> pada salah satu kartu meja untuk melihat token dan pesanan aktif.
        </p>
      </aside>
    );
  }

  const tableLabel = `#${String(table.tableNumber).padStart(2, "0")}`;

  const handleCopyToken = async () => {
    try {
      await navigator.clipboard.writeText(table.qrToken);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Abaikan jika browser memblokir akses clipboard
    }
  };

  return (
    <aside className="rounded-2xl border border-[#E8DFD5] bg-white shadow-sm overflow-hidden">
      {/* Header Panel */}
      <div className="flex items-start justify-between gap-2 border-b border-[#EFE9E1] bg-[#FAF7F2] px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2C1A12] font-mono text-sm font-bold text-[#FDFBF7]">
            {tableLabel}
          </div>
          <div>
            <h3 className="text-base font-bold text-[#2C1A12]">
              Meja {tableLabel}
            </h3>
            <p className="text-xs text-[#8C7B72]">Lantai {table.floor}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-full p-1 text-[#8C7B72] hover:bg-[#EFE9E1] hover:text-[#2C1A12]"
          aria-label="Tutup panel detail"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Isi Detail Meja */}
      <div className="p-5 space-y-4">
        {/* Status */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#6B5B53]">
            Status Meja
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              table.isOccupied
                ? "bg-red-100 text-red-700"
                : "bg-emerald-100 text-emerald-700"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                table.isOccupied ? "bg-red-500" : "bg-emerald-500"
              }`}
            />
            {table.isOccupied ? "Sedang Terisi" : "Tersedia / Kosong"}
          </span>
        </div>

        {/* Zona */}
        <div className="rounded-xl bg-[#FAF7F2] border border-[#EFE9E1] p-3 space-y-1">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#8C7B72]">
            <MapPin className="h-3.5 w-3.5" />
            Zona Ruangan
          </p>
          <p className="text-xs font-semibold text-[#2C1A12]">
            {table.zoneName}
          </p>
        </div>

        {/* Token QR */}
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#6B5B53]">
            Token QR Meja
          </p>
          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E5DDD3] bg-[#FDFBF7] px-3 py-2">
            <span className="font-mono text-xs text-[#2C1A12] truncate">
              {table.qrToken}
            </span>
            <button
              type="button"
              onClick={handleCopyToken}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5C3D28] hover:text-[#2C1A12] shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Disalin
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Salin
                </>
              )}
            </button>
          </div>
          <p className="text-[11px] text-[#8C7B72]">
            Tautan QR: <span className="font-mono">/?table={table.tableNumber}&amp;token={table.qrToken}</span>
          </p>
        </div>

        {/* Pesanan Aktif (jika ada) */}
        <div className="border-t border-[#EFE9E1] pt-4 space-y-2.5">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-[#2C1A12]">
            <Users className="h-3.5 w-3.5 text-[#8C7B72]" />
            Pesanan Aktif Saat Ini
          </p>

          {activeOrder ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 space-y-2 text-xs">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-bold text-[#2C1A12]">
                    {activeOrder.customerName}
                  </p>
                  <p className="font-mono text-[10px] text-[#8C7B72]">
                    {activeOrder.orderCode} • {activeOrder.createdAt}
                  </p>
                </div>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                  {activeOrder.paymentStatus}
                </span>
              </div>

              <ul className="space-y-1 border-t border-amber-200/70 pt-2 text-[#2C1A12]">
                {activeOrder.items.map((item, idx) => (
                  <li key={idx} className="flex justify-between gap-2">
                    <span>
                      <strong>{item.quantity}x</strong> {item.name}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between border-t border-amber-200/70 pt-2 font-bold text-[#2C1A12]">
                <span>Total</span>
                <span>{formatRupiah(activeOrder.totalPrice)}</span>
              </div>
            </div>
          ) : (
            <p className="rounded-xl bg-[#FAF7F2] px-3 py-2.5 text-xs text-[#8C7B72]">
              Belum ada pesanan aktif pada meja ini.
            </p>
          )}
        </div>

        {/* Tombol Reset */}
        {table.isOccupied && onResetTable && (
          <Button
            type="button"
            onClick={() => onResetTable(table)}
            className="w-full rounded-full bg-[#3E2723] text-white hover:bg-[#2C1A12] gap-1.5"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Kosongkan &amp; Reset Meja
          </Button>
        )}
      </div>
    </aside>
  );
}