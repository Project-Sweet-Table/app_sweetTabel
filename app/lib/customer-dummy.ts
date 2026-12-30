export type ProductCategory =
  | 'PACKAGE'
  | 'COFFEE'
  | 'NON_COFFEE'
  | 'PASTRY'
  | 'DESSERT';

export interface Product {
  id: number | string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  stock: number;
  category: ProductCategory;
  image: string;
  isSignature: boolean;
  isPackage?: boolean;
  isAvailable: boolean;
  badge?: string;
}

export interface TableOption {
  value: string;
  label: string;
  floor: string;
  tableNumber?: string;
}

export type PaymentMethodId = 'QRIS' | 'EWALLET' | 'VIRTUAL_ACCOUNT';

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
    id: 'EWALLET',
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
    id: 1,
    name: 'Paket Sarapan Eropa (Croissant + Aren Latte)',
    description: '1 Artisan Butter Croissant hangat + 1 SweetTable Aren Latte.',
    price: 40000,
    originalPrice: 46000,
    stock: 30,
    category: 'PACKAGE',
    image: '/images/menu/paket-sarapan.webp',
    isSignature: true,
    isPackage: true,
    isAvailable: true,
    badge: 'Hemat Rp 6.000',
  },
  {
    id: 2,
    name: 'Paket Sore Manis (Roti Luber + Matcha Latte)',
    description: '1 Viral Roti Luber Coklat + 1 Ceremonial Matcha Latte.',
    price: 48000,
    originalPrice: 56000,
    stock: 25,
    category: 'PACKAGE',
    image: '/images/menu/paket-sore.webp',
    isSignature: true,
    isPackage: true,
    isAvailable: true,
    badge: 'Hemat Rp 8.000',
  },
  {
    id: 3,
    name: 'Paket Berdua (2 Mochi Cookie + 2 Caffe Latte)',
    description: '2 Chewy Mochi Cookie + 2 SweetTable Caffe Latte.',
    price: 85000,
    originalPrice: 94000,
    stock: 20,
    category: 'PACKAGE',
    image: '/images/menu/paket-berdua.webp',
    isSignature: false,
    isPackage: true,
    isAvailable: true,
    badge: 'Hemat Rp 9.000',
  },

  // COFFEE (8 Menu)
  {
    id: 4,
    name: 'SweetTable Aren Latte',
    description: 'Espresso house-blend, susu segar, dan gula aren organik.',
    price: 24000,
    stock: 50,
    category: 'COFFEE',
    image: '/images/menu/aren-latte.webp',
    isSignature: true,
    isPackage: false,
    isAvailable: true,
    badge: 'Best Seller',
  },
  {
    id: 5,
    name: 'SweetTable Strawberry Coffee Latte',
    description: 'Selai stroberi homemade, susu creamy, dan espresso.',
    price: 28000,
    stock: 40,
    category: 'COFFEE',
    image: '/images/menu/strawberry-coffee.webp',
    isSignature: true,
    isPackage: false,
    isAvailable: true,
  },
  {
    id: 6,
    name: 'SweetTable Classic Americano',
    description: 'Double shot espresso dengan air mineral dingin atau panas.',
    price: 20000,
    stock: 50,
    category: 'COFFEE',
    image: '/images/menu/americano.webp',
    isSignature: false,
    isPackage: false,
    isAvailable: true,
  },
  {
    id: 7,
    name: 'SweetTable Caffe Latte',
    description: 'Espresso lembut dengan steamed milk dan microfoam tipis.',
    price: 23000,
    stock: 50,
    category: 'COFFEE',
    image: '/images/menu/caffe-latte.webp',
    isSignature: false,
    isPackage: false,
    isAvailable: true,
  },
  {
    id: 8,
    name: 'SweetTable Caffe Mocha',
    description: 'Perpaduan espresso, cokelat dark premium, dan susu segar.',
    price: 26000,
    stock: 45,
    category: 'COFFEE',
    image: '/images/menu/mocha.webp',
    isSignature: false,
    isPackage: false,
    isAvailable: true,
  },
  {
    id: 9,
    name: 'SweetTable Double Espresso',
    description: 'Ekstraksi murni biji kopi pilihan khas SweetTable.',
    price: 18000,
    stock: 50,
    category: 'COFFEE',
    image: '/images/menu/espresso.webp',
    isSignature: false,
    isPackage: false,
    isAvailable: true,
  },
  {
    id: 10,
    name: 'SweetTable Cappuccino',
    description: 'Keseimbangan espresso dengan foam susu tebal dan bubuk kakao.',
    price: 24000,
    stock: 45,
    category: 'COFFEE',
    image: '/images/menu/cappuccino.webp',
    isSignature: false,
    isPackage: false,
    isAvailable: true,
  },
  {
    id: 11,
    name: 'SweetTable Caramel Macchiato',
    description: 'Susu vanila manis dengan shot espresso dan saus karamel.',
    price: 27000,
    stock: 40,
    category: 'COFFEE',
    image: '/images/menu/macchiato.webp',
    isSignature: false,
    isPackage: false,
    isAvailable: true,
  },

  // NON_COFFEE (4 Menu)
  {
    id: 12,
    name: 'SweetTable Ceremonial Matcha Latte',
    description: 'Bubuk matcha Jepang autentik dikocok lembut dengan susu segar.',
    price: 26000,
    stock: 40,
    category: 'NON_COFFEE',
    image: '/images/menu/matcha-latte.webp',
    isSignature: true,
    isPackage: false,
    isAvailable: true,
  },
  {
    id: 13,
    name: 'SweetTable Belgian Chocolate',
    description: 'Cokelat hitam Belgia 70% pekat dikocok dingin bersama susu segar.',
    price: 27000,
    stock: 40,
    category: 'NON_COFFEE',
    image: '/images/menu/chocolate.webp',
    isSignature: false,
    isPackage: false,
    isAvailable: true,
  },
  {
    id: 14,
    name: 'SweetTable Earl Grey Cream Tea',
    description: 'Seduhan teh bergamot aromatik dengan topping cheese cream foam.',
    price: 25000,
    stock: 35,
    category: 'NON_COFFEE',
    image: '/images/menu/earl-grey.webp',
    isSignature: false,
    isPackage: false,
    isAvailable: true,
  },
  {
    id: 15,
    name: 'SweetTable Strawberry Milk',
    description: 'Selai stroberi homemade segar berpadu susu dingin creamy.',
    price: 24000,
    stock: 35,
    category: 'NON_COFFEE',
    image: '/images/menu/strawberry-milk.webp',
    isSignature: false,
    isPackage: false,
    isAvailable: true,
  },

  // PASTRY (4 Menu)
  {
    id: 16,
    name: 'SweetTable Artisan Butter Croissant',
    description: 'Croissant renyah berlapis dengan mentega Prancis.',
    price: 22000,
    stock: 30,
    category: 'PASTRY',
    image: '/images/menu/croissant.webp',
    isSignature: true,
    isPackage: false,
    isAvailable: true,
    badge: 'Fresh Baked',
  },
  {
    id: 17,
    name: 'SweetTable Classic French Baguette',
    description: 'Roti panjang khas Prancis renyah di luar dan lembut di dalam.',
    price: 25000,
    stock: 20,
    category: 'PASTRY',
    image: '/images/menu/baguette.webp',
    isSignature: false,
    isPackage: false,
    isAvailable: true,
  },
  {
    id: 18,
    name: 'SweetTable Savory Seed Pastry Roll',
    description: 'Pastry gulung gurih panggang dengan biji wijen dan flaxseed.',
    price: 23000,
    stock: 25,
    category: 'PASTRY',
    image: '/images/menu/savory-roll.webp',
    isSignature: false,
    isPackage: false,
    isAvailable: true,
  },
  {
  id: 24,
  name: 'SweetTable Choco Cheese Pudding',
  description: 'Puding cokelat pekat berpadu dengan lapisan krim keju lembut.',
  price: 25000,
  stock: 25,
  category: 'DESSERT',
  image: '/images/menu/choco-cheese-pudding.webp',
  isSignature: false,
  isPackage: false,
  isAvailable: true,
}, ]