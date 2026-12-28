"use client";

import { Building2, Layers, Umbrella } from "lucide-react";

export type FloorFilterValue = "ALL" | 1 | 2 | 3;

interface FloorTabsProps {
  selectedFloor: FloorFilterValue;
  onFloorChange: (floor: FloorFilterValue) => void;
  counts?: {
    all: number;
    floor1: number;
    floor2: number;
    floor3: number;
  };
}

export function FloorTabs({
  selectedFloor,
  onFloorChange,
  counts,
}: FloorTabsProps) {
  const tabs: {
    value: FloorFilterValue;
    label: string;
    subtitle: string;
    count?: number;
    icon: typeof Layers;
  }[] = [
    {
      value: "ALL",
      label: "Semua Lantai",
      subtitle: "12 Meja Aktif",
      count: counts?.all,
      icon: Layers,
    },
    {
      value: 1,
      label: "Lantai 1",
      subtitle: "Indoor Non-Smoking",
      count: counts?.floor1,
      icon: Building2,
    },
    {
      value: 2,
      label: "Lantai 2",
      subtitle: "Lounge & Sofa AC",
      count: counts?.floor2,
      icon: Building2,
    },
    {
      value: 3,
      label: "Lantai 3",
      subtitle: "Rooftop Berkanopi",
      count: counts?.floor3,
      icon: Umbrella,
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = selectedFloor === tab.value;

        return (
          <button
            key={String(tab.value)}
            type="button"
            onClick={() => onFloorChange(tab.value)}
            className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all ${
              isActive
                ? "bg-[#2C1A12] border-[#2C1A12] text-[#FDFBF7] shadow-sm"
                : "bg-white border-[#E5DDD3] text-[#2C1A12] hover:bg-[#FAF7F2]"
            }`}
          >
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                isActive
                  ? "bg-[#D7A86E]/20 text-[#D7A86E]"
                  : "bg-[#F3ECE2] text-[#5D4037]"
              }`}
            >
              <Icon className="h-4 w-4" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold truncate">{tab.label}</span>
                {typeof tab.count === "number" && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isActive
                        ? "bg-[#D7A86E] text-[#2C1A12]"
                        : "bg-[#EFE9E1] text-[#6B5B53]"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </div>
              <p
                className={`text-[11px] truncate ${
                  isActive ? "text-[#FDFBF7]/75" : "text-[#8C7B72]"
                }`}
              >
                {tab.subtitle}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}