"use client";

import { Suspense, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coffee, QrCode, ShoppingBag } from "lucide-react";
import { useTableSession } from "@/hooks/useTableSession";
import { ActiveTableBadge } from "@/components/customer/ActiveTableBadge";
import { QrScannerModal } from "@/components/customer/QrScannerModal";
import { QrWarningBanner } from "@/components/customer/QrWarningBanner";

function CustomerLayoutContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [cartCount, setCartCount] = useState(0);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [dismissedQrError, setDismissedQrError] = useState<string | null>(null);

  const { session, qrError, resetTableSession } = useTableSession();

  useEffect(() => {
    const syncFromStorage = () => {
      try {
        const raw = window.localStorage.getItem("sweettable_cart");
        if (!raw) {
          setCartCount(0);
          return;
        }
        const parsed = JSON.parse(raw) as Record<string, number>;
        const total = Object.values(parsed).reduce(
          (sum, qty) => sum + (typeof qty === "number" && qty > 0 ? qty : 0),
          0
        );
        setCartCount(total);
      } catch {
        setCartCount(0);
      }
    };

    syncFromStorage();

    const handleCartEvent = (event: Event) => {
      const customEvent = event as CustomEvent<number>;
      if (typeof customEvent.detail === "number") {
        setCartCount(customEvent.detail);
      } else {
        syncFromStorage();
      }
    };

    window.addEventListener("sweettable-cart-count", handleCartEvent);
    window.addEventListener("storage", syncFromStorage);
    return () => {
      window.removeEventListener("sweettable-cart-count", handleCartEvent);
      window.removeEventListener("storage", syncFromStorage);
    };
  }, []);

  const navLinks = [
    { label: "Beranda", href: "/" },
    { label: "Overview Cafe", href: "/overview" },
    { label: "Hubungi Kami", href: "/contact" },
  ];

  const visibleQrError = qrError && qrError !== dismissedQrError ? qrError : null;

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
                      ? "bg-[#5A3720] text-white font-medium"
                      : "text-[#E5D5C5] hover:text-white hover:bg-[#41271B]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Kanan Navbar: Status Meja Aktif, Tombol Scan QR (Mobile) & Badge Keranjang */}
          <div className="flex items-center gap-2 shrink-0">
            <ActiveTableBadge
              session={session}
              onReset={resetTableSession}
              onOpenScanner={() => setIsQrModalOpen(true)}
            />

            <button
              type="button"
              onClick={() => setIsQrModalOpen(true)}
              className="md:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#472B1E] border border-[#653F2D] text-[#F5E6D3] text-xs font-medium hover:bg-[#5A3720] transition cursor-pointer"
            >
              <QrCode className="w-3.5 h-3.5 text-[#E5B880]" />
              <span>Scan QR</span>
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

        {/* Sub-navigasi Mobile */}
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
                    ? "bg-[#5A3720] text-white font-medium"
                    : "text-[#DECBB7] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Banner Peringatan jika Token QR Tidak Valid */}
      {visibleQrError && (
        <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 pt-4">
          <QrWarningBanner
            message={visibleQrError}
            onRescan={() => setIsQrModalOpen(true)}
            onDismiss={() => setDismissedQrError(qrError)}
          />
        </div>
      )}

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

      {/* Modal Simulasi Scan Kamera QR Meja */}
      <QrScannerModal
        isOpen={isQrModalOpen}
        onClose={() => setIsQrModalOpen(false)}
      />
    </div>
  );
}

export default function CustomerLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FBF8F3]" />}>
      <CustomerLayoutContent>{children}</CustomerLayoutContent>
    </Suspense>
  );
}