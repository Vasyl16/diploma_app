import {
	IsOptional,
	IsArray,
	ValidateNested,
	IsString,
	IsNumber,
	IsPositive,
	IsNotEmpty,
} from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateOrderDetailDto {
	@IsOptional()
	@IsString()
	orderDetailId?: string; // If not provided, it's a new order detail

	@IsString()
	@IsNotEmpty()
	productId: string;

	@IsNumber()
	@IsPositive()
	quantity: number;
}

export class UpdateOrderDto {
	@IsOptional()
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => UpdateOrderDetailDto)
	orderDetails?: UpdateOrderDetailDto[];
}
