"use client";

import { Suspense, useMemo, useState, type FormEvent } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Coffee, Sparkles, Utensils } from "lucide-react";
import { useTableSession } from "@/hooks/useTableSession";
import { useCustomerProducts } from "@/hooks/useCustomerProducts";
import { useCustomerCart } from "@/hooks/useCustomerCart";
import { PackageSection } from "@/components/customer/PackageSection";
import { SignatureSection } from "@/components/customer/SignatureSection";
import {
  CategoryFilterTabs,
  type CustomerFilterTab,
} from "@/components/customer/CategoryFilterTabs";
import { ProductCard } from "@/components/customer/ProductCard";
import { CatalogSkeleton } from "@/components/customer/MenuSkeleton";
import { CartPanel } from "@/components/customer/CartPanel";
import {
  PaymentModal,
  type PaymentModalData,
} from "@/components/customer/PaymentModal";
import { MobileCartBar } from "@/components/customer/MobileCartBar";
import {
  TABLE_OPTIONS,
  type PaymentMethodId,
} from "@/lib/customer-dummy";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

function resolveTableNumberFromLabel(label: string): number | null {
  const matched = label.match(/#(\d+)/);
  if (!matched) return null;
  const parsed = Number(matched[1]);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
}

function CustomerHomeContent() {
  const { session, isLockedByQr, resetTableSession } = useTableSession();
  const { products, isLoading, isUsingApi } = useCustomerProducts("ALL");
  const {
    cart,
    cartEntries,
    totalItems,
    totalPrice,
    addItem,
    decreaseItem,
    removeItem,
    clearCart,
  } = useCustomerCart(products);

  const [activeCategory, setActiveCategory] =
    useState<CustomerFilterTab>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [selectedTable, setSelectedTable] = useState(TABLE_OPTIONS[0].value);
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethodId>("QRIS");
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmingPayment, setIsConfirmingPayment] = useState(false);
  const [paymentModalData, setPaymentModalData] =
    useState<PaymentModalData | null>(null);

  const effectiveTableLabel = isLockedByQr && session
    ? `Lantai ${session.floor} - Meja #${String(session.tableNumber).padStart(
        2,
        "0"
      )}`
    : selectedTable;

  const packageProducts = useMemo(
    () => products.filter((item) => item.category === "PACKAGE" || item.isPackage),
    [products]
  );

  const signatureProducts = useMemo(
    () =>
      products
        .filter((item) => item.isSignature && item.category !== "PACKAGE")
        .slice(0, 3),
    [products]
  );

  const filteredCatalog = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchCategory =
        activeCategory === "ALL" || item.category === activeCategory;
      const matchKeyword =
        !keyword ||
        item.name.toLowerCase().includes(keyword) ||
        item.description.toLowerCase().includes(keyword);
      return matchCategory && matchKeyword;
    });
  }, [products, activeCategory, searchQuery]);

  const handleCheckoutSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    if (cartEntries.length === 0) {
      const msg = "Keranjang masih kosong. Tambahkan minimal 1 menu terlebih dahulu.";
      setFormError(msg);
      toast.error(msg);
      return;
    }

    const trimmedName = customerName.trim();
    if (!trimmedName) {
      const msg = "Nama Pemesan wajib diisi sebelum melanjutkan pembayaran.";
      setFormError(msg);
      toast.error(msg);
      return;
    }

    const tableNumber =
      isLockedByQr && session
        ? session.tableNumber
        : resolveTableNumberFromLabel(selectedTable);

    const payload = {
      customerName: trimmedName,
      tableNumber: tableNumber ?? undefined,
      tableLocation: effectiveTableLabel,
      qrToken: isLockedByQr ? session?.qrToken : undefined,
      paymentMethod,
      items: cartEntries.map(({ product, qty }) => ({
        productId: Number(product.id),
        quantity: qty,
      })),
    };

    setIsSubmitting(true);
    try {
      const res = await axios.post(`${API_BASE_URL}/orders`, payload);
      const data = res.data?.data ?? res.data;
      const generatedCode =
        data?.orderCode ?? `SWT-${Date.now().toString().slice(-6)}`;

      setPaymentModalData({
        orderCode: generatedCode,
        customerName: trimmedName,
        tableLocation: effectiveTableLabel,
        paymentMethod,
        totalAmount: Number(data?.totalPrice ?? totalPrice),
        items: cartEntries,
        isPaid: false,
      });

      toast.success("Pesanan berhasil dibuat! Silakan selesaikan pembayaran.");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const status = err.response?.status;
        const apiMessage = err.response?.data?.message;

        // Jika error validasi/bisnis dari backend (400/422/429), tampilkan pesannya
        if (status === 400 || status === 422 || status === 429) {
          const msg = Array.isArray(apiMessage)
            ? apiMessage[0]
            : apiMessage || "Data pesanan tidak valid. Periksa kembali keranjang Anda.";
          setFormError(msg);
          toast.error(msg);
          return;
        }
      }

      // Fallback simulasi agar demo Progres 2 tetap lancar bila endpoint /orders belum siap
      const fallbackCode = `SWT-SIM-${Date.now().toString().slice(-5)}`;
      setPaymentModalData({
        orderCode: fallbackCode,
        customerName: trimmedName,
        tableLocation: effectiveTableLabel,
        paymentMethod,
        totalAmount: totalPrice,
        items: cartEntries,
        isPaid: false,
      });
      toast.info("Mode simulasi aktif — silakan lanjutkan konfirmasi pembayaran.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmPayment = () => {
    if (!paymentModalData) return;
    setIsConfirmingPayment(true);

    window.setTimeout(() => {
      setPaymentModalData((prev) => (prev ? { ...prev, isPaid: true } : null));
      clearCart();
      setCustomerName("");
      setIsConfirmingPayment(false);
      toast.success("Pembayaran dikonfirmasi! Pesanan sedang disiapkan.");
    }, 800);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-28 lg:pb-12">
      {/* Hero Ringkas SweetTable */}
      <section className="mb-8 rounded-3xl bg-gradient-to-br from-[#2C1A12] via-[#3E2418] to-[#563320] p-6 sm:p-8 text-[#FAF5EE] shadow-lg">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#6E452F] bg-[#472B1E] px-3 py-1 text-xs text-[#F3D5A5]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {isUsingApi ? "Terhubung ke Katalog Live" : "Katalog Artisan SweetTable"}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Kopi Hangat &amp; Pastry Segar Langsung dari Meja Anda
          </h1>
          <p className="text-xs sm:text-sm text-[#E5D5C5] leading-relaxed">
            Pilih menu favorit di bawah, tentukan lokasi meja (Lantai 1–3 atau
            Takeaway) pada panel keranjang, lalu bayar secara digital tanpa perlu
            mengantre di kasir.
          </p>
        </div>
      </section>

      {/* Grid Utama: Katalog (K