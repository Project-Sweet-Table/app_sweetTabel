'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { UtensilsCrossed, Minus, Plus } from 'lucide-react';

export type ProductCategory = 'COFFEE' | 'NON_COFFEE' | 'PASTRY' | 'DESSERT';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  image?: string;
  isSignature: boolean;
  isAvailable: boolean;
}

interface CartItem {
  product: Product;
  quantity: number;
}
const DATA_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Aren Latte',
    description: 'Espresso house-blend & gula aren organik.',
    price: 24000,
    category: 'COFFEE',
    isSignature: true,
    isAvailable: true,
  },
  {
    id: 'prod-2',
    name: 'Artisan Butter Croissant',
    description: 'Laminasi renyah mentega Prancis.',
    price: 22000,
    category: 'PASTRY',
    isSignature: true,
    isAvailable: true,
  },
  {
    id: 'prod-3',
    name: 'Viral Roti Luber Coklat',
    description: 'Brioche hangat isi ganache Belgian.',
    price: 30000,
    category: 'PASTRY',
    isSignature: true,
    isAvailable: true,
  },
  {
    id: 'prod-4',
    name: 'Cappuccino Artisan',
    description: 'Double shot arabika Gayo dengan microfoam susu lembut.',
    price: 26000,
    category: 'COFFEE',
    isSignature: false,
    isAvailable: true,
  },
  {
    id: 'prod-5',
    name: 'Matcha Oat Latte',
    description: 'Ceremonial Uji matcha dingin bersama oat milk creamy.',
    price: 28000,
    category: 'NON_COFFEE',
    isSignature: false,
    isAvailable: true,
  },
   {
    id: 'prod-6',
    name: 'Basque Burnt Cheesecake',
    description: 'Cheesecake panggang karamel bertekstur lumer lembut.',
    price: 32000,
    category: 'DESSERT',
    isSignature: false,
    isAvailable: true,
  },
];
const CATEGORIES: { label: string; value: 'ALL' | ProductCategory }[] = [
  { label: 'Semua Menu', value: 'ALL' },
  { label: 'Coffee', value: 'COFFEE' },
  { label: 'Non-Coffee', value: 'NON_COFFEE' },
  { label: 'Pastry', value: 'PASTRY' },
  { label: 'Dessert', value: 'DESSERT' },
];
export default function CustomerHomePage() {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | ProductCategory>('ALL');
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'QRIS' | 'VIRTUAL_ACCOUNT'>('QRIS');
  const [cart, setCart] = useState<CartItem[]>([
    { product: DATA_PRODUCTS[1], quantity: 2 },
    { product: DATA_PRODUCTS[0], quantity: 1 },
  ]);
  const signatureItems = useMemo(
    () => DATA_PRODUCTS.filter((item) => item.isSignature).slice(0, 3),
    []
  );

  const filteredMenu = useMemo(() => {
    if (selectedCategory === 'ALL') return DATA_PRODUCTS;
    return DATA_PRODUCTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const totalItems = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );
  const totalPrice = useMemo(
    () =>
      cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
    [cart]
  );

  useEffect(() => {
    const badgeEl = document.getElementById('header-cart-badge');
    if (badgeEl) {
      badgeEl.textContent = String(totalItems);
    }
  }, [totalItems]);
const formatRupiah = (amount: number) =>
    `Rp ${amount.toLocaleString('id-ID')}`;

  const handleAddItem = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };
  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };
  
}