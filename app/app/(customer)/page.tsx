'use client';

import {
  Suspense,
  useMemo,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from 'react';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  CreditCard,
  Lock,
  Minus,
  Plus,
  QrCode,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Tag,
  Trash2,
  UtensilsCrossed,
  Wallet,
  X,
} from 'lucide-react';
import {
  CATEGORY_LABELS,
  CUSTOMER_MENU_ITEMS,
  FALLBACK_FOOD_IMAGE,
  PAYMENT_METHODS,
  TABLE_OPTIONS,
  formatRupiah,
  resolveTableFromQuery,
  type PaymentMethodId,
  type Product,
  type ProductCategory,
} from '../../lib/customer-dummy';

type FilterTab = 'ALL' | ProductCategory;

interface PaymentModalData {
  orderCode: string;
  customerName: string;
  tableLocation: string;
  paymentMethod: PaymentMethodId;
  totalAmount: number;
  items: { product: Product; qty: number }[];
  isPaid: boolean;
}

const FILTER_TABS: FilterTab[] = [
  'ALL',
  'PACKAGE',
  'COFFEE',
  'NON_COFFEE',
  'PASTRY',
  'DESSERT',
];

function MenuImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={(e) => {
        if (e.currentTarget.src !== FALLBACK_FOOD_IMAGE) {
          e.currentTarget.src = FALLBACK_FOOD_IMAGE;
        }
      }}
      className={className}
    />
  );
}

