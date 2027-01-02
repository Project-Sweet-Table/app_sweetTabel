"use client";

import { Check, Copy, Printer, QrCode, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { AdminTableInfo } from "@/lib/admin-types";

interface TableQrModalProps {
  table: AdminTableInfo | null;
  onClose: () => void;
}

export function TableQrModal({ table, onClose }: TableQrModalProps) {
  const [copied, setCopied] = useState(false);

  if (!table) return null;

  const origin =
    typeof window !== "undefined"
      ? window.location.origin
      : "http://localhost:3000";
  const token = table.qrToken || `qr-meja-${table.tableNumber}`;
  const qrUrl = `${origin}/?table=${table.tableNumber}&token=${token}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(qrUrl);
      setCopied(true);
      toast.success(`Link QR Meja #${table.tableNumber} berhasil disalin.`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Gagal menyalin tautan QR ke clipboard.");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="table-qr-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
    >
      <div className="w-full max-w-sm rounded-2xl border border-[#E8DFD5] bg-white shadow-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EFE9E1] bg-[#FAF7F2] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2C1A12] text-white">
              <QrCode className="h-4 w-4" />
            </div>
            <div>
              <h3
                id="table-qr-title"
                className="text-sm font-bold text-[#2C1A12]"
              >
                QR Code Meja #{String(table.tableNumber).padStart(2, "0")}
              </h3>
              <p className="text-[11px] text-[#8C7B72]">
                {table.zoneName || `Lantai ${table.floor}`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal QR meja"
            className="rounded-full p-1 text-[#8C7B72] hover:bg-[#EFE9E1] hover:text-[#2C1A12]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Konten QR Preview */}
        <div className="p-6 text-center space-y-4">
          <div className="mx-auto flex h-44 w-44 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#C68B59] bg-[#FDFBF7] p-4">
            <QrCode className="h-24 w-24 text-[#2C1A12]" />
            <p className="mt-2 font-mono text-[10px] font-semibold text-[#8B4E1B]">
              MEJA #{String(table.tableNumber).padStart(2, "0")} • LT{" "}
              {table.floor}
            </p>
          </div>

          <div className="rounded-xl border border-[#EFE9E1] bg-[#FAF7F2] px-3 py-2 text-left">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[#8C7B72]">
              Tautan Pemesanan Meja
            </p>
            <p className="mt-1 break-all font-mono text-[11px] text-[#2C1A12]">
              {qrUrl}
            </p>
          </div>

          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopy}
              className="flex-1 border-[#E5DDD3] text-[#2C1A12] hover:bg-[#F3ECE2]"
            >
              {copied ? (
                <>
                  <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-600" />
                  Tersalin
                </>
              ) : (
                <>
                  <Copy className="mr-1.5 h-3.5 w-3.5" />
                  Salin Link
                </>
              )}
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={handlePrint}
              className="flex-1 bg-[#2C1A12] text-white hover:bg-[#3E2723]"
            >
              <Printer className="mr-1.5 h-3.5 w-3.5" />
              Cetak
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}