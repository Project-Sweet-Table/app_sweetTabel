'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { UtensilsCrossed, Minus, Plus } from 'lucide-react';

export type ProductCategory = 'COFFEE' | 'NON_COFFEE' | 'PASTRY' | 'DESSERT';
