import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient, ProductCategory, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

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
    // COFFEE (8 Menu)
    {
      name: 'SweetTable Aren Latte',
      category: ProductCategory.COFFEE,
      description: 'Espresso house-blend, susu segar, dan gula aren organik.',
      price: 24000,
      stock: 50,
      isSignature: true,
      isPackage: false,
      imageUrl: '/images/menu/aren-latte.jpg',
    },
    {
      name: 'SweetTable Strawberry Coffee Latte',
      category: ProductCategory.COFFEE,
      description: 'Selai stroberi homemade, susu creamy, dan espresso.',
      price: 28000,
      stock: 40,
      isSignature: true,
      isPackage: false,
      imageUrl: '/images/menu/strawberry-coffee.jpg',
    },
    {
      name: 'SweetTable Classic Americano',
      category: ProductCategory.COFFEE,
      description: 'Double shot espresso dengan air mineral dingin atau panas.',
      price: 20000,
      stock: 50,
      isSignature: false,
      isPackage: false,
      imageUrl: '/images/menu/americano.jpg',
    },
    {
      name: 'SweetTable Caffe Latte',
      category: ProductCategory.COFFEE,
      description: 'Espresso lembut dengan steamed milk dan microfoam tipis.',
      price: 23000,
      stock: 50,
      isSignature: false,
      isPackage: false,
      imageUrl: '/images/menu/caffe-latte.jpg',
    },
    {
      name: 'SweetTable Caffe Mocha',
      category: ProductCategory.COFFEE,
      description: 'Perpaduan espresso, cokelat dark premium, dan susu segar.',
      price: 26000,
      stock: 45,
      isSignature: false,
      isPackage: false,
      imageUrl: '/images/menu/mocha.jpg',
    },
    {
      name: 'SweetTable Double Espresso',
      category: ProductCategory.COFFEE,
      description: 'Ekstraksi murni biji kopi pilihan khas SweetTable.',
      price: 18000,
      stock: 50,
      isSignature: false,
      isPackage: false,
      imageUrl: '/images/menu/espresso.jpg',
    },
    {
      name: 'SweetTable Cappuccino',
      category: ProductCategory.COFFEE,
      description: 'Keseimbangan espresso dengan foam susu tebal dan bubuk kakao.',
      price: 24000,
      stock: 45,
      isSignature: false,
      isPackage: false,
      imageUrl: '/images/menu/cappuccino.jpg',
    },
    {
      name: 'SweetTable Caramel Macchiato',
      category: ProductCategory.COFFEE,
      description: 'Susu vanila manis dengan shot espresso dan saus karamel.',
      price: 27000,
      stock: 40,
      isSignature: false,
      isPackage: false,
      imageUrl: '/images/menu/macchiato.jpg',
    },
   // NON_COFFEE (4 Menu)
{
      name: 'SweetTable Ceremonial Matcha Latte',
      category: ProductCategory.NON_COFFEE,
      description: 'Bubuk matcha Jepang autentik dikocok lembut dengan susu segar.',
      price: 26000,
      stock: 40,
      isSignature: true,
      isPackage: false,
      imageUrl: '/images/menu/matcha-latte.webp',
    },
    {
      name: 'SweetTable Blue Ocean Sparkle',
      category: ProductCategory.NON_COFFEE,
      description: 'Minuman soda biru segar dengan perasan jeruk dan daun mint.',
      price: 25000,
      stock: 35,
      isSignature: false,
      isPackage: false,
      imageUrl: '/images/menu/blue-ocean.webp',
    },
    {
      name: 'SweetTable Sunset Citrus Mocktail',
      category: ProductCategory.NON_COFFEE,
      description: 'Mocktail buah sitrus tropis dengan garnish jeruk kering.',
      price: 26000,
      stock: 35,
      isSignature: false,
      isPackage: false,
      imageUrl: '/images/menu/sunset-mocktail.webp',
    },
    {
      name: 'SweetTable Fresh Honey Lemon Tea',
      category: ProductCategory.NON_COFFEE,
      description: 'Teh hitam seduh dingin dengan irisan lemon segar dan madu murni.',
      price: 20000,
      stock: 50,
      isSignature: false,
      isPackage: false,
      imageUrl: '/images/menu/lemon-tea.webp',
    },
    // PASTRY (4 Menu)
    {
      name: 'SweetTable Artisan Butter Croissant',
      category: ProductCategory.PASTRY,
      description: 'Croissant renyah berlapis dengan mentega Prancis.',
      price: 22000,
      stock: 30,
      isSignature: true,
      isPackage: false,
      imageUrl: '/images/menu/croissant.jpg',
    },
    {
      name: 'SweetTable Classic French Baguette',
      category: ProductCategory.PASTRY,
      description: 'Roti panjang khas Prancis renyah di luar dan lembut di dalam.',
      price: 25000,
      stock: 20,
      isSignature: false,
      isPackage: false,
      imageUrl: '/images/menu/baguette.jpg',
    },
    {
      name: 'SweetTable Savory Seed Pastry Roll',
      category: ProductCategory.PASTRY,
      description: 'Pastry gulung gurih panggang dengan biji wijen dan flaxseed.',
      price: 23000,
      stock: 25,
      isSignature: false,
      isPackage: false,
      imageUrl: '/images/menu/savory-roll.jpg',
    },
    {
      name: 'SweetTable Choco Bun Roll',
      category: ProductCategory.PASTRY,
      description: 'Roti lembut panggang keemasan dengan isian cokelat lumer.',
      price: 20000,
      stock: 35,
      isSignature: false,
      isPackage: false,
      imageUrl: '/images/menu/choco-bun.jpg',
    },
    {
      name: 'SweetTable Viral Roti Luber Coklat',
      category: ProductCategory.DESSERT,
      description: 'Roti panggang tebal tabur bubuk kakao dengan saus krim lumer.',
      price: 30000,
      stock: 25,
      isSignature: true,
      isPackage: false,
      imageUrl: '/images/menu/roti-luber.jpg',
    },
    {
      name: 'SweetTable Chewy Mochi Cookie',
      category: ProductCategory.DESSERT,
      description: 'Cookies lembut kenyal dengan isian krim matcha pistachio.',
      price: 24000,
      stock: 30,
      isSignature: true,
      isPackage: false,
      imageUrl: '/images/menu/chewy-cookie.jpg',
    },
    {
      name: 'SweetTable Baby Macaron Cup',
      category: ProductCategory.DESSERT,
      description: 'Macaron mini warna-warni khas Prancis berbahan almond.',
      price: 28000,
      stock: 25,
      isSignature: false,
      isPackage: false,
      imageUrl: '/images/menu/macaron.jpg',
    },
    {
      name: 'SweetTable Tiramisu Dessert Box',
      category: ProductCategory.DESSERT,
      description: 'Lapisan roti lembut, krim mascarpone kopi, dan bubuk cokelat.',
      price: 32000,
      stock: 20,
      isSignature: false,
      isPackage: false,
      imageUrl: '/images/menu/tiramisu-box.jpg',
    },
    {
      name: 'SweetTable Choco Cheese Pudding',
      category: ProductCategory.DESSERT,
      description: 'Puding cokelat pekat berpadu dengan lapisan krim keju lembut.',
      price: 25000,
      stock: 25,
      isSignature: false,
      isPackage: false,
      imageUrl: '/images/menu/choco-cheese-pudding.jpg',
    },
  ];

  const count = await prisma.product.count();
  if (count === 0) {
    await prisma.product.createMany({ data: products });
  }

  console.log('Seeding selesai: 2 Staf, 12 Meja (3 Lantai), 24 Menu & Paket.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
