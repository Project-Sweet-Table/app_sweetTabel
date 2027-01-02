"use client";

import { CheckCircle2, MapPin, QrCode, RotateCcw, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { AdminTableInfo } from "@/lib/admin-types";

interface TableDetailPanelProps {
  table: AdminTableInfo | null;
  isResetting?: boolean;
  onResetTable: (table: AdminTableInfo) => void;
  onOpenQr: (table: AdminTableInfo) => void;
}

export function TableDetailPanel({
  table,
  isResetting = false,
  onResetTable,
  onOpenQr,
}: TableDetailPanelProps) {
  if (!table) {
    return (
      <aside className="rounded-2xl border border-dashed border-[#D8CBB8] bg-white p-6 text-center">
        <MapPin className="mx-auto h-8 w-8 text-[#C68B59]" />
        <p className="mt-3 text-sm font-semibold text-[#2C1A12]">
          Pilih Meja di Denah
        </p>
        <p className="mt-1 text-xs text-[#8C7B72]">
          Klik salah satu meja untuk melihat status, token QR, atau mereset
          okupansi secara manual.
        </p>
      </aside>
    );
  }

  return (
    <aside className="rounded-2xl border border-[#E8DFD5] bg-white p-5 shadow-sm space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#8C7B72]">
            Detail Inspector Meja
          </p>
          <h3 className="mt-0.5 text-lg font-bold text-[#2C1A12]">
            Meja #{String(table.tableNumber).padStart(2, "0")}
          </h3>
          <p className="text-xs text-[#6B5B53]">
            {table.zoneName || `Lantai ${table.floor}`}
          </p>
        </div>

        <Badge
          className={
            table.isOccupied
              ? "bg-red-100 text-[11px] text-red-700 hover:bg-red-100"
              : "bg-emerald-100 text-[11px] text-emerald-800 hover:bg-emerald-100"
          }
        >
          {table.isOccupied ? "Terisi / Aktif" : "Kosong"}
        </Badge>
      </div>

      <div className="rounded-xl border border-[#EFE9E1] bg-[#FAF7F2] p-3.5 text-xs space-y-2">
        <div className="flex items-center justify-between text-[#2C1A12]">
          <span className="inline-flex items-center gap-1.5 text-[#6B5B53]">
            <Users className="h-3.5 w-3.5" />
            Lantai
          </span>
          <strong>Lantai {table.floor}</strong>
        </div>
        <div className="flex items-center justify-between text-[#2C1A12]">
          <span className="text-[#6B5B53]">Token QR</span>
          <span className="font-mono text-[11px] font-semibold text-[#8B4E1B]">
            {table.qrToken || `qr-meja-${table.tableNumber}`}
          </span>
        </div>
      </div>

      <div className="space-y-2 pt-1">
        <Button
          type="button"
          variant="outline"
          onClick={() => onOpenQr(table)}
          className="w-full border-[#E5DDD3] text-[#2C1A12] hover:bg-[#F3ECE2]"
        >
          <QrCode className="mr-1.5 h-4 w-4" />
          Lihat &amp; Cetak QR Code
        </Button>

        {table.isOccupied ? (
          <Button
            type="button"
            disabled={isResetting}
            onClick={() => onResetTable(table)}
            className="w-full bg-[#2C1A12] text-white hover:bg-[#3E2723]"
          >
            <RotateCcw className="mr-1.5 h-4 w-4" />
            {isResetting ? "Mereset Meja..." : "Reset & Kosongkan Meja"}
          </Button>
        ) : (
          <div className="flex items-center justify-center gap-1.5 rounded-lg bg-emerald-50 py-2 text-xs font-medium text-emerald-700">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Meja siap digunakan pelanggan baru
          </div>
        )}
      </div>
    </aside>
  );
}