import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/common/prisma/prisma.service';
import { Prisma } from '../../../generated/prisma/client';

@Injectable()
export class OrderDetailsService {
	constructor(private prismaService: PrismaService) {}

	async findByOrderId(orderId: string) {
		return this.prismaService.orderDetail.findMany({
			where: { orderId },
			include: {
				product: true,
			},
		});
	}

	async findById(orderDetailId: string) {
		const orderDetail = await this.prismaService.orderDetail.findUnique({
			where: { orderDetailId },
			include: {
				product: true,
				order: true,
			},
		});

		if (!orderDetail) {
			throw new NotFoundException('Order detail not found');
		}

		return orderDetail;
	}

	async deleteById(orderDetailId: string, tx?: Prisma.TransactionClient) {
		const prisma = tx || this.prismaService;

		const orderDetail = await prisma.orderDetail.findUnique({
			where: { orderDetailId },
			include: { product: true },
		});

		if (!orderDetail) {
			throw new NotFoundException('Order detail not found');
		}

		// Restore stock when order detail is deleted
		await prisma.product.update({
			where: { id: orderDetail.productId },
			data: {
				inStock: {
					increment: orderDetail.quantity,
				},
			},
		});

		return prisma.orderDetail.delete({
			where: { orderDetailId },
		});
	}

	async deleteByOrderId(orderId: string, tx?: Prisma.TransactionClient) {
		const prisma = tx || this.prismaService;

		const orderDetails = await prisma.orderDetail.findMany({
			where: { orderId },
			include: { product: true },
		});

		// Restore stock for all products in order details
		for (const detail of orderDetails) {
			await prisma.product.update({
				where: { id: detail.productId },
				data: {
					inStock: {
						increment: detail.quantity,
					},
				},
			});
		}

		return prisma.orderDetail.deleteMany({
			where: { orderId },
		});
	}
}
