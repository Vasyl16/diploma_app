export type Product = {
	id: string;
	name: string;
	description: string;
	inStock: number;
	price: number;
	category: string;
	createdAt: Date;
	updatedAt: Date;
};

export enum PriceSortOrder {
	ASC = 'asc',
	DESC = 'desc',
}

export type ProductsQueryParams = {
	name?: string;
	priceSort?: PriceSortOrder;
	page?: number;
	limit?: number;
};

export type CreateProductBody = {
	name: string;
	description: string;
	inStock: number;
	price: number;
	category: string;
};

export type UpdateProductBody = {
	name?: string;
	description?: string;
	inStock?: number;
	price?: number;
	category?: string;
};

export type ProductsPaginatedResponse = {
	data: Product[];
	total: number;
	page: number;
	limit: number;
	totalPages: number;
};
