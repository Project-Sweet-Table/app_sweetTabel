"use client";

import { Suspense } from "react";
import Link from "next/link";
import {
  Building2,
  Clock,
  Coffee,
  Laptop,
  Lock,
  QrCode,
  ShoppingBag,
  Sparkles,
  Wifi,
} from "lucide-react";
import { useTableSession } from "@/hooks/useTableSession";

const ORDERING_STEPS = [
  {
    step: "01",
    title: "Pilih Menu Favorit",
    description:
      'Jelajahi Paket Hemat, menu Signature, kopi house-blend, pastry hangat, dan dessert lalu klik "+ Tambah".',
    icon: Coffee,
  },
  {
    step: "02",
    title: "Tentukan Meja atau Scan QR",
    description:
      'Pengguna Desktop dapat memilih langsung lokasi meja (Lantai 1–3) atau Takeaway di panel keranjang. Pengguna HP cukup tekan tombol "Scan QR" di navbar.',
    icon: QrCode,
  },
  {
    step: "03",
    title: "Bayar Digital & Nikmati",
    description:
      "Isi Nama Pemesan, pilih QRIS, E-Wallet, atau Virtual Account, selesaikan pembayaran, dan pesanan segera diantar ke meja Anda.",
    icon: ShoppingBag,
  },
];

const FLOOR_INFO = [
  {
    floor: "Lantai 1",
    name: "Artisan Bakery Counter & Express Area",
    tables: "Meja #01 – #04",
    highlights:
      "Aroma roti panggang segar, display pastry, dan area duduk cepat.",
    badge: "Ramah Takeaway & Singgah",
  },
  {
    floor: "Lantai 2",
    name: "Cozy Dine-In & Work Space",
    tables: "Meja #05 – #08",
    highlights:
      "Stopkontak di setiap meja, Wi-Fi cepat, pencahayaan hangat untuk bekerja atau diskusi.",
    badge: "Favorit WFC & Meeting",
  },
  {
    floor: "Lantai 3",
    name: "Semi-Outdoor Lounge & Rooftop",
    tables: "Meja #09 – #12",
    highlights:
      "Area santai sore hingga malam dengan sirkulasi udara terbuka dan suasana tenang.",
    badge: "Santai Sore & Komunitas",
  },
];

