"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, QrCode, X } from "lucide-react";
import { CAFE_TABLES } from "@/lib/table-session";

interface QrScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QrScannerModal({ isOpen, onClose }: QrScannerModalProps) {
  const router = useRouter();
  const [selectedTableNumber, setSelectedTableNumber] = useState<number>(3);

  if (!isOpen) return null;

  const selectedTable =
    CAFE_TABLES.find((t) => t.tableNumber === selectedTableNumber) ??
    CAFE_TABLES[0];

  const handleConfirmScan = () => {
    onClose();
    router.push(
      `/?table=${selectedTable.tableNumber}&token=${encodeURIComponent(
        selectedTable.qrToken
      )}#pesanan-meja`
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="w-full max-w-sm rounded-2xl bg-[#FFFDF9] border border-[#E6D8C7] text-[#2C1810] shadow-2xl overflow-hidden">
        {/* Header Modal */}
        <div className="bg-[#2C1A12] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Camera className="w-4 h-4 text-[#E5B880]" />
            <h2 id="qr-modal-title" className="font-semibold text-sm">
              Simulasi Scan QR Meja
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal scan QR"
            className="p-1 rounded-lg text-[#D7C3AE] hover:text-white hover:bg-[#472B1E] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body Modal */}
        <div className="p-5 space-y-4">
          <div className="relative mx-auto w-52 h-52 rounded-2xl bg-[#1D110C] flex flex-col items-center justify-center overflow-hidden border-2 border-[#C87D32]/60">
            <div className="absolute inset-4 border-2 border-dashed border-[#E5B880]/70 rounded-xl" />
            <div className="absolute inset-x-6 top-1/2 h-0.5 bg-[#C87D32] shadow-[0_0_12px_#C87D32]" />
            <QrCode className="w-16 h-16 text-[#F5E6D3]/90 relative z-10" />
            <span className="mt-2 text-[11px] text-[#D7C3AE] relative z-10">
              Kamera QR Aktif (Simulasi)
            </span>
          </div>

          <p className="text-xs text-[#6B4F3B] text-center leading-relaxed">
            Pilih nomor meja yang tertera pada stiker QR meja Anda. Sistem akan
            memvalidasi token QR dan mengunci meja secara otomatis.
          </p>

          <div className="space-y-1.5">
            <label
              htmlFor="qr-table-select"
              className="block text-xs font-semibold text-[#3B2314]"
            >
              Target Meja &amp; Lantai
            </label>
            <select
              id="qr-table-select"
              value={selectedTableNumber}
              onChange={(e) => setSelectedTableNumber(Number(e.target.value))}
              className="w-full rounded-xl border border-[#D8C7B4] bg-white px-3 py-2 text-sm text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#C87D32]"
            >
              {CAFE_TABLES.map((table) => (
                <option key={table.id} value={table.tableNumber}>
                  Lantai {table.floor} — Meja #
                  {String(table.tableNumber).padStart(2, "0")}
                </option>
              ))}
            </select>
            <p className="text-[11px] font-mono text-[#7D614D]">
              Token: {selectedTable.qrToken}
            </p>
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-[#D8C7B4] text-xs font-medium text-[#5C402D] hover:bg-[#F5ECE1] transition cursor-pointer"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleConfirmScan}
              className="flex-1 py-2.5 rounded-xl bg-[#2C1A12] text-white text-xs font-semibold hover:bg-[#472B1E] transition cursor-pointer"
            >
              Kunci Meja #{String(selectedTable.tableNumber).padStart(2, "0")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}