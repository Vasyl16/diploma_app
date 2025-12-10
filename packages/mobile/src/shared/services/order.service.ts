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

	public async deleteOrderDetail(
		orderId: string,
		orderDetailId: string,
	): Promise<Order | null> {
		// Get current order
		const currentOrder = await this.findOne(orderId);

		// Filter out the order detail to delete
		const remainingOrderDetails =
			currentOrder.orderDetails
				?.filter((detail) => detail.orderDetailId !== orderDetailId)
				.map((detail) => ({
					orderDetailId: detail.orderDetailId,
					productId: detail.productId,
					quantity: detail.quantity,
				})) || [];

		// If no remaining details, delete the entire order
		if (remainingOrderDetails.length === 0) {
			await this.delete(orderId);
			return null; // Order was deleted
		}

		// Update order with remaining details
		return this.update(orderId, {
			orderDetails: remainingOrderDetails,
		});
	}
}

export const orderService = new OrderService();
