import { Order, PaymentStatus, DeliveryStatus } from 'generated/prisma/client';

export class OrderResDto implements Order {
	orderId: string;
	userId: string;
	totalAmount: number;
	paymentStatus: PaymentStatus;
	deliveryStatus: DeliveryStatus;
	createdAt: Date;
	updatedAt: Date;
}
