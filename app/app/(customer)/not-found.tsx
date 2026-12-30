import Link from "next/link";
import { Coffee, Home, Utensils } from "lucide-react";

export default function CustomerNotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="rounded-3xl bg-white border border-[#E7D8C7] p-8 text-center shadow-md space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#F5ECE1] text-[#8B4E1B] mx-auto flex items-center justify-center">
          <Coffee className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="inline-block rounded-full bg-[#F5ECE1] px-3 py-1 text-[11px] font-bold tracking-wider text-[#8B4E1B] uppercase">
            Error 404 • Halaman Tidak Ditemukan
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-[#2C1810]">
            Oops, Meja atau Halaman Ini Tidak Tersedia
          </h1>
          <p className="text-xs sm:text-sm text-[#6B4F3B] leading-relaxed">
            Halaman yang Anda cari mungkin telah dipindahkan atau alamatnya
            salah ketik. Silakan kembali ke beranda untuk melihat menu kopi dan
            pastry SweetTable.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#2C1A12] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#472B1E] transition"
          >
            <Home className="w-4 h-4 text-[#F3D5A5]" />
            <span>Kembali ke Beranda</span>
          </Link>

          <Link
            href="/overview"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-[#D8C7B4] bg-[#FFFDF9] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#2C1A12] hover:bg-[#F5ECE1] transition"
          >
            <Utensils className="w-4 h-4 text-[#8B4E1B]" />
            <span>Lihat Overview Cafe</span>
          </Link>
        </div>
      </div>
    </div>
  );
}