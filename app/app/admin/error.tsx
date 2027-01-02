"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Admin route error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-[#E5DDD3] bg-white p-8 text-center shadow-sm space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
          <AlertTriangle className="h-7 w-7" />
        </div>
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-red-600">
            Error 500 • Gangguan Panel Admin
          </p>
          <h2 className="text-lg font-bold text-[#2C1A12]">
            Terjadi Kesalahan Saat Memuat Data
          </h2>
          <p className="text-sm text-[#6B5B53]">
            Koneksi ke server mungkin terputus sementara. Silakan coba muat
            ulang halaman ini.
          </p>
        </div>
        <Button
          type="button"
          onClick={reset}
          className="bg-[#2C1A12] text-white hover:bg-[#3F261B]"
        >
          <RotateCcw className="mr-1.5 h-4 w-4" />
          Coba Lagi
        </Button>
      </div>
    </div>
  );
}