import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { MICROSERVICES_CLIENTS } from '../constants';
import { OrdersController } from '../orders/orders.controller';
import {PRODUCTS_PACKAGE_NAME} from 'types/proto/products'
import { join } from 'path';
import { ProductsController } from '../products/products.controller';
@Module({
  imports: [
    ClientsModule.register([
      {
        name: MICROSERVICES_CLIENTS.USERS_SERVICE,
        transport: Transport.TCP,
        options: {
          port: 3002
        }
      },
      {
        name: MICROSERVICES_CLIENTS.ORDERS_SERVICE,
        transport: Transport.TCP,
        options: {
          port: 3000
        }
      },

      {
        name: PRODUCTS_PACKAGE_NAME,
        transport: Transport.GRPC,
        options: {
          package: PRODUCTS_PACKAGE_NAME,
          protoPath: join(__dirname, 'proto/products.proto'),
          
        }
      }
    ])
  ],
  controllers: [AppController,OrdersController, ProductsController],
  providers: [AppService],
})
export class AppModule {}