function OverviewContent() {
  const { session } = useTableSession();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* Banner Sinkronisasi Sesi Meja Lintas Halaman */}
      {session ? (
        <div className="rounded-2xl border border-[#C87D32] bg-[#FBF3E8] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#2C1A12] text-[#F3D5A5] flex items-center justify-center shrink-0">
              {session.source === "QR" ? (
                <Lock className="w-4 h-4" />
              ) : (
                <QrCode className="w-4 h-4" />
              )}
            </div>
            <div>
              <p className="text-xs font-bold text-[#2C1A12]">
                Sesi Aktif: Meja #{String(session.tableNumber).padStart(2, "0")}{" "}
                • Lantai {session.floor}
              </p>
              <p className="text-[11px] text-[#6B4F3B]">
                {session.zoneName} (
                {session.source === "QR"
                  ? "Terkunci via Scan QR"
                  : "Dipilih Manual"}
                )
              </p>
            </div>
          </div>

          <Link
            href="/#pesanan-meja"
            className="inline-flex items-center justify-center rounded-xl bg-[#2C1A12] px-4 py-2 text-xs font-semibold text-white hover:bg-[#472B1E] transition whitespace-nowrap"
          >
            Kembali ke Pesanan Meja
          </Link>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#E2D0BA] bg-white px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#6B4F3B]">
          <span>
            Belum ada meja yang dipilih. Anda bisa memilih meja di keranjang
            atau memindai QR di meja Anda.
          </span>
          <Link
            href="/"
            className="font-semibold text-[#2C1A12] hover:underline whitespace-nowrap"
          >
            Buka Katalog Menu →
          </Link>
        </div>
      )}

      {/* Profil SweetTable */}
      <section className="rounded-3xl bg-gradient-to-br from-[#2C1A12] to-[#4D2E1F] text-[#FAF5EE] p-6 sm:p-10 shadow-lg">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#472B1E] border border-[#653F2D] px-3 py-1 text-xs text-[#F3D5A5]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Tentang SweetTable</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            SweetTable — Artisan Bakery &amp; Coffee
          </h1>
          <p className="text-sm sm:text-base text-[#E5D5C5] leading-relaxed">
            SweetTable hadir sebagai ruang singgah hangat berlantai tiga yang
            memadukan racikan kopi arabika Nusantara dengan artisan pastry
            panggang harian. Dari croissant mentega Prancis hingga brioche
            cokelat lumer, setiap sajian dibuat segar setiap pagi untuk menemani
            waktu kerja, obrolan santai, maupun istirahat singkat Anda.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#C87D32] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold hover:bg-[#B26B25] transition"
            >
              <Coffee className="w-4 h-4" />
              <span>Lihat Menu &amp; Pesan Sekarang</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Panduan 3 Langkah Pemesanan */}
      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-bold text-[#2C1810]">
            Panduan 3 Langkah Pemesanan
          </h2>
          <p className="text-xs sm:text-sm text-[#6B4F3B] mt-1">
            Praktis untuk pengunjung di tempat (Dine-In) maupun dibawa pulang
            (Takeaway)
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ORDERING_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl bg-white border border-[#E7D8C7] p-5 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#F5ECE1] text-[#2C1A12] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold tracking-widest text-[#C87D32]">
                    LANGKAH {item.step}
                  </span>
                </div>
                <h3 className="font-semibold text-base text-[#2C1810]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B4F3B] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl bg-[#F5ECE1] border border-[#E2D0BA] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#4A2E1B]">
          <div className="flex items-center gap-2.5">
            <Laptop className="w-4 h-4 text-[#8B4E1B] shrink-0" />
            <span>
              <strong>Mode Desktop:</strong> Pilih langsung meja di dropdown
              Lokasi Meja pada panel keranjang.
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <QrCode className="w-4 h-4 text-[#8B4E1B] shrink-0" />
            <span>
              <strong>Mode Mobile:</strong> Ketuk tombol <em>Scan QR</em> di
              kanan atas navbar.
            </span>
          </div>
        </div>
      </section>

      {/* Jam Operasional & Info 3 Lantai Ruko */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 rounded-2xl bg-[#2C1A12] text-[#FAF5EE] p-6 space-y-4 shadow-md">
          <div className="flex items-center gap-2.5">
            <Clock className="w-5 h-5 text-[#F3D5A5]" />
            <h2 className="text-lg font-bold text-white">Jam Operasional</h2>
          </div>
          <div className="space-y-2.5 text-xs sm:text-sm border-t border-[#462B1E] pt-4">
            <div className="flex justify-between">
              <span className="text-[#D7C3AE]">Senin – Jumat</span>
              <span className="font-semibold text-white">
                07.00 – 22.00 WIB
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#D7C3AE]">Sabtu – Minggu</span>
              <span className="font-semibold text-white">
                07.00 – 23.00 WIB
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#D7C3AE]">Batch Pastry Pagi</span>
              <span className="font-semibold text-[#F3D5A5]">07.00 WIB</span>
            </div>
          </div>
          <div className="rounded-xl bg-[#3E2418] border border-[#5C3726] p-3.5 flex items-center gap-2.5 text-xs text-[#E5D5C5]">
            <Wifi className="w-4 h-4 text-[#F3D5A5] shrink-0" />
            <span>
              Wi-Fi berkecepatan tinggi tersedia gratis di seluruh lantai.
            </span>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#8B4E1B]" />
            <h2 className="text-xl font-bold text-[#2C1810]">
              Informasi 3 Lantai Ruko SweetTable
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {FLOOR_INFO.map((item) => (
              <div
                key={item.floor}
                className="rounded-2xl bg-white border border-[#E7D8C7] p-5 shadow-xs flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C87D32]">
                      {item.floor}
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#F5ECE1] text-[#5C402D]">
                      {item.tables}
                    </span>
                  </div>
                  <h3 className="font-semibold text-sm text-[#2C1810]">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#6B4F3B] leading-relaxed">
                    {item.highlights}
                  </p>
                </div>
                <div className="pt-2 border-t border-[#F3EAE0] text-[11px] font-medium text-[#8B4E1B]">
                  {item.badge}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function OverviewPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 text-center text-sm text-[#6B4F3B]">
          Memuat informasi SweetTable...
        </div>
      }
    >
      <OverviewContent />
    </Suspense>
  );
}