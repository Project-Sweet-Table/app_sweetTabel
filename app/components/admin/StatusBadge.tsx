import type { OrderStatus, PaymentStatus } from "@/lib/admin-types";

const ORDER_STATUS_CONFIG: Record<
  OrderStatus,
  { label: string; className: string }
> = {
  PENDING: {
    label: "Pesanan Baru",
    className: "bg-red-100 text-red-700 border-red-200",
  },
  PROCESSING: {
    label: "Dibuat Koki",
    className: "bg-amber-100 text-amber-800 border-amber-200",
  },
  DELIVERED: {
    label: "Diantar Waiter",
    className: "bg-blue-100 text-blue-700 border-blue-200",
  },
  COMPLETED: {
    label: "Selesai",
    className: "bg-emerald-100 text-emerald-700 border-emerald-200",
  },
};

const PAYMENT_STATUS_CONFIG: Record<
  PaymentStatus,
  { label: string; className: string }
> = {
  PAID: {
    label: "PAID",
    className: "bg-emerald-100 text-emerald-700 border-emerald-200",
  },
  UNPAID: {
    label: "UNPAID",
    className: "bg-rose-100 text-rose-700 border-rose-200",
  },
};

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const config = ORDER_STATUS_CONFIG[status];

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${config.className}`}
    >
      {config.label}
    </span>
  );
}

interface PaymentStatusBadgeProps {
  status: PaymentStatus;
}

export function PaymentStatusBadge({ status }: PaymentStatusBadgeProps) {
  const config = PAYMENT_STATUS_CONFIG[status];

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-bold tracking-wide whitespace-nowrap ${config.className}`}
    >
      {config.label}
    </span>
  );
}