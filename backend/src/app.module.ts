import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ProductsModule } from './products/products.module.js';
import { TablesModule } from './tables/tables.module.js';

@Module({
  imports: [PrismaModule, ProductsModule, TablesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
