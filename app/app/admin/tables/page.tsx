"use client";

import { useMemo, useState } from "react";
import useSWR from "swr";
import { RefreshCw, WifiOff } from "lucide-react";
import { toast } from "sonner";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";
import {
  FloorTabs,
  type FloorFilterValue,
} from "@/components/admin/FloorTabs";
import { FloorPlanGrid } from "@/components/admin/FloorPlanGrid";
import { TableDetailPanel } from "@/components/admin/TableDetailPanel";
import { TableQrModal } from "@/components/admin/TableQrModal";
import { Button } from "@/components/ui/button";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { adminApi, extractApiErrorMessage } from "@/lib/api";
import { DUMMY_TABLES } from "@/lib/admin-dummy";
import type { AdminTableInfo } from "@/lib/admin-types";

const fetchTables = async (url: string): Promise<AdminTableInfo[]> => {
  const { data } = await adminApi.get(url);
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  return [];
};

export default function AdminTablesPage() {
  useAdminAuth(false);

  const {
    data: apiTables,
    error,
    isLoading,
    isValidating,
    mutate,
  } = useSWR<AdminTableInfo[]>("/tables", fetchTables, {
    refreshInterval: 5000,
    shouldRetryOnError: false,
  });

  const [localTables, setLocalTables] = useState<AdminTableInfo[]>(
    DUMMY_TABLES as AdminTableInfo[]
  );
  const [selectedFloor, setSelectedFloor] = useState<FloorFilterValue>(1);
  const [selectedTableId, setSelectedTableId] = useState<number | null>(null);
  const [qrModalTable, setQrModalTable] = useState<AdminTableInfo | null>(
    null
  );
  const [isResetting, setIsResetting] = useState(false);

  const safeApiTables = Array.isArray(apiTables) ? apiTables : [];
  const isUsingFallback =
    Boolean(error) || (!isLoading && safeApiTables.length === 0);
  const tables = isUsingFallback ? localTables : safeApiTables;

  const floorTables = useMemo(() => {
    if (selectedFloor === "ALL") return tables;
    return tables.filter((t) => t.floor === selectedFloor);
  }, [tables, selectedFloor]);

  const selectedTable = useMemo(
    () => tables.find((t) => t.id === selectedTableId) ?? null,
    [tables, selectedTableId]
  );

  const handleResetTable = async (table: AdminTableInfo) => {
    setIsResetting(true);
    try {
      await adminApi.patch(`/tables/${table.id}`, { isOccupied: false });
      await mutate();
      toast.success(`Meja #${table.tableNumber} berhasil dikosongkan.`);
    } catch (err) {
      const message = extractApiErrorMessage(
        err,
        "Gagal mereset status meja."
      );
      if (message.includes("tidak dapat dijangkau")) {
        setLocalTables((prev) =>
          prev.map((item) =>
            item.id === table.id ? { ...item, isOccupied: false } : item
          )
        );
        toast.info(
          `Mode preview: Meja #${table.tableNumber} dikosongkan secara lokal.`
        );
      } else {
        toast.error(message);
      }
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FAF7F2]">
      <AdminSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader
          title="Daftar Meja 3 Lantai"
          subtitle="Pantau okupansi 12 meja, cetak QR Code, dan reset meja secara manual."
        />

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {isUsingFallback ? (
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
                <WifiOff className="h-3.5 w-3.5" />
                Backend offline — menampilkan denah dummy
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Terhubung ke API denah meja
              </div>
            )}

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => mutate()}
              disabled={isValidating}
              className="border-[#E5DDD3] bg-white text-[#2C1A12] hover:bg-[#F3ECE2]"
            >
              <RefreshCw
                className={`mr-1.5 h-3.5 w-3.5 ${
                  isValidating ? "animate-spin" : ""
                }`}
              />
              Sinkronkan Denah
            </Button>
          </div>

                    <FloorTabs
            selectedFloor={selectedFloor}
            onFloorChange={(floor: FloorFilterValue) => {
              setSelectedFloor(floor);
              setSelectedTableId(null);
            }}
          />


          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <FloorPlanGrid
                tables={floorTables}
                selectedTableId={selectedTableId}
                onSelectTable={(table) => setSelectedTableId(table.id)}
              />
            </div>
            <div>
              <TableDetailPanel
                table={selectedTable}
                isResetting={isResetting}
                onResetTable={handleResetTable}
                onOpenQr={setQrModalTable}
              />
            </div>
          </div>
        </main>
      </div>

      <TableQrModal
        table={qrModalTable}
        onClose={() => setQrModalTable(null)}
      />
    </div>
  );
}
