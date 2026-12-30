"use client";

import {
  CheckCircle2,
  CreditCard,
  Loader2,
  QrCode,
  Smartphone,
  X,
} from "lucide-react";
import {
  PAYMENT_METHODS,
  formatRupiah,
  type PaymentMethodId,
} from "@/lib/customer-dummy";
import type { CartEntry } from "@/hooks/useCustomerCart";

export interface PaymentModalData {
  orderCode: string;
  customerName: string;
  tableLocation: string;
  paymentMethod: PaymentMethodId;
  totalAmount: number;
  items: CartEntry[];
  isPaid: boolean;
}

interface PaymentModalProps {
  data: PaymentModalData | null;
  isConfirming?: boolean;
  onClose: () => void;
  onConfirmPayment: () => void;
}

export function PaymentModal({
  data,
  isConfirming = false,
  onClose,
  onConfirmPayment,
}: PaymentModalProps) {
  if (!data) return null;

  const methodLabel =
    PAYMENT_METHODS.find((m) => m.id === data.paymentMethod)?.label ??
    data.paymentMethod;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md rounded-3xl bg-[#FFFDF9] border border-[#E5D3BF] shadow-2xl overflow-hidden">
        {/* Header Modal */}
        <div className="bg-[#2C1A12] text-white px-5 py-4 flex items-center justify-between gap-2">
          <div>
            <h2 id="payment-modal-title" className="font-semibold text-sm">
              {data.isPaid
                ? "Pembayaran Berhasil"
                : "Instruksi Pembayaran Digital"}
            </h2>
            <p className="text-[11px] text-[#D7C3AE] font-mono">
              Kode Pesanan: {data.orderCode}
            </p>
          </div>
          <button
            type="button"
            disabled={isConfirming}
            onClick={onClose}
            aria-label="Tutup dialog pembayaran"
            className="p-1 rounded-lg text-[#D7C3AE] hover:text-white hover:bg-[#472B1E] disabled:opacity-40 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Isi Modal */}
        <div className="p-5 space-y-4">
          {data.isPaid ? (
            <div className="text-center py-4 space-y-3">
              <div className="w-16 h-16 rounded-full bg-[#E8F6EC] text-[#1F7A3E] mx-auto flex items-center justify-center animate-in zoom-in-75 duration-300">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#2C1810]">
                  Pesanan Diterima Barista &amp; Dapur!
                </h3>
                <p className="text-xs text-[#6B4F3B] leading-relaxed">
                  Terima kasih, <strong>{data.customerName}</strong>. Pesanan
                  untuk <strong>{data.tableLocation}</strong> sebesar{" "}
                  <strong>{formatRupiah(data.totalAmount)}</strong> sedang
                  disiapkan.
                </p>
              </div>
              <div className="rounded-xl bg-[#FBF8F3] border border-[#E7D8C7] px-3.5 py-2.5 text-xs text-[#5C402D]">
                Kode Antrean:{" "}
                <span className="font-mono font-bold text-[#2C1A12]">
                  {data.orderCode}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-xl bg-[#2C1A12] text-white text-xs font-semibold hover:bg-[#472B1E] transition cursor-pointer"
              >
                Kembali ke Menu
              </button>
            </div>
          ) : (
            <>
              <div className="rounded-2xl bg-[#FBF8F3] border border-[#E7D8C7] p-3.5 text-xs space-y-1.5">
                <div className="flex justify-between gap-2">
                  <span className="text-[#6B4F3B]">Nama Pemesan</span>
                  <span className="font-semibold text-[#2C1810] text-right">
                    {data.customerName}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#6B4F3B]">Lokasi</span>
                  <span className="font-semibold text-[#2C1810] text-right">
                    {data.tableLocation}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#6B4F3B]">Metode</span>
                  <span className="font-semibold text-[#2C1810] text-right">
                    {methodLabel}
                  </span>
                </div>
              </div>

              {/* Detail Instruksi per Metode Pembayaran */}
              <div className="rounded-2xl border border-[#DFCBB5] bg-white p-4 text-center space-y-2">
                {data.paymentMethod === "QRIS" && (
                  <>
                    <div className="w-28 h-28 mx-auto rounded-xl bg-[#FBF8F3] border border-[#D8C7B4] flex items-center justify-center text-[#2C1A12]">
                      <QrCode className="w-20 h-20" />
                    </div>
                    <p className="text-[11px] text-[#6B4F3B]">
                      Scan kode QRIS di atas melalui aplikasi bank atau e-wallet
                      Anda.
                    </p>
                  </>
                )}

                {data.paymentMethod === "EWALLET" && (
                  <>
                    <Smartphone className="w-10 h-10 mx-auto text-[#C87D32]" />
                    <p className="text-xs font-semibold text-[#2C1810]">
                      Pembayaran E-Wallet (GoPay / OVO / Dana)
                    </p>
                    <p className="text-[11px] text-[#6B4F3B]">
                      Referensi Tagihan:{" "}
                      <span className="font-mono font-bold text-[#2C1A12]">
                        EW-{data.orderCode}
                      </span>
                    </p>
                  </>
                )}

                {data.paymentMethod === "VIRTUAL_ACCOUNT" && (
                  <>
                    <CreditCard className="w-10 h-10 mx-auto text-[#C87D32]" />
                    <p className="text-xs font-semibold text-[#2C1810]">
                      Nomor Virtual Account (BCA / Mandiri / BNI)
                    </p>
                    <p className="text-sm font-mono font-bold tracking-wider text-[#2C1A12]">
                      8801 0812 {data.orderCode.replace(/[^0-9]/g, "").slice(-4)}
                    </p>
                  </>
                )}
              </div>

              <div className="rounded-xl bg-[#F5ECE1] px-4 py-3 flex items-center justify-between">
                <span className="text-xs font-medium text-[#5C402D]">
                  Total Tagihan
                </span>
                <span className="text-base font-bold text-[#2C1A12]">
                  {formatRupiah(data.totalAmount)}
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={isConfirming}
                  onClick={onClose}
                  className="flex-1 py-2.5 rounded-xl border border-[#D8C7B4] text-xs font-medium text-[#5C402D] hover:bg-[#F5ECE1] disabled:opacity-50 transition cursor-pointer"
                >
                  Ubah Pesanan
                </button>
                <button
                  type="button"
                  disabled={isConfirming}
                  onClick={onConfirmPayment}
                  className="flex-1 py-2.5 rounded-xl bg-[#2C1A12] text-white text-xs font-semibold hover:bg-[#472B1E] disabled:opacity-60 transition inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {isConfirming ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#F3D5A5]" />
                      <span>Memverifikasi...</span>
                    </>
                  ) : (
                    <span>Konfirmasi Bayar</span>
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}