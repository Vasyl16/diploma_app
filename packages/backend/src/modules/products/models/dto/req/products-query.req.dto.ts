import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { PriceSortOrder } from '../../enums/sort-filter.enum';

export class ProductsQueryReqDto {
	@IsOptional()
	@IsString()
	name?: string;

	@IsOptional()
	@IsEnum(PriceSortOrder)
	priceSort?: PriceSortOrder;

	@IsOptional()
	@IsInt()
	@Min(1)
	@Type(() => Number)
	page?: number;

	@IsOptional()
	@IsInt()
	@Min(1)
	@Type(() => Number)
	limit?: number;
}
