import {
	Order,
	CreateOrderDto,
	UpdateOrderDto,
	OrdersQueryParams,
} from 'src/types/order.types';
import { HttpFactoryService } from './templat/http-factory.service';

class OrderService {
	private readonly module = 'orders';
	constructor(
		private readonly httpService = new HttpFactoryService().createAuthHttpService(),
	) {}

	public async findAll(query?: OrdersQueryParams): Promise<Order[]> {
		const url = query
			? this.httpService.createQueryLink(`${this.module}`, query)
			: this.module;

		return this.httpService.get<Order[]>(url);
	}

	public async findOne(id: string): Promise<Order> {
		return this.httpService.get<Order>(`${this.module}/${id}`);
	}

	public async create(body: CreateOrderDto): Promise<Order> {
		return this.httpService.post<Order, CreateOrderDto>(this.module, body);
	}

	public async update(id: string, body: UpdateOrderDto): Promise<Order> {
		return this.httpService.put<Order, UpdateOrderDto>(
			`${this.module}/${id}`,
			body,
		);
	}

	public async delete(id: string): Promise<void> {
		await this.httpService.delete(`${this.module}/${id}`);
		return;
	}
}

export const orderService = new OrderService();
