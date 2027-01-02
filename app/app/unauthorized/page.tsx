import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FDFBF7] px-4">
      <div className="w-full max-w-md rounded-2xl border border-[#E5DDD3] bg-white p-8 text-center shadow-sm space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-700">
          <ShieldAlert className="h-7 w-7" />
        </div>
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
            Error 403 • Akses Ditolak
          </p>
          <h1 className="text-xl font-bold text-[#2C1A12]">
            Anda Tidak Memiliki Izin
          </h1>
          <p className="text-sm text-[#6B5B53]">
            Halaman ini khusus untuk peran Admin SweetTable. Silakan kembali ke
            dashboard atau login menggunakan akun yang sesuai.
          </p>
        </div>
        <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:justify-center">
          <Button asChild className="bg-[#2C1A12] text-white hover:bg-[#3F261B]">
            <Link href="/admin/dashboard">
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              Kembali ke Dashboard
            </Link>
          </Button>
          <Button asChild variant="outline" className="border-[#E5DDD3]">
            <Link href="/admin/login">Ganti Akun</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}