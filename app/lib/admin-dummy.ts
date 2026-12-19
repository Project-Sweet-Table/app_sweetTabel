import type { AdminOrder } from "./admin-types";
import type { AdminOrder, AdminProduct, AdminTableInfo } from "./admin-types";

export const DUMMY_ORDERS: AdminOrder[] = [
  {
    id: 1,
    orderCode: "SWT-20261215-001",
    tableNumber: 3,
    floor: 1,
    zoneName: "Lantai 1 — Indoor Non-Smoking",
    customerName: "Raka Pratama",
    paymentMethod: "QRIS",
    paymentStatus: "PAID",
    status: "PENDING",
    totalPrice: 68000,
    createdAt: "12:15 WIB",
    items: [
      {
        id: 1,
        productId: 4,
        name: "SweetTable Artisan Butter Croissant",
        quantity: 2,
        price: 22000,
      },
      {
        id: 2,
        productId: 1,
        name: "SweetTable Aren Latte",
        quantity: 1,
        price: 24000,
      },
    ],
  },
  {
    id: 2,
    orderCode: "SWT-20261215-002",
    tableNumber: 1,
    floor: 1,
    zoneName: "Lantai 1 — Indoor Non-Smoking",
    customerName: "Nadia Putri",
    paymentMethod: "EWALLET",
    paymentStatus: "PAID",
    status: "PROCESSING",
    totalPrice: 58000,
    createdAt: "12:10 WIB",
    items: [
      {
        id: 3,
        productId: 5,
        name: "SweetTable Viral Roti Luber Coklat",
        quantity: 1,
        price: 30000,
      },
      {
        id: 4,
        productId: 2,
        name: "SweetTable Strawberry Coffee Latte",
        quantity: 1,
        price: 28000,
      },
    ],
  },
  {
    id: 3,
    orderCode: "SWT-20261215-003",
    tableNumber: 7,
    floor: 2,
    zoneName: "Lantai 2 — Indoor Lounge AC",
    customerName: "Siti Aminah",
    paymentMethod: "VIRTUAL_ACCOUNT",
    paymentStatus: "PAID",
    status: "DELIVERED",
    totalPrice: 84000,
    createdAt: "11:55 WIB",
    items: [
      {
        id: 5,
        productId: 3,
        name: "SweetTable Ceremonial Matcha Latte",
        quantity: 2,
        price: 26000,
      },
      {
        id: 6,
        productId: 6,
        name: "Basque Burnt Cheesecake",
        quantity: 1,
        price: 32000,
      },
    ],
  },
  {
    id: 4,
    orderCode: "SWT-20261215-004",
    tableNumber: 10,
    floor: 3,
    zoneName: "Lantai 3 — Rooftop Semi-Outdoor (Smoking)",
    customerName: "Budi Santoso",
    paymentMethod: "QRIS",
    paymentStatus: "PAID",
    status: "COMPLETED",
    totalPrice: 45000,
    createdAt: "11:30 WIB",
    items: [
      {
        id: 7,
        productId: 7,
        name: "SweetTable Classic French Baguette",
        quantity: 1,
        price: 25000,
      },
      {
        id: 8,
        productId: 8,
        name: "SweetTable Classic Americano",
        quantity: 1,
        price: 20000,
      },
    ],
  },
];

export const DUMMY_PRODUCTS: AdminProduct[] = [
  {
    id: 1,
    name: "Paket Sarapan Eropa (Croissant + Aren Latte)",
    description: "1 Artisan Butter Croissant hangat + 1 SweetTable Aren Latte.",
    category: "PACKAGE",
    price: 40000,
    stock: 30,
    isSignature: true,
    isPackage: true,
  },
  {
    id: 2,
    name: "Paket Sore Manis (Roti Luber + Matcha Latte)",
    description: "1 Viral Roti Luber Coklat + 1 Ceremonial Matcha Latte.",
    category: "PACKAGE",
    price: 48000,
    stock: 25,
    isSignature: true,
    isPackage: true,
  },
  {
    id: 3,
    name: "SweetTable Aren Latte",
    description: "Espresso house-blend, susu segar, dan gula aren organik.",
    category: "COFFEE",
    price: 24000,
    stock: 50,
    isSignature: true,
    isPackage: false,
  },
  {
    id: 4,
    name: "SweetTable Strawberry Coffee Latte",
    description: "Selai stroberi homemade, susu creamy, dan espresso.",
    category: "COFFEE",
    price: 28000,
    stock: 40,
    isSignature: true,
    isPackage: false,
  },
  {
    id: 5,
    name: "SweetTable Ceremonial Matcha Latte",
    description: "Bubuk matcha Jepang autentik dikocok lembut dengan susu segar.",
    category: "NON_COFFEE",
    price: 26000,
    stock: 40,
    isSignature: true,
    isPackage: false,
  },
  {
    id: 6,
    name: "SweetTable Artisan Butter Croissant",
    description: "Croissant renyah berlapis dengan mentega Prancis.",
    category: "PASTRY",
    price: 22000,
    stock: 30,
    isSignature: true,
    isPackage: false,
  },
  {
    id: 7,
    name: "SweetTable Classic French Baguette",
    description: "Roti panjang khas Prancis renyah di luar dan lembut di dalam.",
    category: "PASTRY",
    price: 25000,
    stock: 20,
    isSignature: false,
    isPackage: false,
  },
  {
    id: 8,
    name: "SweetTable Viral Roti Luber Coklat",
    description: "Roti panggang tebal tabur bubuk kakao dengan saus krim lumer.",
    category: "DESSERT",
    price: 30000,
    stock: 25,
    isSignature: true,
    isPackage: false,
  },
  {
    id: 9,
    name: "Basque Burnt Cheesecake",
    description: "Cheesecake panggang karamel bertekstur lembut.",
    category: "DESSERT",
    price: 32000,
    stock: 18,
    isSignature: false,
    isPackage: false,
  },
];

export const DUMMY_TABLES: AdminTableInfo[] = Array.from(
  { length: 12 },
  (_, idx) => {
    const tableNumber = idx + 1;
    const floor: 1 | 2 | 3 =
      tableNumber <= 4 ? 1 : tableNumber <= 8 ? 2 : 3;
    const zoneName =
      floor === 1
        ? "Lantai 1 — Indoor Non-Smoking"
        : floor === 2
        ? "Lantai 2 — Indoor Lounge AC"
        : "Lantai 3 — Rooftop Semi-Outdoor (Smoking)";

    return {
      id: tableNumber,
      tableNumber,
      floor,
      zoneName,
      qrToken: `SWT-L${floor}-T${tableNumber.toString().padStart(2, "0")}-2026`,
      isOccupied: [1, 3, 7].includes(tableNumber),
    };
  }
);