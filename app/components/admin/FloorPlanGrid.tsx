"use client";

import { useState } from "react";
import { Check, Copy, QrCode, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface AdminTableItem {
  id: number;
  tableNumber: number;
  floor: number;
  zoneName: string;
  qrToken: string;
  isOccupied: boolean;
}

interface FloorPlanGridProps {
  tables: AdminTableItem[];
  onSelectTable?: (table: AdminTableItem) => void;
  onResetTable?: (table: AdminTableItem) => void;
}

export function FloorPlanGrid({
  tables,
  onSelectTable,
  onResetTable,
}: FloorPlanGridProps) {
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const handleCopyToken = async (table: AdminTableItem) => {
    try {
      await navigator.clipboard.writeText(table.qrToken);
      setCopiedId(table.id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Abaikan jika browser memblokir clipboard
    }
  };

  if (tables.length === 0) {
    return (
      <div className="rounded-xl border border-[#E8DFD5] bg-white p-10 text-center shadow-sm">
        <p className="text-sm font-semibold text-[#2C1A12]">
          Tidak ada meja pada lantai ini
        </p>
        <p className="mt-1 text-xs text-[#8C7B72]">
          Pilih tab lantai lain untuk melihat seluruh denah meja SweetTable.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {tables.map((table) => {
        const tableLabel = `#${String(table.tableNumber).padStart(2, "0")}`;
        const isOccupied = table.isOccupied;

        return (
          <div
            key={table.id}
            className={`rounded-2xl border p-4 transition-all shadow-xs ${
              isOccupied
                ? "border-amber-300 bg-amber-50/40"
                : "border-[#E8DFD5] bg-white hover:border-[#D7A86E]"
            }`}
          >
            {/* Header Kartu Meja */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-mono text-base font-bold ${
                    isOccupied
                      ? "bg-[#3E2723] text-[#FDFBF7]"
                      : "bg-[#F3ECE2] text-[#2C1A12]"
                  }`}
                >
                  {tableLabel}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#2C1A12]">
                    Meja {tableLabel}
                  </p>
                  <p className="text-[11px] font-medium text-[#8C7B72]">
                    Lantai {table.floor}
                  </p>
                </div>
              </div>

              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${
                  isOccupied
                    ? "bg-red-100 text-red-700"
                    : "bg-emerald-100 text-emerald-700"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isOccupied ? "bg-red-500" : "bg-emerald-500"
                  }`}
                />
                {isOccupied ? "Terisi" : "Kosong"}
              </span>
            </div>

            {/* Info Zona & Token QR */}
            <div className="mt-4 space-y-2 border-t border-[#EFE9E1] pt-3">
              <p className="flex items-center gap-1.5 text-xs text-[#6B5B53] truncate">
                <Users className="h-3.5 w-3.5 shrink-0 text-[#8C7B72]" />
                <span className="truncate">{table.zoneName}</span>
              </p>

              <div className="flex items-center justify-between gap-2 rounded-lg bg-[#FAF7F2] px-2.5 py-1.5 border border-[#EFE9E1]">
                <span className="flex items-center gap-1.5 font-mono text-[11px] text-[#5C3D28] truncate">
                  <QrCode className="h-3.5 w-3.5 shrink-0 text-[#8C7B72]" />
                  {table.qrToken}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyToken(table)}
                  className="text-[#8C7B72] hover:text-[#2C1A12] shrink-0"
                  title="Salin token QR"
                >
                  {copiedId === table.id ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Tombol Aksi */}
            <div className="mt-3 flex items-center gap-2">
              {onSelectTable && (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => onSelectTable(table)}
                  className="flex-1 h-8 rounded-full border-[#E5DDD3] text-xs font-semibold text-[#2C1A12] hover:bg-[#FAF7F2]"
                >
                  Detail QR
                </Button>
              )}
              {isOccupied && onResetTable && (
                <Button
                  type="button"
                  size="sm"
                  onClick={() => onResetTable(table)}
                  className="flex-1 h-8 rounded-full bg-[#3E2723] text-xs font-semibold text-white hover:bg-[#2C1A12]"
                >
                  Reset Meja
                </Button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}