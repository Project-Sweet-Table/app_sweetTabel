"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { toast } from "sonner";
import type { Product } from "@/lib/customer-dummy";

const CART_STORAGE_KEY = "sweettable_cart";

const subscribeCartStore = (callback: () => void) => {
  window.addEventListener("storage", callback);
  window.addEventListener("sweettable-cart-count", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("sweettable-cart-count", callback);
  };
};

const getCartSnapshot = () => {
  try {
    return window.localStorage.getItem(CART_STORAGE_KEY) ?? "{}";
  } catch {
    return "{}";
  }
};

const getCartServerSnapshot = () => "{}";

export interface CartEntry {
  product: Product;
  qty: number;
}

export function useCustomerCart(products: Product[]) {
  const cartJson = useSyncExternalStore(
    subscribeCartStore,
    getCartSnapshot,
    getCartServerSnapshot
  );

  const cart = useMemo(() => {
    try {
      const parsed = JSON.parse(cartJson) as Record<string, number>;
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }, [cartJson]);

  const persistCart = useCallback((nextCart: Record<string, number>) => {
    const totalQty = Object.values(nextCart).reduce(
      (sum, n) => sum + (typeof n === "number" && n > 0 ? n : 0),
      0
    );
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextCart));
    } catch {
      // Abaikan jika penyimpanan lokal penuh
    }
    window.dispatchEvent(
      new CustomEvent("sweettable-cart-count", { detail: totalQty })
    );
  }, []);

  const addItem = useCallback(
    (product: Product) => {
      const key = String(product.id);
      const currentQty = cart[key] ?? 0;

      if (!product.isAvailable || product.stock <= 0) {
        toast.error(`Maaf, stok ${product.name} sedang habis.`);
        return;
      }

      if (currentQty >= product.stock) {
        toast.warning(
          `Jumlah ${product.name} sudah mencapai batas stok (${product.stock}).`
        );
        return;
      }

      persistCart({
        ...cart,
        [key]: currentQty + 1,
      });
    },
    [cart, persistCart]
  );

  const decreaseItem = useCallback(
    (productId: number | string) => {
      const key = String(productId);
      const currentQty = cart[key] ?? 0;
      if (currentQty <= 1) {
        const copy = { ...cart };
        delete copy[key];
        persistCart(copy);
        return;
      }
      persistCart({
        ...cart,
        [key]: currentQty - 1,
      });
    },
    [cart, persistCart]
  );

  const removeItem = useCallback(
    (productId: number | string) => {
      const key = String(productId);
      const copy = { ...cart };
      delete copy[key];
      persistCart(copy);
    },
    [cart, persistCart]
  );

  const clearCart = useCallback(() => {
    persistCart({});
  }, [persistCart]);

  const cartEntries = useMemo<CartEntry[]>(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const product = products.find((item) => String(item.id) === id);
        return product ? { product, qty } : null;
      })
      .filter((entry): entry is CartEntry => Boolean(entry));
  }, [cart, products]);

  const totalItems = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.qty, 0),
    [cartEntries]
  );

  const totalPrice = useMemo(
    () =>
      cartEntries.reduce(
        (sum, entry) => sum + entry.product.price * entry.qty,
        0
      ),
    [cartEntries]
  );

  return {
    cart,
    cartEntries,
    totalItems,
    totalPrice,
    addItem,
    decreaseItem,
    removeItem,
    clearCart,
  };
}