import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { OrderStatus, PaymentStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateOrderDto } from './dto/create-order.dto.js';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  private generateOrderCode(): string {
    const now = new Date();
    const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(
      2,
      '0',
    )}${String(now.getDate()).padStart(2, '0')}`;
    const randPart = Math.floor(1000 + Math.random() * 9000);
    return `SWT-${datePart}-${randPart}`;
  }

  private formatOrder(order: any) {
    return {
      id: order.id,
      orderCode: order.orderCode,
      tableId: order.tableId,
      tableNumber: order.table?.tableNumber ?? 1,
      floor: order.table?.floor ?? 1,
      zoneName: order.table?.zoneName ?? 'Lantai 1',
      customerName: order.customerName,
      customerPhone: order.customerPhone,
      notes: order.notes,
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,
      status: order.status,
      totalPrice: order.totalPrice,
      createdAt: order.createdAt,
      items: (order.items ?? []).map((item: any) => ({
        id: item.id,
        productId: item.productId,
        name: item.product?.name ?? 'Menu',
        quantity: item.quantity,
        price: item.product?.price ?? Math.round(item.subtotal / item.quantity),
        subtotal: item.subtotal,
      })),
    };
  }

  async create(dto: CreateOrderDto) {
    const targetTableNumber = dto.tableNumber ?? 1;

    const table = await this.prisma.tableInfo.findUnique({
      where: { tableNumber: targetTableNumber },
    });

    if (!table) {
      throw new NotFoundException(`Meja #${targetTableNumber} tidak ditemukan`);
    }

    if (dto.qrToken && table.qrToken !== dto.qrToken.trim()) {
      throw new UnprocessableEntityException(
        'Token QR meja tidak valid atau tidak sesuai',
      );
    }

    if (!dto.items || dto.items.length === 0) {
      throw new BadRequestException('Pesanan minimal berisi 1 menu');
    }

    const createdOrder = await this.prisma.$transaction(async (tx) => {
      let totalPrice = 0;
      const itemsToCreate: {
        productId: number;
        quantity: number;
        subtotal: number;
      }[] = [];

      for (const item of dto.items) {
        const product = await tx.product.findUnique({
          where: { id: item.productId },
        });

        if (!product || !product.isAvailable) {
          throw new UnprocessableEntityException(
            `Produk ID ${item.productId} tidak tersedia`,
          );
        }

        if (product.stock < item.quantity) {
          throw new UnprocessableEntityException(
            `Stok "${product.name}" tidak cukup (sisa ${product.stock})`,
          );
        }

        const subtotal = product.price * item.quantity;
        totalPrice += subtotal;

        await tx.product.update({
          where: { id: product.id },
          data: { stock: { decrement: item.quantity } },
        });

        itemsToCreate.push({
          productId: product.id,
          quantity: item.quantity,
          subtotal,
        });
      }

      const order = await tx.order.create({
        data: {
          orderCode: this.generateOrderCode(),
          tableId: table.id,
          customerName: dto.customerName.trim(),
          customerPhone: dto.customerPhone?.trim() || null,
          notes: dto.notes?.trim() || null,
          paymentMethod: dto.paymentMethod,
          paymentStatus: PaymentStatus.UNPAID,
          status: OrderStatus.PENDING,
          totalPrice,
          items: {
            create: itemsToCreate,
          },
        },
        include: {
          table: true,
          items: { include: { product: true } },
        },
      });

      await tx.tableInfo.update({
        where: { id: table.id },
        data: { isOccupied: true },
      });

      return order;
    });

    return this.formatOrder(createdOrder);
  }

  async findAll(paymentStatus?: PaymentStatus) {
    const orders = await this.prisma.order.findMany({
      where: paymentStatus ? { paymentStatus } : undefined,
      include: {
        table: true,
        items: { include: { product: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return orders.map((order) => this.formatOrder(order));
  }

  async findOne(id: number) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: {
        table: true,
        items: { include: { product: true } },
      },
    });

    if (!order) {
      throw new NotFoundException(`Pesanan dengan ID ${id} tidak ditemukan`);
    }

    return this.formatOrder(order);
  }

  async updateStatus(id: number, status: OrderStatus) {
    const existing = await this.prisma.order.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Pesanan dengan ID ${id} tidak ditemukan`);
    }

    const updated = await this.prisma.$transaction(async (tx) => {
      const order = await tx.order.update({
        where: { id },
        data: { status },
        include: {
          table: true,
          items: { include: { product: true } },
        },
      });

      if (
        status === OrderStatus.COMPLETED ||
        status === OrderStatus.CANCELLED
      ) {
        await tx.tableInfo.update({
          where: { id: existing.tableId },
          data: { isOccupied: false },
        });
      }

      return order;
    });

    return this.formatOrder(updated);
  }

  async confirmPayment(id: number) {
    const existing = await this.prisma.order.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Pesanan dengan ID ${id} tidak ditemukan`);
    }

    const updated = await this.prisma.order.update({
      where: { id },
      data: { paymentStatus: PaymentStatus.PAID },
      include: {
        table: true,
        items: { include: { product: true } },
      },
    });

    return this.formatOrder(updated);
  }
}