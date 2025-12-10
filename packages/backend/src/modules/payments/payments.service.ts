import {
	Injectable,
	NotFoundException,
	BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '@/common/prisma/prisma.service';
import { PaymentResult, PaymentStatus } from 'generated/prisma/enums';

@Injectable()
export class PaymentsService {
	constructor(private prismaService: PrismaService) {}

	async createPayment(orderId: string) {
		// Get the order
		const order = await this.prismaService.order.findUnique({
			where: { orderId },
		});

		if (!order) {
			throw new NotFoundException('Order not found');
		}

		// Check if order already has a successful payment
		const existingPayment = await this.prismaService.payment.findFirst({
			where: {
				orderId,
				paymentStatus: PaymentResult.SUCCESS,
			},
		});

		if (existingPayment) {
			throw new BadRequestException(
				'Order already has a successful payment',
			);
		}

		// Random 50/50 chance for SUCCESS or FAILED
		const paymentStatus =
			Math.random() < 0.5 ? PaymentResult.SUCCESS : PaymentResult.FAILED;

		// Generate transaction ID (optional, can be null for failed payments)
		const transactionId =
			paymentStatus === PaymentResult.SUCCESS
				? `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
				: null;

		// Create payment and update order in a transaction
		return this.prismaService.$transaction(async (tx) => {
			// Create payment
			const payment = await tx.payment.create({
				data: {
					orderId,
					totalAmount: order.totalAmount,
					paymentStatus,
					transactionId,
				},
			});

			// Update order payment status based on payment result
			const orderPaymentStatus =
				paymentStatus === PaymentResult.SUCCESS
					? PaymentStatus.COMPLETE
					: PaymentStatus.FAILED;

			await tx.order.update({
				where: { orderId },
				data: {
					paymentStatus: orderPaymentStatus,
				},
			});

			return payment;
		});
	}
}
