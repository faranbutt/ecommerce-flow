import { Controller } from '@nestjs/common';
import { EventPattern, MessagePattern } from '@nestjs/microservices';
import { Observable } from 'rxjs';
import { productServiceControllerMethods, productServiceController, ProductRequest, ProductResponse } from 'types/proto/products';

@Controller('products')
@productServiceControllerMethods()
export class ProductsController implements productServiceController {
   getProduct(request: ProductRequest): Promise<ProductResponse> | Observable<ProductResponse> | ProductResponse {
       return {
        productId: 12,
        name: "laptop",
        price: 1000
       }
   }
}
