import {
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateTableDto } from './dto/create-table.dto.js';
import { UpdateTableDto } from './dto/update-table.dto.js';

@Injectable()
export class TablesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(floor?: number) {
    return this.prisma.tableInfo.findMany({
      where: floor !== undefined ? { floor } : undefined,
      orderBy: { tableNumber: 'asc' },
    });
  }

  async verifyQr(tableNumber: number, token: string) {
    if (!tableNumber || !token?.trim()) {
      throw new UnprocessableEntityException(
        'Nomor meja dan token QR wajib diisi',
      );
    }

    const table = await this.prisma.tableInfo.findUnique({
      where: { tableNumber },
    });

    if (!table || table.qrToken !== token.trim()) {
      throw new UnprocessableEntityException(
        'Token QR meja tidak valid atau tidak sesuai',
      );
    }

    return table;
  }

  async findOne(id: number) {
    const table = await this.prisma.tableInfo.findUnique({
      where: { id },
    });

    if (!table) {
      throw new NotFoundException(`Table with ID ${id} not found`);
    }

    return table;
  }

  async create(createTableDto: CreateTableDto) {
    return this.prisma.tableInfo.create({
      data: createTableDto,
    });
  }

  async update(id: number, updateTableDto: UpdateTableDto) {
    await this.findOne(id);

    return this.prisma.tableInfo.update({
      where: { id },
      data: updateTableDto,
    });
  }
}