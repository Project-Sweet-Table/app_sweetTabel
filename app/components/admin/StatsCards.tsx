import { Clock, ChefHat, Truck, LayoutGrid } from "lucide-react";
import type { AdminOrder } from "@/lib/admin-types";

interface StatsCardsProps {
  orders: AdminOrder[];
  occupiedTablesCount: number;
  totalTables?: number;
}

export function StatsCards({
  orders,
  occupiedTablesCount,
  totalTables = 12,
}: StatsCardsProps) {
  const pendingCount = orders.filter((o) => o.status === "PENDING").length;
  const processingCount = orders.filter(
    (o) => o.status === "PROCESSING"
  ).length;
  const deliveredCount = orders.filter((o) => o.status === "DELIVERED").length;

  const stats = [
    {
      label: "Pesanan Baru",
      value: pendingCount,
      helper: "Menunggu proses dapur",
      icon: Clock,
      iconWrap: "bg-red-100 text-red-700",
      borderColor: "border-red-200/70",
    },
    {
      label: "Dibuat Koki",
      value: processingCount,
      helper: "Sedang disiapkan",
      icon: ChefHat,
      iconWrap: "bg-amber-100 text-amber-800",
      borderColor: "border-amber-200/70",
    },
    {
      label: "Diantar Waiter",
      value: deliveredCount,
      helper: "Dalam pengantaran",
      icon: Truck,
      iconWrap: "bg-blue-100 text-blue-700",
      borderColor: "border-blue-200/70",
    },
    {
      label: "Meja Terisi",
      value: `${occupiedTablesCount}/${totalTables}`,
      helper: "Ruko 3 lantai aktif",
      icon: LayoutGrid,
      iconWrap: "bg-emerald-100 text-emerald-700",
      borderColor: "border-emerald-200/70",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className={`rounded-2xl border ${item.borderColor} bg-white p-5 shadow-xs transition-shadow hover:shadow-sm`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#6B5447]">
                  {item.label}
                </p>
                <p className="mt-2 font-mono text-2xl font-bold text-[#2C1A12]">
                  {item.value}
                </p>
                <p className="mt-1 text-[11px] text-[#8F706A]">
                  {item.helper}
                </p>
              </div>
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.iconWrap}`}
              >
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}