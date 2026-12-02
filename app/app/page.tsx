'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { UtensilsCrossed, Minus, Plus } from 'lucide-react';

export type ProductCategory = 'COFFEE' | 'NON_COFFEE' | 'PASTRY' | 'DESSERT';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  image?: string;
  isSignature: boolean;
  isAvailable: boolean;
}

interface CartItem {
  product: Product;
  quantity: number;
}

const DUMMY_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Aren Latte',
    description: 'Espresso house-blend & gula aren organik.',
    price: 24000,
    category: 'COFFEE',
    isSignature: true,
    isAvailable: true,
  },
  {
    id: 'prod-2',
    name: 'Artisan Butter Croissant',
    description: 'Laminasi renyah mentega Prancis.',
    price: 22000,
    category: 'PASTRY',
    isSignature: true,
    isAvailable: true,
  },
  {
    id: 'prod-3',
    name: 'Viral Roti Luber Coklat',
    description: 'Brioche hangat isi ganache Belgian.',
    price: 30000,
    category: 'PASTRY',
    isSignature: true,
    isAvailable: true,
  },
  {
    id: 'prod-4',
    name: 'Cappuccino Artisan',
    description: 'Double shot arabika Gayo dengan microfoam susu lembut.',
    price: 26000,
    category: 'COFFEE',
    isSignature: false,
    isAvailable: true,
  },
  {
    id: 'prod-5',
    name: 'Matcha Oat Latte',
    description: 'Ceremonial Uji matcha dingin bersama oat milk creamy.',
    price: 28000,
    category: 'NON_COFFEE',
    isSignature: false,
    isAvailable: true,
  },
  {
    id: 'prod-6',
    name: 'Basque Burnt Cheesecake',
    description: 'Cheesecake panggang karamel bertekstur lumer lembut.',
    price: 32000,
    category: 'DESSERT',
    isSignature: false,
    isAvailable: true,
  },
];

const CATEGORIES: { label: string; value: 'ALL' | ProductCategory }[] = [
  { label: 'Semua Menu', value: 'ALL' },
  { label: 'Coffee', value: 'COFFEE' },
  { label: 'Non-Coffee', value: 'NON_COFFEE' },
  { label: 'Pastry', value: 'PASTRY' },
  { label: 'Dessert', value: 'DESSERT' },
];

