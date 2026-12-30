"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";

interface CustomerErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function CustomerError({ error, reset }: CustomerErrorProps) {
  useEffect(() => {
    console.error("Customer Error Boundary:", error);
  }, [error]);

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="rounded-3xl bg-white border border-[#E7D8C7] p-8 text-center shadow-md space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#FDECEA] text-[#8C261B] mx-auto flex items-center justify-center">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="inline-block rounded-full bg-[#F5ECE1] px-3 py-1 text-[11px] font-bold tracking-wider text-[#8B4E1B] uppercase">
            Error 500 • Gangguan Halaman
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-[#2C1810]">
            Maaf, Terjadi Kendala di SweetTable
          </h1>
          <p className="text-xs sm:text-sm text-[#6B4F3B] leading-relaxed">
            Halaman menu sedang mengalami gangguan sementara. Silakan coba muat
            ulang halaman ini atau kembali ke beranda utama.
          </p>
          {error.digest && (
            <p className="text-[11px] font-mono text-[#9A806D]">
              Kode Referensi: {error.digest}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#2C1A12] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#472B1E] transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-[#F3D5A5]" />
            <span>Coba Lagi</span>
          </button>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-[#D8C7B4] bg-[#FFFDF9] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#2C1A12] hover:bg-[#F5ECE1] transition"
          >
            <Home className="w-4 h-4 text-[#8B4E1B]" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    </div>
  );
}