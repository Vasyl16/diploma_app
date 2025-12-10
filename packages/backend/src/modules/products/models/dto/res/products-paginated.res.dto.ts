import { ProductResDto } from './product.res.dto';

export class ProductsPaginatedResDto {
	data: ProductResDto[];
	total: number;
	page: number;
	limit: number;
	totalPages: number;
}
