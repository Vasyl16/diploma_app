export enum PaymentStatus {
	COMPLETE = 'COMPLETE',
	FAILED = 'FAILED',
	PENDING = 'PENDING',
}

export enum DeliveryStatus {
	PENDING = 'PENDING',
	IN_TRANSIT = 'IN_TRANSIT',
	DELIVERED = 'DELIVERED',
}

export enum SortOrder {
	ASC = 'asc',
	DESC = 'desc',
}

export type OrderDetail = {
	orderDetailId: string;
	productId: string;
	quantity: number;
	priceAtPurchase: number;
	product?: {
		id: string;
		name: string;
		description: string;
		price: number;
		category: string;
	};
};

export type Order = {
	orderId: string;
	userId: string;
	totalAmount: number;
	paymentStatus: PaymentStatus;
	deliveryStatus: DeliveryStatus;
	createdAt: Date | string;
	updatedAt: Date | string;
	orderDetails?: OrderDetail[];
};

export type CreateOrderDetailDto = {
	productId: string;
	quantity: number;
};

export type CreateOrderDto = {
	orderDetails: CreateOrderDetailDto[];
};

export type UpdateOrderDetailDto = {
	orderDetailId?: string;
	productId: string;
	quantity: number;
};

export type UpdateOrderDto = {
	orderDetails?: UpdateOrderDetailDto[];
};

export type OrdersQueryParams = {
	sortBy?: SortOrder;
	paymentStatus?: PaymentStatus;
	deliveryStatus?: DeliveryStatus;
};
