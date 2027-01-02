import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { PaymentMethod } from '@prisma/client';

export class OrderItemDto {
  @IsInt()
  @Min(1)
  productId: number;

  @IsInt()
  @Min(1)
  quantity: number;
}

export class CreateOrderDto {
  @IsInt()
  @Min(1)
  tableNumber: number;

  @IsString()
  @IsNotEmpty({ message: 'Token QR meja wajib diisi' })
  qrToken: string;

  @IsString()
  @IsNotEmpty({ message: 'Nama pemesan wajib diisi' })
  customerName: string;

  @IsOptional()
  @IsString()
  customerPhone?: string;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsEnum(PaymentMethod, {
    message: 'Metode pembayaran harus QRIS, VIRTUAL_ACCOUNT, atau CASH',
  })
  paymentMethod: PaymentMethod;

  @IsArray()
  @ArrayMinSize(1, { message: 'Pesanan minimal memiliki 1 menu' })
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];
}
