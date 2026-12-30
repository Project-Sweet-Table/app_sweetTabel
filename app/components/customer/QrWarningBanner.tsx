"use client";

import { AlertTriangle, QrCode, X } from "lucide-react";

interface QrWarningBannerProps {
  message: string | null;
  onRescan?: () => void;
  onDismiss?: () => void;
}

export function QrWarningBanner({
  message,
  onRescan,
  onDismiss,
}: QrWarningBannerProps) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="rounded-2xl border border-[#F3B8B0] bg-[#FDECEA] px-4 py-3.5 text-[#8C261B] shadow-xs"
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F8D0CA] text-[#8C261B]">
          <AlertTriangle className="h-4 w-4" />
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <div>
            <p className="text-xs sm:text-sm font-bold leading-snug">
              QR Meja Tidak Valid
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-[#7A2319]">
              {message}
            </p>
          </div>

          {onRescan && (
            <button
              type="button"
              onClick={onRescan}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2C1A12] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#472B1E] cursor-pointer"
            >
              <QrCode className="h-3.5 w-3.5 text-[#E5B880]" />
              <span>Pindai Ulang QR</span>
            </button>
          )}
        </div>

        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Tutup peringatan QR"
            className="rounded-lg p-1 text-[#8C261B]/80 transition hover:bg-[#F8D0CA] hover:text-[#8C261B] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}