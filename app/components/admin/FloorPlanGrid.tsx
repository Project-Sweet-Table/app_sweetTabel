"use client";

import { Users } from "lucide-react";
import type { AdminTableInfo } from "@/lib/admin-types";

interface FloorPlanGridProps {
  tables: AdminTableInfo[];
  selectedTableId: number | null;
  onSelectTable: (table: AdminTableInfo) => void;
}

export function FloorPlanGrid({
  tables,
  selectedTableId,
  onSelectTable,
}: FloorPlanGridProps) {
  return (
    <section className="rounded-2xl border border-[#E8DFD5] bg-white p-5 shadow-sm space-y-5">
      {/* Legenda Status Meja */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE9E1] pb-4">
        <h2 className="text-sm font-bold text-[#2C1A12]">
          Denah Okupansi Meja
        </h2>
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#6B5B53]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            Kosong / Siap
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse" />
            Terisi / Pesanan Aktif
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border-2 border-[#2C1A12] bg-[#FAF7F2]" />
            Dipilih
          </span>
        </div>
      </div>

      {/* Grid Kartu Meja */}
      {tables.length === 0 ? (
        <div className="py-10 text-center text-xs text-[#8C7B72]">
          Belum ada data meja untuk lantai ini.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {tables.map((table) => {
            const isSelected = selectedTableId === table.id;
            const occupied = Boolean(table.isOccupied);

            return (
              <button
                key={table.id}
                type="button"
                onClick={() => onSelectTable(table)}
                className={`group relative flex flex-col items-start rounded-xl border p-4 text-left transition cursor-pointer ${
                  isSelected
                    ? "border-2 border-[#2C1A12] bg-[#FAF7F2] shadow-sm"
                    : occupied
                    ? "border-red-200 bg-red-50/70 hover:border-red-300"
                    : "border-emerald-200 bg-emerald-50/60 hover:border-emerald-300"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-mono text-sm font-bold text-[#2C1A12]">
                    #{String(table.tableNumber).padStart(2, "0")}
                  </span>
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      occupied
                        ? "bg-red-500 animate-pulse"
                        : "bg-emerald-500"
                    }`}
                  />
                </div>

                <p className="mt-2 text-[11px] font-medium text-[#6B5B53] line-clamp-1">
                  {table.zoneName || `Lantai ${table.floor}`}
                </p>

                <div className="mt-3 flex w-full items-center justify-between text-[11px]">
                  <span
                    className={`font-semibold ${
                      occupied ? "text-red-700" : "text-emerald-700"
                    }`}
                  >
                    {occupied ? "Aktif" : "Kosong"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#8C7B72]">
                    <Users className="h-3 w-3" />
                    Lt {table.floor}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}