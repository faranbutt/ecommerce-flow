import { Controller, Inject } from '@nestjs/common';
import { ClientProxy, MessagePattern, Payload} from '@nestjs/microservices';
import { MICROSERVICES } from '../constants';

@Controller('orders')
export class OrdersController {
    constructor(@Inject(MICROSERVICES.PRODUCT_REDIS_CLIENT) private productRedisClient:ClientProxy){}
    @MessagePattern('create_order')
    createOrder(@Payload() order:any){
        console.log({'message':'Order recived on the Orders Microservice',order})
        this.productRedisClient.emit("order_created",order);
        // return {message: "Order Created",order}
        return this.productRedisClient.send('get_product',{})
    }
}
