"use client";

import axios from "axios";
import useSWR from "swr";
import {
  CUSTOMER_MENU_ITEMS,
  FALLBACK_FOOD_IMAGE,
  type Product,
  type ProductCategory,
} from "@/lib/customer-dummy";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

interface ApiProductRaw {
  id: number | string;
  name: string;
  description?: string | null;
  price: number;
  stock?: number;
  category: ProductCategory;
  imageUrl?: string | null;
  image?: string | null;
  isSignature?: boolean;
  isPackage?: boolean;
  isAvailable?: boolean;
}

function normalizeProduct(raw: ApiProductRaw): Product {
  return {
    id: raw.id,
    name: raw.name,
    description: raw.description ?? "",
    price: Number(raw.price) || 0,
    stock: typeof raw.stock === "number" ? raw.stock : 0,
    category: raw.category,
    image: raw.imageUrl || raw.image || FALLBACK_FOOD_IMAGE,
    isSignature: Boolean(raw.isSignature),
    isPackage: Boolean(raw.isPackage || raw.category === "PACKAGE"),
    isAvailable: raw.isAvailable ?? true,
  };
}

const fetcher = async (url: string): Promise<Product[]> => {
  const res = await axios.get(url);
  const payload = Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
  return (payload as ApiProductRaw[]).map(normalizeProduct);
};

export function useCustomerProducts(category?: "ALL" | ProductCategory) {
  const query =
    category && category !== "ALL"
      ? `?category=${encodeURIComponent(category)}`
      : "";

  const { data, error, isLoading, isValidating, mutate } = useSWR<Product[]>(
    `${API_BASE_URL}/products${query}`,
    fetcher,
    {
      shouldRetryOnError: false,
      revalidateOnFocus: false,
    }
  );

  const isUsingApi = Array.isArray(data) && data.length > 0;

  const fallbackProducts =
    category && category !== "ALL"
      ? CUSTOMER_MENU_ITEMS.filter((item) => item.category === category)
      : CUSTOMER_MENU_ITEMS;

  return {
    products: isUsingApi ? data : fallbackProducts,
    isUsingApi,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}