export default function CustomerHomePage() {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | ProductCategory>('ALL');
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'QRIS' | 'VIRTUAL_ACCOUNT'>('QRIS');
  const [cart, setCart] = useState<CartItem[]>([
    { product: DUMMY_PRODUCTS[1], quantity: 2 },
    { product: DUMMY_PRODUCTS[0], quantity: 1 },
  ]);

  const signatureItems = useMemo(
    () => DUMMY_PRODUCTS.filter((item) => item.isSignature).slice(0, 3),
    []
  );

  const filteredMenu = useMemo(() => {
    if (selectedCategory === 'ALL') return DUMMY_PRODUCTS;
    return DUMMY_PRODUCTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const totalItems = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const totalPrice = useMemo(
    () =>
      cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
    [cart]
  );

  useEffect(() => {
    const badgeEl = document.getElementById('header-cart-badge');
    if (badgeEl) {
      badgeEl.textContent = String(totalItems);
    }
  }, [totalItems]);

  const formatRupiah = (amount: number) =>
    `Rp ${amount.toLocaleString('id-ID')}`;

  const handleAddItem = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleCheckoutSimulation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      alert('Silakan isi Nama Pemesan terlebih dahulu.');
      return;
    }
    if (cart.length === 0) {
      alert('Keranjang masih kosong.');
      return;
    }
    alert(
      `Simulasi Progres 1:\nPemesan: ${customerName}\nMeja: #05\nMetode: ${
        paymentMethod === 'QRIS' ? 'QRIS' : 'Virtual Account'
      }\nTotal: ${formatRupiah(totalPrice)}`
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-7">
          <section className="bg-white border border-[#EADFD3] rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-[0_1px_2px_rgba(44,24,16,0.04)]">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#F6EFE6] text-[#3B2314] flex items-center justify-center shrink-0">
                <UtensilsCrossed className="w-4 h-4" />
              </div>
              <div>
                <h1 className="text-sm sm:text-base font-bold text-[#2C1810]">
                  Selamat Datang di Meja #05!
                </h1>
                <p className="text-xs text-[#6E5849] mt-0.5">
                  Pesan artisan pastry hangat dan kopi seduh segar langsung dari
                  meja Anda tanpa antre di kasir.
                </p>
              </div>
            </div>

            <span className="self-start sm:self-center text-[11px] font-medium text-[#5C3D28] bg-[#F7F1E9] border border-[#E5D8C8] px-3 py-1 rounded-full whitespace-nowrap">
              Smart QR Ordering
            </span>
          </section>

          <section className="space-y-3.5">
            <div className="flex items-baseline justify-between">
              <h2 className="text-lg font-bold text-[#2C1810]">
                SweetTable Signature
              </h2>
              <span className="text-xs text-[#7D6656]">Pilihan Favorit Tamu</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {signatureItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#EADFD3] rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_1px_2px_rgba(44,24,16,0.04)]"
                >
                  <div>
                    <div className="relative h-44 bg-[#F3ECE2] p-3">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover rounded-xl"
                        />
                      ) : null}
                      <span className="absolute top-3 left-3 bg-[#FFFDF9] text-[#3B2314] border border-[#E6D9C8] text-[11px] font-medium px-2.5 py-0.5 rounded-full">
                        Signature
                      </span>
                    </div>

                    <div className="p-3.5">
                      <h3 className="font-bold text-sm text-[#2C1810]">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#6E5849] mt-1 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-3.5 pb-3.5 pt-1 flex items-center justify-between gap-2">
                    <span className="font-bold text-xs sm:text-sm text-[#2C1810]">
                      {formatRupiah(item.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAddItem(item)}
                      className="bg-[#3B2314] hover:bg-[#4E2F1B] text-white text-xs font-medium px-3 py-1.5 rounded-lg transition cursor-pointer"
                    >
                      + Tambah
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.value;
                return (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => setSelectedCategory(cat.value)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                      active
                        ? 'bg-[#3B2314] text-white'
                        : 'bg-white text-[#4A3525] border border-[#E6D9C8] hover:bg-[#F5EDE2]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredMenu.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#EADFD3] rounded-2xl p-3.5 flex items-center gap-3.5 shadow-[0_1px_2px_rgba(44,24,16,0.04)]"
                >
                  <div className="w-20 h-20 rounded-xl bg-[#F3ECE2] shrink-0 overflow-hidden">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : null}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-sm text-[#2C1810] truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#6E5849] line-clamp-2 mt-0.5 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <span className="font-bold text-xs sm:text-sm text-[#2C1810]">
                        {formatRupiah(item.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAddItem(item)}
                        className="bg-[#3B2314] hover:bg-[#4E2F1B] text-white text-xs font-medium px-3 py-1.5 rounded-lg transition cursor-pointer"
                      >
                        + Tambah
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside
          id="pesanan-meja"
          className="lg:col-span-4 lg:sticky lg:top-20 bg-white border border-[#EADFD3] rounded-2xl p-5 shadow-[0_1px_2px_rgba(44,24,16,0.04)]"
        >
          <form onSubmit={handleCheckoutSimulation} className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base text-[#2C1810]">
                Pesanan Meja #05
              </h2>
              <span className="text-[11px] font-medium text-[#6E5849] bg-[#F6EFE6] px-2.5 py-1 rounded-full">
                Dine-In
              </span>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="customer-name"
                className="block text-xs font-medium text-[#4A3525]"
              >
                Nama Pemesan <span className="text-[#B45309]">*</span>
              </label>
              <input
                id="customer-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Contoh: Nadia Putri"
                className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-[#DFD2C3] bg-[#FFFDF9] text-[#2C1810] placeholder:text-[#A49080] focus:outline-none focus:ring-2 focus:ring-[#3B2314]/25"
              />
            </div>

            <div className="border-t border-b border-[#EFE6DA] py-3 space-y-3 max-h-60 overflow-y-auto">
              {cart.length === 0 ? (
                <p className="text-xs text-[#7D6656] text-center py-4">
                  Belum ada menu dipilih. Klik <strong>+ Tambah</strong> pada menu.
                </p>
              ) : (
                cart.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-semibold text-[#2C1810] truncate">
                        {quantity}x {product.name}
                      </div>
                      <div className="text-xs text-[#7D6656]">
                        {formatRupiah(product.price * quantity)}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleUpdateQty(product.id, -1)}
                        aria-label={`Kurangi ${product.name}`}
                        className="w-6 h-6 rounded-md border border-[#DFD2C3] text-[#4A3525] hover:bg-[#F5EDE2] flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-semibold w-4 text-center">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleUpdateQty(product.id, 1)}
                        aria-label={`Tambah ${product.name}`}
                        className="w-6 h-6 rounded-md border border-[#DFD2C3] text-[#4A3525] hover:bg-[#F5EDE2] flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-[#4A3525]">
                Metode Pembayaran
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('QRIS')}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    paymentMethod === 'QRIS'
                      ? 'bg-[#3B2314] text-white border-[#3B2314]'
                      : 'bg-white text-[#4A3525] border-[#DFD2C3] hover:bg-[#F7F1E9]'
                  }`}
                >
                  QRIS
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('VIRTUAL_ACCOUNT')}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    paymentMethod === 'VIRTUAL_ACCOUNT'
                      ? 'bg-[#3B2314] text-white border-[#3B2314]'
                      : 'bg-white text-[#4A3525] border-[#DFD2C3] hover:bg-[#F7F1E9]'
                  }`}
                >
                  Virtual Account
                </button>
              </div>
            </div>

            <div className="pt-1 flex items-center justify-between">
              <span className="text-xs text-[#6E5849]">Total Pembayaran</span>
              <span className="text-base font-bold text-[#2C1810]">
                {formatRupiah(totalPrice)}
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-[#3B2314] hover:bg-[#4E2F1B] text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
            >
              Bayar Sekarang
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}