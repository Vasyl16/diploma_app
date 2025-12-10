import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { OrderDetailsModule } from '../order-details/order-details.module';
import { generateIsExistMiddleware } from '@/common/middlewares/is-exist-entity.middleware';

@Module({
	imports: [OrderDetailsModule],
	providers: [OrdersService],
	controllers: [OrdersController],
	exports: [OrdersService],
})
export class OrdersModule {
	configure(consumer: MiddlewareConsumer) {
		consumer.apply(generateIsExistMiddleware('order')).forRoutes({
			path: 'orders/:id',
			method: RequestMethod.ALL,
		});
	}
}
