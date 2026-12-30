"use client";

import type { FormEvent } from "react";
import { Loader2, Minus, Plus, ShoppingBag, Trash2, Wallet } from "lucide-react";
import { TableSelector } from "@/components/customer/TableSelector";
import { PaymentMethodSelector } from "@/components/customer/PaymentMethodSelector";
import {
  formatRupiah,
  type PaymentMethodId,
  type Product,
} from "@/lib/customer-dummy";
import type { CartEntry } from "@/hooks/useCustomerCart";
import type { TableSession } from "@/lib/table-session";

interface CartPanelProps {
  entries: CartEntry[];
  totalItems: number;
  totalPrice: number;
  customerName: string;
  onCustomerNameChange: (value: string) => void;
  session: TableSession | null;
  selectedTable: string;
  onSelectedTableChange: (value: string) => void;
  onResetTableSession?: () => void;
  paymentMethod: PaymentMethodId;
  onPaymentMethodChange: (method: PaymentMethodId) => void;
  formError?: string | null;
  isSubmitting?: boolean;
  onAdd: (product: Product) => void;
  onDecrease: (productId: number | string) => void;
  onRemove: (productId: number | string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export function CartPanel({
  entries,
  totalItems,
  totalPrice,
  customerName,
  onCustomerNameChange,
  session,
  selectedTable,
  onSelectedTableChange,
  onResetTableSession,
  paymentMethod,
  onPaymentMethodChange,
  formError,
  isSubmitting = false,
  onAdd,
  onDecrease,
  onRemove,
  onSubmit,
}: CartPanelProps) {
  return (
    <aside
      id="pesanan-meja"
      className="lg:col-span-4 lg:sticky lg:top-24 rounded-3xl bg-white border border-[#E5D3BF] shadow-md overflow-hidden"
    >
      {/* Header Panel */}
      <div className="bg-[#2C1A12] text-white px-5 py-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <ShoppingBag className="w-4 h-4 text-[#F3D5A5] shrink-0" />
          <div className="min-w-0">
            <h2 className="font-semibold text-sm truncate">Keranjang Pesanan</h2>
            <p className="text-[11px] text-[#D7C3AE]">
              {totalItems > 0
                ? `${totalItems} item dipilih`
                : "Belum ada item di keranjang"}
            </p>
          </div>
        </div>
        {totalItems > 0 && (
          <span className="px-2.5 py-0.5 rounded-full bg-[#C87D32] text-white text-xs font-bold whitespace-nowrap">
            {formatRupiah(totalPrice)}
          </span>
        )}
      </div>

      {/* Isi Panel */}
      <div className="p-5 space-y-5">
        {entries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#DFCBB5] bg-[#FBF8F3] p-5 text-center space-y-1.5">
            <p className="text-xs font-medium text-[#4A2E1B]">
              Keranjang pesanan Anda masih kosong
            </p>
            <p className="text-[11px] text-[#7D614D]">
              Klik tombol &ldquo;+ Tambah&rdquo; pada menu untuk mulai memesan.
            </p>
          </div>
        ) : (
          <ul className="space-y-3 max-h-64 overflow-y-auto pr-1">
            {entries.map(({ product, qty }) => {
              const isMaxStock = qty >= product.stock;
              return (
                <li
                  key={String(product.id)}
                  className="flex items-center justify-between gap-3 pb-3 border-b border-[#F3EAE0] last:border-b-0 last:pb-0"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-[#2C1810] truncate">
                      {product.name}
                    </div>
                    <div className="text-[11px] text-[#7D614D]">
                      {formatRupiah(product.price)} &times; {qty} ={" "}
                      <span className="font-semibold text-[#2C1A12]">
                        {formatRupiah(product.price * qty)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onDecrease(product.id)}
                      aria-label={`Kurangi ${product.name}`}
                      className="w-6 h-6 rounded-md border border-[#DFCBB5] flex items-center justify-center text-[#2C1A12] hover:bg-[#F5ECE1] cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-semibold w-4 text-center">
                      {qty}
                    </span>
                    <button
                      type="button"
                      disabled={isMaxStock}
                      onClick={() => onAdd(product)}
                      aria-label={`Tambah ${product.name}`}
                      className="w-6 h-6 rounded-md bg-[#2C1A12] text-white flex items-center justify-center hover:bg-[#472B1E] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      aria-label={`Hapus ${product.name}`}
                      className="w-6 h-6 rounded-md text-[#9E4739] hover:bg-[#FDECEA] flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {/* Form Checkout */}
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="customer-name"
              className="block text-xs font-semibold text-[#3B2314]"
            >
              Nama Pemesan <span className="text-[#B83B2B]">*</span>
            </label>
            <input
              id="customer-name"
              type="text"
              required
              value={customerName}
              onChange={(e) => onCustomerNameChange(e.target.value)}
              placeholder="Contoh: Nadia Putri"
              className="w-full rounded-xl border border-[#D8C7B4] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2C1810] placeholder:text-[#A8917E] focus:outline-none focus:ring-2 focus:ring-[#C87D32]"
            />
          </div>

          <TableSelector
            session={session}
            selectedValue={selectedTable}
            onChange={onSelectedTableChange}
            onResetSession={onResetTableSession}
          />

          <PaymentMethodSelector
            value={paymentMethod}
            onChange={onPaymentMethodChange}
          />

          <div className="rounded-2xl bg-[#FBF8F3] border border-[#E7D8C7] p-3.5 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-[#6B4F3B]">
              <span>Total Item</span>
              <span>{totalItems} item</span>
            </div>
            <div className="flex items-center justify-between text-sm font-bold text-[#2C1A12]">
              <span>Total Pembayaran</span>
              <span>{formatRupiah(totalPrice)}</span>
            </div>
          </div>

          {formError && (
            <div
              role="alert"
              className="rounded-xl bg-[#FDECEA] border border-[#F3B8B0] px-3.5 py-2.5 text-xs text-[#8C261B] font-medium"
            >
              {formError}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 rounded-xl bg-[#2C1A12] text-white text-sm font-semibold hover:bg-[#472B1E] disabled:opacity-60 disabled:cursor-not-allowed transition flex items-center justify-center gap-2 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#F3D5A5]" />
                <span>Memproses Pesanan...</span>
              </>
            ) : (
              <>
                <Wallet className="w-4 h-4 text-[#F3D5A5]" />
                <span>Bayar Sekarang</span>
              </>
            )}
          </button>
        </form>
      </div>
    </aside>
  );
}