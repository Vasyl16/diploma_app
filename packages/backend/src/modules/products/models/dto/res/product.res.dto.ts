import { Product } from 'generated/prisma/client';

export class ProductResDto implements Product {
	id: string;
	name: string;
	description: string;
	inStock: number;
	price: number;
	category: string;
	createdAt: Date;
	updatedAt: Date;
}
