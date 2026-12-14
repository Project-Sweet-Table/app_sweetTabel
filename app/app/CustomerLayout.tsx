<<<<<<< HEAD
'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Camera, Coffee, QrCode, ShoppingBag, X } from 'lucide-react';
import { TABLE_OPTIONS } from '../lib/customer-dummy';

const DINE_IN_TABLES = TABLE_OPTIONS.filter((opt) => Boolean(opt.tableNumber));
=======
import React from "react";
>>>>>>> c1b542117fb477c969e65c61060ba25f87a122b8

export default function CustomerLayout({
  children,
}: {
<<<<<<< HEAD
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [cartCount, setCartCount] = useState(0);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [simulatedTable, setSimulatedTable] = useState(
    DINE_IN_TABLES[4]?.tableNumber ?? '05',
  );

  useEffect(() => {
    const syncFromStorage = () => {
      try {
        const raw = window.localStorage.getItem('sweettable_cart');
        if (!raw) {
          setCartCount(0);
          return;
        }
        const parsed = JSON.parse(raw) as Record<string, number>;
        const total = Object.values(parsed).reduce(
          (sum, qty) => sum + (typeof qty === 'number' && qty > 0 ? qty : 0),
          0,
        );
        setCartCount(total);
      } catch {
        setCartCount(0);
      }
    };

    syncFromStorage();

    const handleCartEvent = (event: Event) => {
      const customEvent = event as CustomEvent<number>;
      if (typeof customEvent.detail === 'number') {
        setCartCount(customEvent.detail);
      } else {
        syncFromStorage();
      }
    };

    window.addEventListener('sweettable-cart-count', handleCartEvent);
    window.addEventListener('storage', syncFromStorage);
    return () => {
      window.removeEventListener('sweettable-cart-count', handleCartEvent);
      window.removeEventListener('storage', syncFromStorage);
    };
  }, []);

  const navLinks = [
    { label: 'Beranda', href: '/' },
    { label: 'Overview Cafe', href: '/overview' },
    { label: 'Hubungi Kami', href: '/contact' },
  ];

  const handleConfirmQrSimulation = () => {
    setIsQrModalOpen(false);
    router.push(`/?table=${simulatedTable}#pesanan-meja`);
  };

  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#2C1810] flex flex-col">
      {/* Sticky Navbar Espresso */}
      <header className="sticky top-0 z-40 bg-[#2C1A12] text-[#FAF5EE] border-b border-[#462B1E] shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Logo SweetTable */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-lg bg-[#472B1E] border border-[#653F2D] flex items-center justify-center text-[#F3D5A5]">
              <Coffee className="w-4 h-4" />
            </div>
            <div className="leading-tight">
              <div className="font-semibold text-sm sm:text-base tracking-tight text-white">
                SweetTable
              </div>
              <div className="text-[11px] text-[#D7C3AE]">
                Artisan Bakery &amp; Coffee
              </div>
            </div>
          </Link>

          {/* 3 Tautan Navigasi Utama (Desktop) */}
          <nav
            aria-label="Navigasi Pelanggan"
            className="hidden sm:flex items-center gap-1.5"
          >
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm transition ${
                    isActive
                      ? 'bg-[#5A3720] text-white font-medium'
                      : 'text-[#E5D5C5] hover:text-white hover:bg-[#41271B]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Kanan Navbar: Tombol Scan QR (Mobile) & Badge Keranjang */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsQrModalOpen(true)}
              className="md:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#472B1E] border border-[#653F2D] text-[#F5E6D3] text-xs font-medium hover:bg-[#5A3720] transition cursor-pointer"
            >
              <QrCode className="w-3.5 h-3.5 text-[#E5B880]" />
              <span>Scan QR Meja</span>
            </button>

            <Link
              href="/#pesanan-meja"
              aria-label="Keranjang Pesanan"
              className="relative w-9 h-9 rounded-lg bg-[#472B1E] border border-[#653F2D] flex items-center justify-center text-[#F5E6D3] hover:bg-[#5A3720] transition"
            >
              <ShoppingBag className="w-4 h-4" />
              <span
                id="header-cart-badge"
                className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C87D32] text-white text-[10px] font-bold flex items-center justify-center"
              >
                {cartCount}
              </span>
            </Link>
          </div>
        </div>

        {/* Sub-navigasi Mobile agar 3 menu selalu mudah diakses */}
        <nav
          aria-label="Navigasi Mobile"
          className="sm:hidden border-t border-[#40261A] px-4 py-2 flex items-center justify-around gap-1 bg-[#25150E]"
        >
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1 rounded-full text-xs transition ${
                  isActive
                    ? 'bg-[#5A3720] text-white font-medium'
                    : 'text-[#DECBB7] hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Konten Utama */}
      <main className="flex-1">{children}</main>

      {/* Footer Kafe */}
      <footer className="bg-[#2C1A12] text-[#D7C3AE] border-t border-[#462B1E] mt-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div>
            <span className="font-semibold text-white">SweetTable</span> — Artisan Bakery &amp; Coffee • Buka Setiap Hari 07.00 – 22.00 WIB
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-white transition">
              Menu
            </Link>
            <Link href="/overview" className="hover:text-white transition">
              Overview Cafe
            </Link>
            <Link href="/contact" className="hover:text-white transition">
              Hubungi Kami
            </Link>
          </div>
        </div>
      </footer>

      {/* Modal Simulasi Scan Kamera QR Meja (Khusus Mobile) */}
      {isQrModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-[#FFFDF9] border border-[#E6D8C7] text-[#2C1810] shadow-2xl overflow-hidden">
            <div className="bg-[#2C1A12] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-[#E5B880]" />
                <h2 id="qr-modal-title" className="font-semibold text-sm">
                  Simulasi Scan QR Meja
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsQrModalOpen(false)}
                aria-label="Tutup modal scan QR"
                className="p-1 rounded-lg text-[#D7C3AE] hover:text-white hover:bg-[#472B1E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Frame Kamera Simulasi */}
              <div className="relative mx-auto w-52 h-52 rounded-2xl bg-[#1D110C] flex flex-col items-center justify-center overflow-hidden border-2 border-[#C87D32]/60">
                <div className="absolute inset-4 border-2 border-dashed border-[#E5B880]/70 rounded-xl" />
                <div className="absolute inset-x-6 top-1/2 h-0.5 bg-[#C87D32] shadow-[0_0_12px_#C87D32]" />
                <QrCode className="w-16 h-16 text-[#F5E6D3]/90 relative z-10" />
                <span className="mt-2 text-[11px] text-[#D7C3AE] relative z-10">
                  Kamera QR Aktif (Simulasi)
                </span>
              </div>

              <p className="text-xs text-[#6B4F3B] text-center leading-relaxed">
                Pilih nomor meja yang tertera pada stiker QR meja Anda untuk mensimulasikan hasil pemindaian kamera.
              </p>

              <div>
                <label
                  htmlFor="qr-table-select"
                  className="block text-xs font-medium text-[#3B2314] mb-1.5"
                >
                  Target QR Meja
                </label>
                <select
                  id="qr-table-select"
                  value={simulatedTable}
                  onChange={(e) => setSimulatedTable(e.target.value)}
                  className="w-full rounded-xl border border-[#D8C7B4] bg-white px-3 py-2 text-sm text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#C87D32]"
                >
                  {DINE_IN_TABLES.map((opt) => (
                    <option key={opt.value} value={opt.tableNumber}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsQrModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-[#D8C7B4] text-xs font-medium text-[#5C402D] hover:bg-[#F5ECE1] transition cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleConfirmQrSimulation}
                  className="flex-1 py-2.5 rounded-xl bg-[#2C1A12] text-white text-xs font-semibold hover:bg-[#472B1E] transition cursor-pointer"
                >
                  Gunakan Meja #{simulatedTable}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
=======
  children: React.ReactNode;
}) {
  return <div className="min-h-screen bg-[#FAF6F0] text-[#2C1810]">{children}</div>;
}
>>>>>>> c1b542117fb477c969e65c61060ba25f87a122b8
