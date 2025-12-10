import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { generateIsExistMiddleware } from '@/common/middlewares/is-exist-entity.middleware';

@Module({
	providers: [ProductService],
	controllers: [ProductController],
	exports: [],
})
export class ProductModule {
	configure(consumer: MiddlewareConsumer) {
		consumer.apply(generateIsExistMiddleware('product')).forRoutes({
			path: 'products/:id',
			method: RequestMethod.ALL,
		});
	}
}
