import {
	IsNumber,
	IsPositive,
	IsArray,
	ValidateNested,
	IsNotEmpty,
	IsString,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateOrderDetailDto {
	@IsString()
	@IsNotEmpty()
	productId: string;

	@IsNumber()
	@IsPositive()
	quantity: number;
}

export class CreateOrderDto {
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => CreateOrderDetailDto)
	orderDetails: CreateOrderDetailDto[];
}
