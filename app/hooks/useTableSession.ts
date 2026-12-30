"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  clearTableSession,
  findTableByNumber,
  findTableByQr,
  getTableSession,
  saveTableSession,
  type TableSession,
} from "@/lib/table-session";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export function useTableSession() {
  const searchParams = useSearchParams();
  const [session, setSession] = useState<TableSession | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [qrError, setQrError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const rawTable = searchParams.get("table");
    const rawToken = searchParams.get("token");

    const syncTableSession = async () => {
      // Jika URL membawa parameter ?table=...
      if (rawTable) {
        const tableNumber = Number(rawTable.replace(/^#/, ""));

        if (!Number.isInteger(tableNumber) || tableNumber <= 0) {
          if (isMounted) {
            setQrError("Nomor meja pada tautan QR tidak valid.");
          }
          return;
        }

        // Kasus A: Ada token QR (?table=X&token=Y) -> validasi ke backend dulu
        if (rawToken) {
          if (isMounted) {
            setIsVerifying(true);
            setQrError(null);
          }

          try {
            const url = `${API_BASE_URL}/tables/verify?table=${tableNumber}&token=${encodeURIComponent(rawToken)}`;
            const res = await fetch(url);

            if (res.ok) {
              const json = await res.json();
              const data = json?.data ?? json;
              const fallbackLocal = findTableByNumber(tableNumber);

              const verified: TableSession = {
                tableNumber: Number(data?.tableNumber ?? tableNumber),
                floor: Number(data?.floor ?? fallbackLocal?.floor ?? 1),
                zoneName:
                  data?.zoneName ??
                  fallbackLocal?.zoneName ??
                  `Lantai ${fallbackLocal?.floor ?? 1}`,
                qrToken: data?.qrToken ?? rawToken,
                source: "QR",
              };

              saveTableSession(verified);
              if (isMounted) {
                setSession(verified);
                setQrError(null);
              }
              return;
            }

            // Jika endpoint belum ada (404), pakai fallback data lokal agar UI tetap jalan
            if (res.status !== 404) {
              if (isMounted) {
                setQrError(
                  "Token QR meja tidak valid atau sudah kedaluwarsa. Silakan pindai ulang QR di meja Anda."
                );
              }
              return;
            }
          } catch {
            // Backend sedang offline -> lanjut ke validasi lokal di bawah
          } finally {
            if (isMounted) setIsVerifying(false);
          }

          const localMatch = findTableByQr(tableNumber, rawToken);
          if (!localMatch) {
            if (isMounted) {
              setQrError(
                "Token QR meja tidak cocok dengan daftar meja SweetTable."
              );
            }
            return;
          }

          const verifiedLocal: TableSession = {
            tableNumber: localMatch.tableNumber,
            floor: localMatch.floor,
            zoneName: localMatch.zoneName,
            qrToken: localMatch.qrToken,
            source: "QR",
          };

          saveTableSession(verifiedLocal);
          if (isMounted) {
            setSession(verifiedLocal);
            setQrError(null);
          }
          return;
        }

        // Kasus B: Hanya ?table=X (dari simulasi pilih meja manual)
        const manualTable = findTableByNumber(tableNumber);
        if (manualTable) {
          const manualSession: TableSession = {
            tableNumber: manualTable.tableNumber,
            floor: manualTable.floor,
            zoneName: manualTable.zoneName,
            qrToken: manualTable.qrToken,
            source: "MANUAL",
          };
          saveTableSession(manualSession);
          if (isMounted) {
            setSession(manualSession);
            setQrError(null);
          }
        }
        return;
      }

      // Jika URL tidak membawa ?table=, pulihkan sesi sebelumnya dari sessionStorage
      const saved = getTableSession();
      if (isMounted) {
        setSession(saved);
        setQrError(null);
      }
    };

    syncTableSession();

    return () => {
      isMounted = false;
    };
  }, [searchParams]);

  const selectManualTable = useCallback((tableNumber: number) => {
    const found = findTableByNumber(tableNumber);
    if (!found) return;

    const nextSession: TableSession = {
      tableNumber: found.tableNumber,
      floor: found.floor,
      zoneName: found.zoneName,
      qrToken: found.qrToken,
      source: "MANUAL",
    };

    saveTableSession(nextSession);
    setSession(nextSession);
    setQrError(null);
  }, []);

  const resetTableSession = useCallback(() => {
    clearTableSession();
    setSession(null);
    setQrError(null);
  }, []);

  return {
    session,
    isVerifying,
    qrError,
    isLockedByQr: session?.source === "QR",
    selectManualTable,
    resetTableSession,
  };
}