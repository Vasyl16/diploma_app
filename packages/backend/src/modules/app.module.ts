import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import configuration from '../configs/config';
import { PrismaModule } from '@/common/prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { GlobalExceptionFilter } from '@/common/filters/global-exception.filter';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { UserModule } from './user/user.module';
import { EmailModule } from './email/email.module';
import { ProductModule } from './products/product.module';
import { OrdersModule } from './orders/orders.module';
import { PaymentsModule } from './payments/payments.module';
import { AtGuard } from './auth/guard/at.guard';

@Module({
	imports: [
		ConfigModule.forRoot({
			load: [configuration],
			isGlobal: true,
		}),

		UserModule,

		ProductModule,

		OrdersModule,

		PaymentsModule,

		PrismaModule,
		EmailModule,

		AuthModule,
	],
	controllers: [],
	providers: [
		{
			provide: APP_GUARD,
			useClass: AtGuard,
		},
		{
			provide: APP_FILTER,
			useClass: GlobalExceptionFilter,
		},
	],
})
export class AppModule {}
