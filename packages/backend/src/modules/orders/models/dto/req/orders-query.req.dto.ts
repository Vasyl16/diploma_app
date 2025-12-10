import { IsEnum, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { SortOrder } from '../../enums/sort-order.enum';
import { PaymentStatus, DeliveryStatus } from 'generated/prisma/client';

export class OrdersQueryReqDto {
	@IsOptional()
	@IsEnum(SortOrder)
	sortBy?: SortOrder;

	@IsOptional()
	@IsEnum(PaymentStatus)
	paymentStatus?: PaymentStatus;

	@IsOptional()
	@IsEnum(DeliveryStatus)
	deliveryStatus?: DeliveryStatus;
}
