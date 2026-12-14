export type ProductCategory =
  | 'PACKAGE'
  | 'COFFEE'
  | 'NON_COFFEE'
  | 'PASTRY'
  | 'DESSERT';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: ProductCategory;
  image: string;
  isSignature: boolean;
  isAvailable: boolean;
  badge?: string;
}

export interface TableOption {
  value: string;
  label: string;
  floor: string;
  tableNumber?: string;
}

export type PaymentMethodId = 'QRIS' | 'E_WALLET' | 'VIRTUAL_ACCOUNT';

export interface PaymentMethodOption {
  id: PaymentMethodId;
  label: string;
  description: string;
}

export const CATEGORY_LABELS: Record<'ALL' | ProductCategory, string> = {
  ALL: 'Semua Menu',
  PACKAGE: 'Paket Hemat',
  COFFEE: 'Coffee',
  NON_COFFEE: 'Non-Coffee',
  PASTRY: 'Pastry',
  DESSERT: 'Dessert',
};

export const TABLE_OPTIONS: TableOption[] = [
  { value: 'Lantai 1 - Meja #01', label: 'Lantai 1 - Meja #01', floor: 'Lantai 1', tableNumber: '01' },
  { value: 'Lantai 1 - Meja #02', label: 'Lantai 1 - Meja #02', floor: 'Lantai 1', tableNumber: '02' },
  { value: 'Lantai 1 - Meja #03', label: 'Lantai 1 - Meja #03', floor: 'Lantai 1', tableNumber: '03' },
  { value: 'Lantai 1 - Meja #04', label: 'Lantai 1 - Meja #04', floor: 'Lantai 1', tableNumber: '04' },
  { value: 'Lantai 2 - Meja #05', label: 'Lantai 2 - Meja #05', floor: 'Lantai 2', tableNumber: '05' },
  { value: 'Lantai 2 - Meja #06', label: 'Lantai 2 - Meja #06', floor: 'Lantai 2', tableNumber: '06' },
  { value: 'Lantai 2 - Meja #07', label: 'Lantai 2 - Meja #07', floor: 'Lantai 2', tableNumber: '07' },
  { value: 'Lantai 2 - Meja #08', label: 'Lantai 2 - Meja #08', floor: 'Lantai 2', tableNumber: '08' },
  { value: 'Lantai 3 - Meja #09', label: 'Lantai 3 - Meja #09', floor: 'Lantai 3', tableNumber: '09' },
  { value: 'Lantai 3 - Meja #10', label: 'Lantai 3 - Meja #10', floor: 'Lantai 3', tableNumber: '10' },
  { value: 'Lantai 3 - Meja #11', label: 'Lantai 3 - Meja #11', floor: 'Lantai 3', tableNumber: '11' },
  { value: 'Lantai 3 - Meja #12', label: 'Lantai 3 - Meja #12', floor: 'Lantai 3', tableNumber: '12' },
  { value: 'Takeaway', label: 'Takeaway (Ambil di Kasir)', floor: 'Takeaway' },
];

export const PAYMENT_METHODS: PaymentMethodOption[] = [
  {
    id: 'QRIS',
    label: 'QRIS',
    description: 'Scan QR dari semua mobile banking & e-wallet',
  },
  {
    id: 'E_WALLET',
    label: 'E-Wallet (GoPay/OVO/Dana)',
    description: 'Pembayaran instan melalui aplikasi e-wallet',
  },
  {
    id: 'VIRTUAL_ACCOUNT',
    label: 'Virtual Account (BCA/Mandiri/BNI)',
    description: 'Transfer otomatis via nomor Virtual Account',
  },
];

