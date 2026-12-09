import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateTableDto } from './dto/create-table.dto.js';

@Injectable()
export class TablesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(floor?: number) {
    return this.prisma.tableInfo.findMany({
      where: floor !== undefined ? { floor } : undefined,
      orderBy: { tableNumber: 'asc' },
    });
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
}
