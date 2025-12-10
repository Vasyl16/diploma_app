import {
	IsInt,
	IsNumber,
	IsOptional,
	IsPositive,
	IsString,
	Min,
} from 'class-validator';
import { Product } from 'generated/prisma/client';

export class ProductBaseReqDto
	implements Omit<Product, 'id' | 'createdAt' | 'updatedAt'>
{
	@IsString()
	name: string;

	@IsString()
	description: string;

	@IsInt()
	@Min(0)
	inStock: number;

	@IsNumber()
	@IsPositive()
	price: number;

	@IsString()
	category: string;
}