function ProductActionButton({
  qty,
  onAdd,
  onDecrease,
  onIncrease,
}: {
  qty: number;
  onAdd: () => void;
  onDecrease: () => void;
  onIncrease: () => void;
}) {
  if (qty <= 0) {
    return (
      <button
        type="button"
        onClick={onAdd}
        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2C1A12] text-white text-xs font-semibold hover:bg-[#472B1E] transition cursor-pointer"
      >
        <Plus className="w-3.5 h-3.5" />
        <span>Tambah</span>
      </button>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 rounded-xl bg-[#F5ECE1] border border-[#DFCBB5] px-2 py-1">
      <button
        type="button"
        onClick={onDecrease}
        aria-label="Kurangi jumlah"
        className="w-6 h-6 rounded-lg bg-white text-[#2C1A12] border border-[#DFCBB5] flex items-center justify-center hover:bg-[#EFE2D2] transition cursor-pointer"
      >
        <Minus className="w-3 h-3" />
      </button>
      <span className="min-w-4 text-center text-xs font-bold text-[#2C1A12]">
        {qty}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        aria-label="Tambah jumlah"
        className="w-6 h-6 rounded-lg bg-[#2C1A12] text-white flex items-center justify-center hover:bg-[#472B1E] transition cursor-pointer"
      >
        <Plus className="w-3 h-3" />
      </button>
    </div>
  );
}

const subscribeCartStore = (callback: () => void) => {
  window.addEventListener('storage', callback);
  window.addEventListener('sweettable-cart-count', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('sweettable-cart-count', callback);
  };
};

const getCartSnapshot = () => {
  try {
    return window.localStorage.getItem('sweettable_cart') ?? '{}';
  } catch {
    return '{}';
  }
};

const getCartServerSnapshot = () => '{}';

function CustomerHomeContent() {
  const searchParams = useSearchParams();
  const tableFromQuery = useMemo(
    () => resolveTableFromQuery(searchParams.get('table')),
    [searchParams],
  );

  const [activeCategory, setActiveCategory] = useState<FilterTab>('ALL');
  const cartJson = useSyncExternalStore(
    subscribeCartStore,
    getCartSnapshot,
    getCartServerSnapshot,
  );
  const cart = useMemo(() => {
    try {
      const parsed = JSON.parse(cartJson) as Record<string, number>;
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }, [cartJson]);

  const [customerName, setCustomerName] = useState('');
  const [selectedTable, setSelectedTable] = useState<string>(
    tableFromQuery ?? TABLE_OPTIONS[0].value,
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('QRIS');
  const [formError, setFormError] = useState<string | null>(null);
  const [paymentModal, setPaymentModal] = useState<PaymentModalData | null>(
    null,
  );

  const updateCart = (nextCart: Record<string, number>) => {
    const totalQty = Object.values(nextCart).reduce((sum, n) => sum + n, 0);
    try {
      window.localStorage.setItem('sweettable_cart', JSON.stringify(nextCart));
    } catch {
      // Ignore storage quota errors
    }
    window.dispatchEvent(
      new CustomEvent('sweettable-cart-count', { detail: totalQty }),
    );
  };

  const addItem = (productId: string) => {
    setFormError(null);
    updateCart({
      ...cart,
      [productId]: (cart[productId] ?? 0) + 1,
    });
  };

  const decreaseItem = (productId: string) => {
    const current = cart[productId] ?? 0;
    if (current <= 1) {
      const copy = { ...cart };
      delete copy[productId];
      updateCart(copy);
      return;
    }
    updateCart({
      ...cart,
      [productId]: current - 1,
    });
  };

  const removeItem = (productId: string) => {
    const copy = { ...cart };
    delete copy[productId];
    updateCart(copy);
  };

  const packageItems = useMemo(
    () => CUSTOMER_MENU_ITEMS.filter((item) => item.category === 'PACKAGE'),
    [],
  );

  const signatureItems = useMemo(
    () => CUSTOMER_MENU_ITEMS.filter((item) => item.isSignature).slice(0, 3),
    [],
  );

  const filteredCatalog = useMemo(() => {
    if (activeCategory === 'ALL') return CUSTOMER_MENU_ITEMS;
    return CUSTOMER_MENU_ITEMS.filter(
      (item) => item.category === activeCategory,
    );
  }, [activeCategory]);

  const cartEntries = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const product = CUSTOMER_MENU_ITEMS.find((item) => item.id === id);
        return product ? { product, qty } : null;
      })
      .filter((entry): entry is { product: Product; qty: number } =>
        Boolean(entry),
      );
  }, [cart]);

  const totalItems = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.qty, 0),
    [cartEntries],
  );

  const totalPrice = useMemo(
    () =>
      cartEntries.reduce(
        (sum, entry) => sum + entry.product.price * entry.qty,
        0,
      ),
    [cartEntries],
  );

  const handleCheckoutSimulation = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    if (cartEntries.length === 0) {
      setFormError('Keranjang masih kosong. Tambahkan menu terlebih dahulu.');
      return;
    }

    const trimmedName = customerName.trim();
    if (!trimmedName) {
      setFormError('Nama Pemesan wajib diisi sebelum melanjutkan pembayaran.');
      return;
    }

    const effectiveTable = tableFromQuery ?? selectedTable;
    if (!effectiveTable) {
      setFormError('Pilih lokasi meja atau Takeaway terlebih dahulu.');
      return;
    }

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setPaymentModal({
      orderCode: `ST-${randomNum}`,
      customerName: trimmedName,
      tableLocation: effectiveTable,
      paymentMethod,
      totalAmount: totalPrice,
      items: cartEntries,
      isPaid: false,
    });
  };

  const handleFinishSimulatedPayment = () => {
    if (!paymentModal) return;
    setPaymentModal({ ...paymentModal, isPaid: true });
    updateCart({});
    setCustomerName('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-10">
      {/* Hero Banner Pelanggan (Tanpa hardcode Meja #05) */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2C1A12] via-[#3E2418] to-[#573422] text-[#FAF5EE] p-6 sm:p-8 shadow-lg">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#4A2D1F] border border-[#6E4632] px-3 py-1 text-xs text-[#F3D5A5]">
              <UtensilsCrossed className="w-3.5 h-3.5" />
              <span>SweetTable Self-Order • Dine-In &amp; Takeaway</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Hangatnya Kopi &amp; Artisan Pastry, Langsung ke Meja Anda
            </h1>
            <p className="text-sm text-[#E5D5C5] leading-relaxed">
              Pilih paket hemat, racikan kopi house-blend, atau roti panggang segar kami. Pesan praktis dari meja atau pilih Takeaway tanpa antre.
            </p>
          </div>

          {tableFromQuery ? (
            <div className="shrink-0 rounded-2xl bg-[#1F120C]/90 border border-[#C87D32] px-4 py-3.5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#C87D32]/20 text-[#F3D5A5] flex items-center justify-center">
                <QrCode className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#E5B880] font-semibold">
                  QR Meja Terdeteksi
                </div>
                <div className="text-sm font-bold text-white">
                  {tableFromQuery}
                </div>
              </div>
            </div>
          ) : (
            <div className="shrink-0 rounded-2xl bg-[#3D2418]/80 border border-[#653F2D] px-4 py-3.5 text-xs text-[#E5D5C5] max-w-xs">
              <div className="font-semibold text-white mb-1">
                Cara Pesan Cepat
              </div>
              <p>
                Tambahkan menu favorit ke keranjang, lalu pilih lokasi meja (Lantai 1–3) atau Takeaway di panel pesanan.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Layout Utama: Katalog (Kiri) & Keranjang (Kanan Desktop / Bawah Mobile) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-10">
          {/* 1. Paket Hemat & Bundling */}
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#F5E6D3] text-[#8B4E1B] flex items-center justify-center">
                  <Tag className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-[#2C1810]">
                    Paket Hemat &amp; Bundling
                  </h2>
                  <p className="text-xs text-[#6B4F3B]">
                    Kombinasi kopi &amp; pastry favorit dengan harga lebih hemat
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {packageItems.map((item) => {
                const qty = cart[item.id] ?? 0;
                return (
                  <article
                    key={item.id}
                    className="rounded-2xl bg-white border border-[#E7D8C7] overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
                  >
                    <div className="relative h-40 bg-[#EFE5D8] overflow-hidden">
                      <MenuImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      {item.badge && (
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#C87D32] text-white text-[11px] font-semibold shadow-xs">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-sm text-[#2C1810]">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#6B4F3B] mt-1 line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex items-end justify-between gap-2 pt-2 border-t border-[#F3EAE0]">
                        <div>
                          {item.originalPrice && (
                            <div className="text-[11px] text-[#9A806D] line-through">
                              {formatRupiah(item.originalPrice)}
                            </div>
                          )}
                          <div className="text-sm font-bold text-[#2C1A12]">
                            {formatRupiah(item.price)}
                          </div>
                        </div>
                        <ProductActionButton
                          qty={qty}
                          onAdd={() => addItem(item.id)}
                          onDecrease={() => decreaseItem(item.id)}
                          onIncrease={() => addItem(item.id)}
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* 2. SweetTable Signature */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#2C1A12] text-[#F3D5A5] flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#2C1810]">
                  SweetTable Signature
                </h2>
                <p className="text-xs text-[#6B4F3B]">
                  3 menu andalan paling dicari di SweetTable
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {signatureItems.map((item) => {
                const qty = cart[item.id] ?? 0;
                return (
                  <article
                    key={item.id}
                    className="rounded-2xl bg-[#FFFDF9] border border-[#E5D3BF] overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
                  >
                    <div className="relative h-44 bg-[#EFE5D8] overflow-hidden">
                      <MenuImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#2C1A12]/90 text-[#F3D5A5] text-[11px] font-semibold">
                        Signature
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-sm text-[#2C1810]">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#6B4F3B] mt-1 line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F3EAE0]">
                        <span className="text-sm font-bold text-[#2C1A12]">
                          {formatRupiah(item.price)}
                        </span>
                        <ProductActionButton
                          qty={qty}
                          onAdd={() => addItem(item.id)}
                          onDecrease={() => decreaseItem(item.id)}
                          onIncrease={() => addItem(item.id)}
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* 3. Katalog Menu & Filter Kategori */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#2C1810]">
                  Katalog Lengkap Menu
                </h2>
                <p className="text-xs text-[#6B4F3B]">
                  Menampilkan {filteredCatalog.length} pilihan menu segar hari ini
                </p>
              </div>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {FILTER_TABS.map((tab) => {
                const isActive = activeCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveCategory(tab)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                      isActive
                        ? 'bg-[#2C1A12] text-white shadow-xs'
                        : 'bg-white border border-[#E2D2C0] text-[#5C402D] hover:bg-[#F5ECE1]'
                    }`}
                  >
                    {CATEGORY_LABELS[tab]}
                  </button>
                );
              })}
            </div>

            {/* Grid Katalog */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredCatalog.map((item) => {
                const qty = cart[item.id] ?? 0;
                return (
                  <article
                    key={item.id}
                    className="rounded-2xl bg-white border border-[#E7D8C7] p-3 flex gap-3.5 shadow-xs hover:shadow-md transition"
                  >
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-xl overflow-hidden bg-[#EFE5D8]">
                      <MenuImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-semibold text-sm text-[#2C1810] leading-snug">
                            {item.name}
                          </h3>
                          <span className="shrink-0 text-[10px] px-2 py-0.5 rounded-full bg-[#F5ECE1] text-[#6B4F3B] font-medium">
                            {CATEGORY_LABELS[item.category]}
                          </span>
                        </div>
                        <p className="text-xs text-[#6B4F3B] mt-1 line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          {item.originalPrice && (
                            <span className="text-[11px] text-[#9A806D] line-through mr-1.5">
                              {formatRupiah(item.originalPrice)}
                            </span>
                          )}
                          <span className="text-sm font-bold text-[#2C1A12]">
                            {formatRupiah(item.price)}
                          </span>
                        </div>
                        <ProductActionButton
                          qty={qty}
                          onAdd={() => addItem(item.id)}
                          onDecrease={() => decreaseItem(item.id)}
                          onIncrease={() => addItem(item.id)}
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>

        {/* Panel Keranjang (Kanan Desktop / Bawah Mobile) */}
        <aside
          id="pesanan-meja"
          className="lg:col-span-4 lg:sticky lg:top-24 rounded-3xl bg-white border border-[#E5D3BF] shadow-md overflow-hidden"
        >
          <div className="bg-[#2C1A12] text-white px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-4 h-4 text-[#F3D5A5]" />
              <div>
                <h2 className="font-semibold text-sm">Keranjang Pesanan</h2>
                <p className="text-[11px] text-[#D7C3AE]">
                  {totalItems > 0
                    ? `${totalItems} item dipilih`
                    : 'Belum ada item di keranjang'}
                </p>
              </div>
            </div>
            {totalItems > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#C87D32] text-white text-xs font-bold">
                {formatRupiah(totalPrice)}
              </span>
            )}
          </div>

          <div className="p-5 space-y-5">
            {/* Daftar Item Keranjang */}
            {cartEntries.length === 0 ? (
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
                {cartEntries.map(({ product, qty }) => (
                  <li
                    key={product.id}
                    className="flex items-center justify-between gap-3 pb-3 border-b border-[#F3EAE0] last:border-b-0 last:pb-0"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-[#2C1810] truncate">
                        {product.name}
                      </div>
                      <div className="text-[11px] text-[#7D614D]">
                        {formatRupiah(product.price)} &times; {qty} ={' '}
                        <span className="font-semibold text-[#2C1A12]">
                          {formatRupiah(product.price * qty)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => decreaseItem(product.id)}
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
                        onClick={() => addItem(product.id)}
                        aria-label={`Tambah ${product.name}`}
                        className="w-6 h-6 rounded-md bg-[#2C1A12] text-white flex items-center justify-center hover:bg-[#472B1E] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Hapus ${product.name}`}
                        className="w-6 h-6 rounded-md text-[#9E4739] hover:bg-[#FDECEA] flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {/* Form Checkout Simulasi */}
            <form onSubmit={handleCheckoutSimulation} className="space-y-4">
              {/* Nama Pemesan */}
              <div>
                <label
                  htmlFor="customer-name"
                  className="block text-xs font-semibold text-[#3B2314] mb-1.5"
                >
                  Nama Pemesan <span className="text-[#B83B2B]">*</span>
                </label>
                <input
                  id="customer-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  placeholder="Contoh: Nadia Putri"
                  className="w-full rounded-xl border border-[#D8C7B4] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2C1810] placeholder:text-[#A8917E] focus:outline-none focus:ring-2 focus:ring-[#C87D32]"
                />
              </div>

              {/* Lokasi Meja / Lantai */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="table-location"
                    className="block text-xs font-semibold text-[#3B2314]"
                  >
                    Lokasi Meja / Lantai <span className="text-[#B83B2B]">*</span>
                  </label>
                  {tableFromQuery && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#8B4E1B] bg-[#F5E6D3] px-2 py-0.5 rounded-full">
                      <Lock className="w-2.5 h-2.5" />
                      Terkunci via QR
                    </span>
                  )}
                </div>
                <select
                  id="table-location"
                  value={tableFromQuery ?? selectedTable}
                  disabled={Boolean(tableFromQuery)}
                  onChange={(e) => setSelectedTable(e.target.value)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C87D32] ${
                    tableFromQuery
                      ? 'border-[#C87D32] bg-[#FBF3E8] text-[#2C1A12] font-medium cursor-not-allowed'
                      : 'border-[#D8C7B4] bg-[#FFFDF9] text-[#2C1810]'
                  }`}
                >
                  {TABLE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* 3 Pilihan Metode Pembayaran */}
              <div>
                <span className="block text-xs font-semibold text-[#3B2314] mb-2">
                  Metode Pembayaran Digital
                </span>
                <div className="space-y-2">
                  {PAYMENT_METHODS.map((method) => {
                    const isSelected = paymentMethod === method.id;
                    return (
                      <label
                        key={method.id}
                        className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition ${
                          isSelected
                            ? 'border-[#C87D32] bg-[#FBF4EA]'
                            : 'border-[#E6D8C7] bg-[#FFFDF9] hover:bg-[#F8F1E7]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.id}
                          checked={isSelected}
                          onChange={() => setPaymentMethod(method.id)}
                          className="mt-0.5 accent-[#2C1A12]"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2C1810]">
                            {method.id === 'QRIS' && (
                              <QrCode className="w-3.5 h-3.5 text-[#8B4E1B]" />
                            )}
                            {method.id === 'E_WALLET' && (
                              <Smartphone className="w-3.5 h-3.5 text-[#8B4E1B]" />
                            )}
                            {method.id === 'VIRTUAL_ACCOUNT' && (
                              <CreditCard className="w-3.5 h-3.5 text-[#8B4E1B]" />
                            )}
                            <span>{method.label}</span>
                          </div>
                          <p className="text-[11px] text-[#7D614D] mt-0.5">
                            {method.description}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Ringkasan Total */}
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
                className="w-full py-3 rounded-xl bg-[#2C1A12] text-white text-sm font-semibold hover:bg-[#472B1E] transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Wallet className="w-4 h-4 text-[#F3D5A5]" />
                <span>Bayar Sekarang</span>
              </button>
            </form>
          </div>
        </aside>
      </div>

      {/* Modal Konfirmasi Simulasi Pembayaran Digital */}
      {paymentModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="payment-modal-title"
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md rounded-3xl bg-[#FFFDF9] border border-[#E5D3BF] shadow-2xl overflow-hidden">
            <div className="bg-[#2C1A12] text-white px-5 py-4 flex items-center justify-between">
              <div>
                <h2 id="payment-modal-title" className="font-semibold text-sm">
                  {paymentModal.isPaid
                    ? 'Pembayaran Berhasil (Simulasi)'
                    : 'Simulasi Pembayaran Digital'}
                </h2>
                <p className="text-[11px] text-[#D7C3AE]">
                  Kode Pesanan: {paymentModal.orderCode}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPaymentModal(null)}
                aria-label="Tutup dialog pembayaran"
                className="p-1 rounded-lg text-[#D7C3AE] hover:text-white hover:bg-[#472B1E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {paymentModal.isPaid ? (
                <div className="text-center py-4 space-y-3">
                  <div className="w-14 h-14 rounded-full bg-[#E8F6EC] text-[#1F7A3E] mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-base font-bold text-[#2C1810]">
                    Pesanan Diterima Barista &amp; Dapur!
                  </h3>
                  <p className="text-xs text-[#6B4F3B] leading-relaxed">
                    Terima kasih, <strong>{paymentModal.customerName}</strong>. Pesanan untuk{' '}
                    <strong>{paymentModal.tableLocation}</strong> sebesar{' '}
                    <strong>{formatRupiah(paymentModal.totalAmount)}</strong> sedang disiapkan.
                  </p>
                  <button
                    type="button"
                    onClick={() => setPaymentModal(null)}
                    className="w-full py-2.5 rounded-xl bg-[#2C1A12] text-white text-xs font-semibold hover:bg-[#472B1E] transition cursor-pointer"
                  >
                    Kembali ke Menu
                  </button>
                </div>
              ) : (
                <>
                  <div className="rounded-2xl bg-[#FBF8F3] border border-[#E7D8C7] p-3.5 text-xs space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-[#6B4F3B]">Nama Pemesan</span>
                      <span className="font-semibold text-[#2C1810]">
                        {paymentModal.customerName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B4F3B]">Lokasi</span>
                      <span className="font-semibold text-[#2C1810]">
                        {paymentModal.tableLocation}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B4F3B]">Metode</span>
                      <span className="font-semibold text-[#2C1810]">
                        {
                          PAYMENT_METHODS.find(
                            (m) => m.id === paymentModal.paymentMethod,
                          )?.label
                        }
                      </span>
                    </div>
                  </div>

                  {/* Detail Simulasi per Metode Pembayaran */}
                  <div className="rounded-2xl border border-[#DFCBB5] bg-white p-4 text-center space-y-2">
                    {paymentModal.paymentMethod === 'QRIS' && (
                      <>
                        <div className="w-28 h-28 mx-auto rounded-xl bg-[#FBF8F3] border border-[#D8C7B4] flex items-center justify-center text-[#2C1A12]">
                          <QrCode className="w-20 h-20" />
                        </div>
                        <p className="text-[11px] text-[#6B4F3B]">
                          Scan kode QRIS di atas melalui aplikasi bank atau e-wallet Anda.
                        </p>
                      </>
                    )}
                    {paymentModal.paymentMethod === 'E_WALLET' && (
                      <>
                        <Smartphone className="w-10 h-10 mx-auto text-[#C87D32]" />
                        <p className="text-xs font-semibold text-[#2C1810]">
                          Pembayaran E-Wallet (GoPay / OVO / Dana)
                        </p>
                        <p className="text-[11px] text-[#6B4F3B]">
                          Referensi Tagihan: <span className="font-mono font-bold">EW-{paymentModal.orderCode}</span>
                        </p>
                      </>
                    )}
                    {paymentModal.paymentMethod === 'VIRTUAL_ACCOUNT' && (
                      <>
                        <CreditCard className="w-10 h-10 mx-auto text-[#C87D32]" />
                        <p className="text-xs font-semibold text-[#2C1810]">
                          Nomor Virtual Account (BCA / Mandiri / BNI)
                        </p>
                        <p className="text-sm font-mono font-bold tracking-wider text-[#2C1A12]">
                          8801 0812 {paymentModal.orderCode.replace('ST-', '')}
                        </p>
                      </>
                    )}
                  </div>

                  <div className="rounded-xl bg-[#F5ECE1] px-4 py-3 flex items-center justify-between">
                    <span className="text-xs font-medium text-[#5C402D]">
                      Total Tagihan Akurat
                    </span>
                    <span className="text-base font-bold text-[#2C1A12]">
                      {formatRupiah(paymentModal.totalAmount)}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentModal(null)}
                      className="flex-1 py-2.5 rounded-xl border border-[#D8C7B4] text-xs font-medium text-[#5C402D] hover:bg-[#F5ECE1] transition cursor-pointer"
                    >
                      Ubah Pesanan
                    </button>
                    <button
                      type="button"
                      onClick={handleFinishSimulatedPayment}
                      className="flex-1 py-2.5 rounded-xl bg-[#2C1A12] text-white text-xs font-semibold hover:bg-[#472B1E] transition cursor-pointer"
                    >
                      Konfirmasi Bayar
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CustomerHomePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 text-center text-sm text-[#6B4F3B]">
          Memuat menu SweetTable...
        </div>
      }
    >
      <CustomerHomeContent />
    </Suspense>
  );
}
