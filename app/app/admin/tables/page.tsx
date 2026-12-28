"use client";

import { useMemo, useState } from "react";
import useSWR from "swr";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";
import {
  FloorTabs,
  type FloorFilterValue,
} from "@/components/admin/FloorTabs";
import {
  FloorPlanGrid,
  type AdminTableItem,
} from "@/components/admin/FloorPlanGrid";
import { TableDetailPanel } from "@/components/admin/TableDetailPanel";
import { API_BASE_URL } from "@/lib/api";
import { DUMMY_ORDERS, DUMMY_TABLES } from "@/lib/admin-dummy";
import type { AdminOrder } from "@/lib/admin-types";

const fetcher = async (url: string): Promise<AdminTableItem[]> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Gagal mengambil data meja");
  const json = await res.json();
  return Array.isArray(json) ? json : (json.data ?? []);
};

export default function AdminTablesPage() {
  const { data: apiTables, mutate } = useSWR<AdminTableItem[]>(
    `${API_BASE_URL}/tables`,
    fetcher,
    { shouldRetryOnError: false }
  );

  const [localTables, setLocalTables] = useState<AdminTableItem[]>(
    DUMMY_TABLES as AdminTableItem[]
  );
  const [selectedFloor, setSelectedFloor] = useState<FloorFilterValue>("ALL");
  const [selectedTableId, setSelectedTableId] = useState<number | null>(null);

  const isUsingApi = Array.isArray(apiTables) && apiTables.length > 0;
  const tables = isUsingApi ? apiTables : localTables;

  const counts = useMemo(
    () => ({
      all: tables.length,
      floor1: tables.filter((t) => t.floor === 1).length,
      floor2: tables.filter((t) => t.floor === 2).length,
      floor3: tables.filter((t) => t.floor === 3).length,
    }),
    [tables]
  );

  const occupiedCount = useMemo(
    () => tables.filter((t) => t.isOccupied).length,
    [tables]
  );

  const filteredTables = useMemo(() => {
    if (selectedFloor === "ALL") return tables;
    return tables.filter((t) => t.floor === selectedFloor);
  }, [tables, selectedFloor]);

  const selectedTable = useMemo(
    () => tables.find((t) => t.id === selectedTableId) ?? null,
    [tables, selectedTableId]
  );

  const activeOrderForSelected = useMemo<AdminOrder | null>(() => {
    if (!selectedTable || !selectedTable.isOccupied) return null;
    return (
      DUMMY_ORDERS.find(
        (o) =>
          o.tableNumber === selectedTable.tableNumber &&
          o.status !== "COMPLETED"
      ) ?? null
    );
  }, [selectedTable]);

  const handleResetTable = async (table: AdminTableItem) => {
    const confirmed = window.confirm(
      `Kosongkan dan reset status Meja #${String(table.tableNumber).padStart(2, "0")}?`
    );
    if (!confirmed) return;

    setLocalTables((prev) =>
      prev.map((item) =>
        item.id === table.id ? { ...item, isOccupied: false } : item
      )
    );

    if (isUsingApi) {
      try {
        await fetch(`${API_BASE_URL}/tables/${table.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isOccupied: false }),
        });
        await mutate();
      } catch {
        // Tetap tampilkan hasil reset lokal jika endpoint PATCH meja belum tersedia
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8F7F4]">
      <AdminSidebar />

      <div className="flex-1 min-w-0 flex flex-col">
        <AdminHeader
          title="Daftar & Denah Meja"
          subtitle={
            isUsingApi
              ? "Terhubung langsung ke API Backend SweetTable (Ruko 3 Lantai)"
              : "Mode Preview Data Dummy — 12 Meja Ruko 3 Lantai"
          }
          rightAction={
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E5DDD3] px-3 py-1.5 text-sm font-medium text-[#2C1A12] shadow-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              <span>
                {occupiedCount}/{tables.length} Meja Terisi
              </span>
            </div>
          }
        />

        <main className="p-6 space-y-5">
          <FloorTabs
            selectedFloor={selectedFloor}
            onFloorChange={setSelectedFloor}
            counts={counts}
          />

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-5 items-start">
            <div className="xl:col-span-3">
              <FloorPlanGrid
                tables={filteredTables}
                onSelectTable={(table) => setSelectedTableId(table.id)}
                onResetTable={handleResetTable}
              />
            </div>

            <div className="xl:col-span-1 xl:sticky xl:top-6">
              <TableDetailPanel
                table={selectedTable}
                activeOrder={activeOrderForSelected}
                onClose={() => setSelectedTableId(null)}
                onResetTable={handleResetTable}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}