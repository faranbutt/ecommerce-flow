import { Controller,GatewayTimeoutException,Get,Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';

import { PRODUCT_SERVICE_NAME, PRODUCTS_PACKAGE_NAME, productServiceClient } from 'types/proto/products';

@Controller('products')
export class ProductsController implements OnModuleInit {
    private productService: productServiceClient;
    constructor(@Inject(PRODUCTS_PACKAGE_NAME) private client: ClientGrpc){}
    onModuleInit() {
        this.productService = this.client.getService<productServiceClient>(PRODUCT_SERVICE_NAME);
    }
    @Get()
    findOne(){
        return this.productService.getProduct({productId:12})
    }
}
