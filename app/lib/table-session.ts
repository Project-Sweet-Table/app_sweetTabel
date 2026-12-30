export interface TableOption {
  id: number;
  tableNumber: number;
  floor: number;
  zoneName: string;
  qrToken: string;
}

export interface TableSession {
  tableNumber: number;
  floor: number;
  zoneName: string;
  qrToken: string;
  source: "QR" | "MANUAL";
}

export const TABLE_SESSION_KEY = "sweettable_customer_table";

export const CAFE_TABLES: TableOption[] = [
  { id: 1, tableNumber: 1, floor: 1, zoneName: "Lantai 1 — Indoor Non-Smoking", qrToken: "SWT-L1-T01-2026" },
  { id: 2, tableNumber: 2, floor: 1, zoneName: "Lantai 1 — Indoor Non-Smoking", qrToken: "SWT-L1-T02-2026" },
  { id: 3, tableNumber: 3, floor: 1, zoneName: "Lantai 1 — Indoor Non-Smoking", qrToken: "SWT-L1-T03-2026" },
  { id: 4, tableNumber: 4, floor: 1, zoneName: "Lantai 1 — Indoor Non-Smoking", qrToken: "SWT-L1-T04-2026" },
  { id: 5, tableNumber: 5, floor: 2, zoneName: "Lantai 2 — Indoor Lounge AC", qrToken: "SWT-L2-T05-2026" },
  { id: 6, tableNumber: 6, floor: 2, zoneName: "Lantai 2 — Indoor Lounge AC", qrToken: "SWT-L2-T06-2026" },
  { id: 7, tableNumber: 7, floor: 2, zoneName: "Lantai 2 — Indoor Lounge AC", qrToken: "SWT-L2-T07-2026" },
  { id: 8, tableNumber: 8, floor: 2, zoneName: "Lantai 2 — Indoor Lounge AC", qrToken: "SWT-L2-T08-2026" },
  { id: 9, tableNumber: 9, floor: 3, zoneName: "Lantai 3 — Rooftop Semi-Outdoor (Smoking)", qrToken: "SWT-L3-T09-2026" },
  { id: 10, tableNumber: 10, floor: 3, zoneName: "Lantai 3 — Rooftop Semi-Outdoor (Smoking)", qrToken: "SWT-L3-T10-2026" },
  { id: 11, tableNumber: 11, floor: 3, zoneName: "Lantai 3 — Rooftop Semi-Outdoor (Smoking)", qrToken: "SWT-L3-T11-2026" },
  { id: 12, tableNumber: 12, floor: 3, zoneName: "Lantai 3 — Rooftop Semi-Outdoor (Smoking)", qrToken: "SWT-L3-T12-2026" },
];

export function findTableByNumber(tableNumber: number): TableOption | undefined {
  return CAFE_TABLES.find((t) => t.tableNumber === tableNumber);
}

export function findTableByQr(tableNumber: number, qrToken: string): TableOption | undefined {
  return CAFE_TABLES.find(
    (t) => t.tableNumber === tableNumber && t.qrToken === qrToken
  );
}

export function saveTableSession(session: TableSession): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(TABLE_SESSION_KEY, JSON.stringify(session));
}

export function getTableSession(): TableSession | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(TABLE_SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as TableSession;
  } catch {
    return null;
  }
}

export function clearTableSession(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(TABLE_SESSION_KEY);
}