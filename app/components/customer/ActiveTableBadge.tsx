"use client";

import { Lock, QrCode, X } from "lucide-react";
import type { TableSession } from "@/lib/table-session";

interface ActiveTableBadgeProps {
  session: TableSession | null;
  onReset?: () => void;
  onOpenScanner?: () => void;
}

export function ActiveTableBadge({
  session,
  onReset,
  onOpenScanner,
}: ActiveTableBadgeProps) {
  if (!session) {
    return (
      <button
        type="button"
        onClick={onOpenScanner}
        className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#653F2D] bg-[#472B1E] px-3 py-1.5 text-xs font-medium text-[#F5E6D3] hover:bg-[#5A3720] transition cursor-pointer"
      >
        <QrCode className="h-3.5 w-3.5 text-[#E5B880]" />
        <span>Pilih Meja di Keranjang</span>
      </button>
    );
  }

  const tableLabel = `#${String(session.tableNumber).padStart(2, "0")}`;
  const isQr = session.source === "QR";

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${
        isQr
          ? "border-[#C87D32] bg-[#1F120C] text-[#F5E6D3]"
          : "border-[#653F2D] bg-[#472B1E] text-[#F5E6D3]"
      }`}
    >
      {isQr ? (
        <Lock className="h-3 w-3 shrink-0 text-[#E5B880]" />
      ) : (
        <QrCode className="h-3.5 w-3.5 shrink-0 text-[#E5B880]" />
      )}

      <span className="whitespace-nowrap">
        Meja {tableLabel}
        <span className="hidden md:inline text-[#D7C3AE]">
          {" "}
          • Lt. {session.floor}
        </span>
      </span>

      {onReset && (
        <button
          type="button"
          onClick={onReset}
          title="Ganti / Reset Meja"
          aria-label="Reset sesi meja"
          className="ml-0.5 rounded-full p-0.5 text-[#D7C3AE] hover:bg-white/10 hover:text-white transition cursor-pointer"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </div>
  );
}
