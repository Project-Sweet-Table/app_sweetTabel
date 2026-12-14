import Link from 'next/link';
import { ArrowLeft, Coffee, Croissant } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#2C1810] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full rounded-3xl bg-white border border-[#E5D3BF] p-8 text-center shadow-lg space-y-5">
        <div className="mx-auto w-16 h-16 rounded-2xl bg-[#2C1A12] text-[#F3D5A5] flex items-center justify-center gap-1 shadow-sm">
          <Coffee className="w-6 h-6" />
          <Croissant className="w-5 h-5" />
        </div>

        <div className="space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-[#F5ECE1] text-[#8B4E1B] text-xs font-bold tracking-wider">
            ERROR 404
          </span>
          <h1 className="text-2xl font-bold text-[#2C1810]">
            Meja atau Halaman Tidak Ditemukan
          </h1>
          <p className="text-xs sm:text-sm text-[#6B4F3B] leading-relaxed">
            Maaf, halaman yang Anda tuju sepertinya belum diseduh atau alamat tautannya keliru. Mari kembali ke beranda untuk melihat menu hangat kami.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#2C1A12] text-white text-sm font-semibold hover:bg-[#472B1E] transition"
        >
          <ArrowLeft className="w-4 h-4 text-[#F3D5A5]" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>
    </div>
  );
}
