"use client";

import useSWR from "swr";
import { adminApi } from "@/lib/api";
import { DUMMY_ORDERS } from "@/lib/admin-dummy";
import type { AdminOrder } from "@/lib/admin-types";

const fetchOrders = async (url: string): Promise<AdminOrder[]> => {
  const { data } = await adminApi.get<AdminOrder[]>(url);
  return data;
};

export function useAdminOrders() {
  const { data, error, isLoading, isValidating, mutate } = useSWR<
    AdminOrder[]
  >("/orders", fetchOrders, {
    refreshInterval: 3000,
    revalidateOnFocus: true,
    shouldRetryOnError: false,
  });

  const isUsingFallback = Boolean(error) || (!isLoading && !data);
  const orders = data && data.length > 0 ? data : DUMMY_ORDERS;

  return {
    orders,
    isLoading,
    isValidating,
    isUsingFallback,
    mutateOrders: mutate,
  };
}