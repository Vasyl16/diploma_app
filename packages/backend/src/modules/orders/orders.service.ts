import {
	Injectable,
	NotFoundException,
	BadRequestException,
	ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '@/common/prisma/prisma.service';
import { UpdateOrderDto } from './models/dto/req/update-order.req.dto';
import { OrdersQueryReqDto } from './models/dto/req/orders-query.req.dto';
import { OrderDetailsService } from '../order-details/order-details.service';
import { Prisma } from '../../../generated/prisma/client';
import { SortOrder } from './models/enums/sort-order.enum';
import { Role, PaymentStatus } from 'generated/prisma/enums';

@Injectable()
export class OrdersService {
	constructor(
		private prismaService: PrismaService,
		private orderDetailsService: OrderDetailsService,
	) {}

	async getAll(query: OrdersQueryReqDto = {}, userId: string) {
		const {
			sortBy = SortOrder.DESC,
			paymentStatus,
			deliveryStatus,
		} = query;

		const where: Prisma.OrderWhereInput = {
			userId, // Filter by current user's ID
		};

		if (paymentStatus) {
			where.paymentStatus = paymentStatus;
		}

		if (deliveryStatus) {
			where.deliveryStatus = deliveryStatus;
		}

		return this.prismaService.order.findMany({
			where,
			orderBy: {
				createdAt: sortBy,
			},
			include: {
				user: {
					select: {
						id: true,
						email: true,
						fullName: true,
					},
				},
				orderDetails: {
					include: {
						product: {
							select: {
								id: true,
								name: true,
								price: true,
							},
						},
					},
				},
			},
		});
	}

	async getById(orderId: string, userId: string, userRole: Role) {
		const order = await this.prismaService.order.findUnique({
			where: { orderId },
			include: {
				user: {
					select: {
						id: true,
						email: true,
						fullName: true,
						phoneNumber: true,
						shippingAddress: true,
					},
				},
				orderDetails: {
					include: {
						product: {
							select: {
								id: true,
								name: true,
							},
						},
					},
				},
			},
		});

		if (!order) {
			throw new NotFoundException('Order not found');
		}

		// Check if user is owner or admin
		if (userRole !== Role.ADMIN && order.userId !== userId) {
			throw new ForbiddenException(
				'You do not have permission to access this order',
			);
		}

		return order;
	}

	async update(
		orderId: string,
		dto: UpdateOrderDto,
		userId: string,
		userRole: Role,
	) {
		const order = await this.prismaService.order.findUnique({
			where: { orderId },
			include: {
				orderDetails: {
					include: {
						product: true,
					},
				},
			},
		});

		if (!order) {
			throw new NotFoundException('Order not found');
		}

		// Check if user is owner or admin
		if (userRole !== Role.ADMIN && order.userId !== userId) {
			throw new ForbiddenException(
				'You do not have permission to update this order',
			);
		}

		// Check if order can be updated (only FAILED or PENDING)
		if (order.paymentStatus === PaymentStatus.COMPLETE) {
			throw new BadRequestException(
				'Cannot update order with COMPLETE payment status. Only orders with FAILED or PENDING status can be updated.',
			);
		}

		// If orderDetails is empty array, delete the order
		if (dto.orderDetails && dto.orderDetails.length === 0) {
			return this.deleteById(orderId, userId, userRole);
		}

		// If orderDetails are provided, update them with stock control
		if (dto.orderDetails) {
			const orderDetailsToUpdate = dto.orderDetails;
			return this.prismaService.$transaction(async (tx) => {
				const currentOrderDetails = order.orderDetails;
				const newOrderDetailsMap = new Map(
					orderDetailsToUpdate.map((detail) => [
						detail.orderDetailId || `new_${detail.productId}`,
						detail,
					]),
				);

				// Find order details to delete (exist in current but not in new)
				const toDelete = currentOrderDetails.filter(
					(current) => !newOrderDetailsMap.has(current.orderDetailId),
				);

				// Find order details to update (exist in both)
				const toUpdate = currentOrderDetails.filter((current) =>
					newOrderDetailsMap.has(current.orderDetailId),
				);

				// Find order details to create (new productId without orderDetailId)
				const toCreate = orderDetailsToUpdate.filter(
					(detail) => !detail.orderDetailId,
				);

				// Delete order details and restore stock using OrderDetailsService
				for (const detailToDelete of toDelete) {
					await this.orderDetailsService.deleteById(
						detailToDelete.orderDetailId,
						tx,
					);
				}

				// Update existing order details and adjust stock
				for (const currentDetail of toUpdate) {
					const updateData = newOrderDetailsMap.get(
						currentDetail.orderDetailId,
					);
					if (!updateData) continue;

					const quantityDiff =
						updateData.quantity - currentDetail.quantity;

					// Get current product to check stock
					const product = await tx.product.findUnique({
						where: { id: updateData.productId },
					});

					if (!product) {
						throw new NotFoundException(
							`Product with id ${updateData.productId} not found`,
						);
					}

					// If increasing quantity, check stock availability
					if (quantityDiff > 0) {
						if (product.inStock < quantityDiff) {
							throw new BadRequestException(
								`Insufficient stock for product ${product.name}. Available: ${product.inStock}, Requested additional: ${quantityDiff}`,
							);
						}
					}

					// Update order detail
					await tx.orderDetail.update({
						where: { orderDetailId: currentDetail.orderDetailId },
						data: {
							quantity: updateData.quantity,
							priceAtPurchase: product.price, // Update price to current price
						},
					});

					// Adjust stock
					await tx.product.update({
						where: { id: updateData.productId },
						data: {
							inStock: {
								decrement: quantityDiff,
							},
						},
					});
				}

				// Create new order details and decrement stock
				for (const newDetail of toCreate) {
					const product = await tx.product.findUnique({
						where: { id: newDetail.productId },
					});

					if (!product) {
						throw new NotFoundException(
							`Product with id ${newDetail.productId} not found`,
						);
					}

					if (product.inStock < newDetail.quantity) {
						throw new BadRequestException(
							`Insufficient stock for product ${product.name}. Available: ${product.inStock}, Requested: ${newDetail.quantity}`,
						);
					}

					// Create order detail
					await tx.orderDetail.create({
						data: {
							orderId,
							productId: newDetail.productId,
							quantity: newDetail.quantity,
							priceAtPurchase: product.price,
						},
					});

					// Decrement stock
					await tx.product.update({
						where: { id: newDetail.productId },
						data: {
							inStock: {
								decrement: newDetail.quantity,
							},
						},
					});
				}

				// Recalculate total amount
				const updatedOrderDetails = await tx.orderDetail.findMany({
					where: { orderId },
					include: { product: true },
				});

				const totalAmount = updatedOrderDetails.reduce(
					(sum, detail) =>
						sum + detail.priceAtPurchase * detail.quantity,
					0,
				);

				// Update order with new total amount
				return tx.order.update({
					where: { orderId },
					data: {
						totalAmount,
					},
					include: {
						orderDetails: {
							include: {
								product: true,
							},
						},
					},
				});
			});
		}

		// If no orderDetails provided, return the order as is
		return order;
	}

	async deleteById(orderId: string, userId: string, userRole: Role) {
		const order = await this.prismaService.order.findUnique({
			where: { orderId },
		});

		if (!order) {
			throw new NotFoundException('Order not found');
		}

		// Check if user is owner or admin
		if (userRole !== Role.ADMIN && order.userId !== userId) {
			throw new ForbiddenException(
				'You do not have permission to delete this order',
			);
		}

		// Check if order can be deleted (only FAILED or PENDING)
		if (order.paymentStatus === PaymentStatus.COMPLETE) {
			throw new BadRequestException(
				'Cannot delete order with COMPLETE payment status. Only orders with FAILED or PENDING status can be deleted.',
			);
		}

		// Use transaction to ensure atomicity
		return this.prismaService.$transaction(async (tx) => {
			// Delete payment if it exists (must be deleted before order due to foreign key)
			await tx.payment.deleteMany({
				where: { orderId },
			});

			// Delete order details (this will restore stock)
			await this.orderDetailsService.deleteByOrderId(orderId, tx);

			// Delete the order
			return tx.order.delete({
				where: { orderId },
			});
		});
	}

	async createOrder(
		userId: string,
		orderDetails: Array<{ productId: string; quantity: number }>,
	) {
		return this.prismaService.$transaction(async (tx) => {
			// Validate products and check stock availability
			const products = await Promise.all(
				orderDetails.map((detail) =>
					tx.product.findUnique({
						where: { id: detail.productId },
					}),
				),
			);

			for (let i = 0; i < products.length; i++) {
				const product = products[i];
				if (!product) {
					throw new NotFoundException(
						`Product with id ${orderDetails[i].productId} not found`,
					);
				}

				if (product.inStock < orderDetails[i].quantity) {
					throw new BadRequestException(
						`Insufficient stock for product ${product.name}, id: ${product.id}. Available: ${product.inStock}, Requested: ${orderDetails[i].quantity}`,
					);
				}
			}

			const validProducts = products.filter(
				(p): p is NonNullable<typeof p> => p !== null,
			);

			// Calculate total amount
			let totalAmount = 0;
			const orderDetailsData = orderDetails.map((detail) => {
				const product = validProducts.find(
					(p) => p.id === detail.productId,
				);
				if (!product) {
					throw new NotFoundException(
						`Product with id ${detail.productId} not found`,
					);
				}
				const priceAtPurchase = product.price;
				const subtotal = priceAtPurchase * detail.quantity;
				totalAmount += subtotal;

				return {
					productId: detail.productId,
					quantity: detail.quantity,
					priceAtPurchase,
				};
			});

			// Create order
			const order = await tx.order.create({
				data: {
					userId,
					totalAmount,
					orderDetails: {
						create: orderDetailsData,
					},
				},
				include: {
					orderDetails: {
						include: {
							product: true,
						},
					},
				},
			});

			// Update stock for all products
			await Promise.all(
				orderDetails.map((detail) =>
					tx.product.update({
						where: { id: detail.productId },
						data: {
							inStock: {
								decrement: detail.quantity,
							},
						},
					}),
				),
			);

			return order;
		});
	}
}
