import {
	Product,
	ProductsQueryParams,
	CreateProductBody,
	UpdateProductBody,
	ProductsPaginatedResponse,
} from 'src/types/product.types';
import { HttpFactoryService } from './templat/http-factory.service';

class ProductService {
	private readonly module = 'products';
	constructor(
		private readonly httpService = new HttpFactoryService().createAuthHttpService(),
	) {}

	public async findAll(
		query?: ProductsQueryParams,
	): Promise<ProductsPaginatedResponse> {
		const url = query
			? this.httpService.createQueryLink(`${this.module}`, query)
			: this.module;

		return this.httpService.get<ProductsPaginatedResponse>(url);
	}

	public async findOne(id: string): Promise<Product> {
		return this.httpService.get<Product>(`${this.module}/${id}`);
	}

	// public async create(body: CreateProductBody): Promise<Product> {
	// 	return this.httpService.post<Product, CreateProductBody>(
	// 		this.module,
	// 		body,
	// 	);
	// }

	// public async update(id: string, body: UpdateProductBody): Promise<Product> {
	// 	return this.httpService.put<Product, UpdateProductBody>(
	// 		`${this.module}/${id}`,
	// 		body,
	// 	);
	// }

	// public async delete(id: string): Promise<void> {
	// 	await this.httpService.delete(`${this.module}/${id}`);
	// 	return;
	// }
}

export const productService = new ProductService();
