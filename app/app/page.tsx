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