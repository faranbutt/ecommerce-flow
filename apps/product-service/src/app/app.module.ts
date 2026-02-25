import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsController } from '../products/products.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PRODUCTS_PACKAGE_NAME } from 'types/proto/products';
import { join } from 'path';

@Module({
  imports:[],
  controllers: [AppController, ProductsController],
  providers: [AppService],
})
export class AppModule {}
