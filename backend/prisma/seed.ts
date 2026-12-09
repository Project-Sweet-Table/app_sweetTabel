import { PrismaClient, ProductCategory, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Memulai seeding database SweetTable...');

  const hashedPassword = await bcrypt.hash('sweettable123', 10);

  // 1. Seeding 2 Akun Staf (Admin & Kasir/Dapur)
  await prisma.user.upsert({
    where: { username: 'admin_sweet' },
    update: {},
    create: {
      nama: 'Admin SweetTable',
      username: 'admin_sweet',
      password: hashedPassword,
      role: Role.ADMIN,
    },
  });

  await prisma.user.upsert({
    where: { username: 'kasir_alfarabi' },
    update: {},
    create: {
      nama: 'Alfarabi (Staf)',
      username: 'kasir_alfarabi',
      password: hashedPassword,
      role: Role.STAFF,
    },
  });

  // 2. Seeding 12 Meja untuk Ruko 3 Lantai
  for (let i = 1; i <= 12; i++) {
    const floor = i <= 4 ? 1 : i <= 8 ? 2 : 3;
    const zoneName =
      floor === 1
        ? 'Lantai 1 — Indoor Non-Smoking'
        : floor === 2
        ? 'Lantai 2 — Indoor Lounge AC'
        : 'Lantai 3 — Rooftop Semi-Outdoor (Smoking)';

    await prisma.tableInfo.upsert({
      where: { tableNumber: i },
      update: {},
      create: {
        tableNumber: i,
        floor,
        zoneName,
        qrToken: `SWT-L${floor}-T${i.toString().padStart(2, '0')}-2026`,
        isOccupied: false,
      },
    });
  }
  const products = [
    {
      name: 'Paket Sarapan Eropa (Croissant + Aren Latte)',
      category: ProductCategory.PACKAGE,
      description: '1 Artisan Butter Croissant hangat + 1 SweetTable Aren Latte.',
      price: 40000,
      stock: 30,
      isSignature: true,
      isPackage: true,
      imageUrl: '/images/menu/paket-sarapan.jpg',
    },
    {
      name: 'Paket Sore Manis (Roti Luber + Matcha Latte)',
      category: ProductCategory.PACKAGE,
      description: '1 Viral Roti Luber Coklat + 1 Ceremonial Matcha Latte.',
      price: 48000,
      stock: 25,
      isSignature: true,
      isPackage: true,
      imageUrl: '/images/menu/paket-sore.jpg',
    },
    {
      name: 'Paket Berdua (2 Mochi Cookie + 2 Caffe Latte)',
      category: ProductCategory.PACKAGE,
      description: '2 Chewy Mochi Cookie + 2 SweetTable Caffe Latte.',
      price: 85000,
      stock: 20,
      isSignature: false,
      isPackage: true,
      imageUrl: '/images/menu/paket-berdua.jpg',
    },
  ]