export function resolveTableFromQuery(rawTable: string | null): string | null {
  if (!rawTable) return null;
  const trimmed = rawTable.trim();
  if (!trimmed) return null;

  const exact = TABLE_OPTIONS.find(
    (opt) => opt.value.toLowerCase() === trimmed.toLowerCase(),
  );
  if (exact) return exact.value;

  const padded = trimmed.replace(/^#/, '').padStart(2, '0');
  const byNumber = TABLE_OPTIONS.find((opt) => opt.tableNumber === padded);
  return byNumber ? byNumber.value : null;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export const FALLBACK_FOOD_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23EFE5D8'/%3E%3Ccircle cx='400' cy='280' r='90' fill='%23D6B894'/%3E%3Cpath d='M355 270h90v45c0 24-20 45-45 45s-45-21-45-45v-45z' fill='%235A3720'/%3E%3Cpath d='M445 280h16c10 0 18 8 18 18s-8 18-18 18h-16' fill='none' stroke='%235A3720' stroke-width='8'/%3E%3Ctext x='400' y='430' text-anchor='middle' font-family='sans-serif' font-size='26' font-weight='bold' fill='%233B2314'%3ESweetTable%3C/text%3E%3C/svg%3E";

export const CUSTOMER_MENU_ITEMS: Product[] = [
  // PACKAGE (3 Paket Hemat)
  {
    id: 'pkg-1',
    name: 'Paket Pagi Hangat',
    description: '1x Aren Latte + 1x Artisan Butter Croissant hangat langsung dari oven.',
    price: 39000,
    originalPrice: 46000,
    category: 'PACKAGE',
    image: 'https://images.unsplash.com/photo-1731730473648-05ac8707e0a2?auto=format&fit=crop&w=800&q=80',
    isSignature: false,
    isAvailable: true,
    badge: 'Hemat Rp 7.000',
  },
  {
    id: 'pkg-2',
    name: 'Paket Luber Berdua',
    description: '2x Cappuccino Artisan + 1x Viral Roti Luber Coklat untuk dinikmati bersama.',
    price: 70000,
    originalPrice: 82000,
    category: 'PACKAGE',
    image: 'https://images.unsplash.com/photo-1720692739658-ee952b1aebb1?auto=format&fit=crop&w=800&q=80',
    isSignature: false,
    isAvailable: true,
    badge: 'Hemat Rp 12.000',
  },
  {
    id: 'pkg-3',
    name: 'Paket Sweet Break',
    description: '1x Iced Americano / Latte + 1x Basque Burnt Cheesecake lembut berkaramel.',
    price: 49000,
    originalPrice: 56000,
    category: 'PACKAGE',
    image: 'https://images.unsplash.com/photo-1623659194932-2029be969235?auto=format&fit=crop&w=800&q=80',
    isSignature: false,
    isAvailable: true,
    badge: 'Hemat Rp 7.000',
  },

  // COFFEE (4 items)
  {
    id: 'cof-1',
    name: 'Aren Latte',
    description: 'Espresso house-blend arabika berpadu susu segar dan gula aren organik.',
    price: 24000,
    category: 'COFFEE',
    image: 'https://images.unsplash.com/photo-1756678386601-9ac240e6aeea?auto=format&fit=crop&w=800&q=80',
    isSignature: true,
    isAvailable: true,
    badge: 'Best Seller',
  },
  {
    id: 'cof-2',
    name: 'Cappuccino Artisan',
    description: 'Double shot arabika Gayo dengan microfoam susu lembut dan taburan cokelat.',
    price: 26000,
    category: 'COFFEE',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    isSignature: false,
    isAvailable: true,
  },
  {
    id: 'cof-3',
    name: 'Iced Americano Gayo',
    description: 'Ekstraksi double espresso single-origin Aceh Gayo yang bersih dan menyegarkan.',
    price: 21000,
    category: 'COFFEE',
    image: 'https://images.unsplash.com/photo-1756678386601-9ac240e6aeea?auto=format&fit=crop&w=800&q=80',
    isSignature: false,
    isAvailable: true,
  },
  {
    id: 'cof-4',
    name: 'Caramel Oat Latte',
    description: 'Espresso panggang medium dengan saus sea-salt caramel dan oat milk creamy.',
    price: 29000,
    category: 'COFFEE',
    image: 'https://images.unsplash.com/photo-1769138886359-fbfae1967b67?auto=format&fit=crop&w=800&q=80',
    isSignature: false,
    isAvailable: true,
  },

  // NON_COFFEE (3 items)
  {
    id: 'non-1',
    name: 'Matcha Oat Latte',
    description: 'Ceremonial Uji matcha dingin bersama oat milk creamy tanpa rasa pahit berlebih.',
    price: 28000,
    category: 'NON_COFFEE',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    isSignature: false,
    isAvailable: true,
  },
  {
    id: 'non-2',
    name: 'Belgian Iced Chocolate',
    description: 'Cokelat hitam Belgia 70% yang pekat dikocok dingin dengan susu segar.',
    price: 27000,
    category: 'NON_COFFEE',
    image: 'https://images.unsplash.com/photo-1772196229845-9addc8cccdee?auto=format&fit=crop&w=800&q=80',
    isSignature: false,
    isAvailable: true,
  },
  {
    id: 'non-3',
    name: 'Earl Grey Cream Tea',
    description: 'Seduhan teh bergamot aromatik dengan topping cheese cream foam gurih.',
    price: 25000,
    category: 'NON_COFFEE',
    image: 'https://images.unsplash.com/photo-1769138886359-fbfae1967b67?auto=format&fit=crop&w=800&q=80',
    isSignature: false,
    isAvailable: true,
  },

  // PASTRY (4 items)
  {
    id: 'pas-1',
    name: 'Artisan Butter Croissant',
    description: 'Laminasi 27 lapis renyah menggunakan mentega Prancis Elle & Vire.',
    price: 22000,
    category: 'PASTRY',
    image: 'https://images.unsplash.com/photo-1731730473648-05ac8707e0a2?auto=format&fit=crop&w=800&q=80',
    isSignature: true,
    isAvailable: true,
    badge: 'Fresh Baked',
  },
  {
    id: 'pas-2',
    name: 'Viral Roti Luber Coklat',
    description: 'Brioche super lembut dipanggang hangat dengan isian ganache Belgian melimpah.',
    price: 30000,
    category: 'PASTRY',
    image: 'https://images.unsplash.com/photo-1542691505-5599a182d9c7?auto=format&fit=crop&w=800&q=80',
    isSignature: true,
    isAvailable: true,
    badge: 'Favorit Tamu',
  },
  {
    id: 'pas-3',
    name: 'Pain au Chocolat',
    description: 'Pastry flaky renyah dengan dua batang cokelat hitam panggang di dalamnya.',
    price: 25000,
    category: 'PASTRY',
    image: 'https://images.unsplash.com/photo-1720692739658-ee952b1aebb1?auto=format&fit=crop&w=800&q=80',
    isSignature: false,
    isAvailable: true,
  },
  {
    id: 'pas-4',
    name: 'Cinnamon Brioche Roll',
    description: 'Roti gulung kayu manis lembut disiram glaze vanilla bean hangat.',
    price: 24000,
    category: 'PASTRY',
    image: 'https://images.unsplash.com/photo-1542691505-5599a182d9c7?auto=format&fit=crop&w=800&q=80',
    isSignature: false,
    isAvailable: true,
  },

  // DESSERT (3 items)
  {
    id: 'des-1',
    name: 'Basque Burnt Cheesecake',
    description: 'Cheesecake panggang suhu tinggi dengan bagian luar karamel dan tengah lumer.',
    price: 32000,
    category: 'DESSERT',
    image: 'https://images.unsplash.com/photo-1623659194932-2029be969235?auto=format&fit=crop&w=800&q=80',
    isSignature: false,
    isAvailable: true,
  },
  {
    id: 'des-2',
    name: 'Classic Espresso Tiramisu',
    description: 'Lapisan mascarpone lembut dan ladyfinger yang direndam espresso house-blend.',
    price: 34000,
    category: 'DESSERT',
    image: 'https://images.unsplash.com/photo-1772196229845-9addc8cccdee?auto=format&fit=crop&w=800&q=80',
    isSignature: false,
    isAvailable: true,
  },
  {
    id: 'des-3',
    name: 'Fudgy Dark Choco Cake',
    description: 'Kue cokelat berlapis ganache padat dengan keseimbangan rasa manis dan pahit.',
    price: 33000,
    category: 'DESSERT',
    image: 'https://images.unsplash.com/photo-1772196229845-9addc8cccdee?auto=format&fit=crop&w=800&q=80',
    isSignature: false,
    isAvailable: true,
  },
];
