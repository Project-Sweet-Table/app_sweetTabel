"use client";

import { Lock, MapPin, RotateCcw } from "lucide-react";
import { TABLE_OPTIONS } from "@/lib/customer-dummy";
import type { TableSession } from "@/lib/table-session";

interface TableSelectorProps {
  session: TableSession | null;
  selectedValue: string;
  onChange: (value: string) => void;
  onResetSession?: () => void;
}

export function TableSelector({
  session,
  selectedValue,
  onChange,
  onResetSession,
}: TableSelectorProps) {
  const isLockedByQr = session?.source === "QR";
  const lockedLabel = session
    ? `Lantai ${session.floor} - Meja #${String(session.tableNumber).padStart(
        2,
        "0"
      )}`
    : "";

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="table-location"
          className="flex items-center gap-1.5 text-xs font-semibold text-[#3B2314]"
        >
          <MapPin className="h-3.5 w-3.5 text-[#8B4E1B]" />
          <span>
            Lokasi Meja / Lantai <span className="text-[#B83B2B]">*</span>
          </span>
        </label>

        {isLockedByQr && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F5E6D3] px-2 py-0.5 text-[10px] font-semibold text-[#8B4E1B]">
            <Lock className="h-2.5 w-2.5" />
            Terkunci via QR
          </span>
        )}
      </div>

      <select
        id="table-location"
        value={isLockedByQr ? lockedLabel : selectedValue}
        disabled={isLockedByQr}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C87D32] ${
          isLockedByQr
            ? "cursor-not-allowed border-[#C87D32] bg-[#FBF3E8] font-medium text-[#2C1A12]"
            : "border-[#D8C7B4] bg-[#FFFDF9] text-[#2C1810]"
        }`}
      >
        {TABLE_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {isLockedByQr && session && (
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <p className="text-[11px] text-[#6B4F3B] truncate">
            {session.zoneName}
          </p>
          {onResetSession && (
            <button
              type="button"
              onClick={onResetSession}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8B4E1B] hover:underline shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Ganti Meja
            </button>
          )}
        </div>
      )}
    </div>
  );
}