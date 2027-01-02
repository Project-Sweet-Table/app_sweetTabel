export type OrderStatus =
  | "PENDING"
  | "PROCESSING"
  | "DELIVERED"
  | "COMPLETED";

export type PaymentStatus = "PAID" | "UNPAID";

export type PaymentMethod = "QRIS" | "EWALLET" | "VIRTUAL_ACCOUNT";

export type ProductCategory =
  | "PACKAGE"
  | "COFFEE"
  | "NON_COFFEE"
  | "PASTRY"
  | "DESSERT";

export type StaffRole = "ADMIN" | "STAFF";

export interface StaffUser {
  id: number;
  nama: string;
  username: string;
  role: StaffRole;
}

export interface LoginResponse {
  access_token: string;
  user: StaffUser;
}

export interface AdminOrderItem {
  id?: number;
  productId?: number;
  name: string;
  quantity: number;
  price: number;
}

export interface AdminOrder {
  id: number;
  orderCode: string;
  tableNumber: number;
  floor: 1 | 2 | 3;
  zoneName: string;
  customerName: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  totalPrice: number;
  createdAt: string;
  items: AdminOrderItem[];
}

export interface AdminProduct {
  id: number;
  name: string;
  category: string;
  description?: string;
  price: number;
  stock: number;
  isSignature: boolean;
  isPackage?: boolean;
  isAvailable?: boolean;
  imageUrl?: string;
}

export interface AdminTableInfo {
  id: number;
  tableNumber: number;
  floor: 1 | 2 | 3;
  zoneName: string;
  qrToken: string;
  isOccupied: boolean;
}