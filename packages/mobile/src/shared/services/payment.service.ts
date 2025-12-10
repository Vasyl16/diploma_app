import { HttpFactoryService } from './templat/http-factory.service';

export type CreatePaymentDto = {
	orderId: string;
};

export type PaymentResponse = {
	message: string;
};

class PaymentService {
	private readonly module = 'payments';
	constructor(
		private readonly httpService = new HttpFactoryService().createAuthHttpService(),
	) {}

	public async createPayment(orderId: string): Promise<PaymentResponse> {
		return this.httpService.post<PaymentResponse, CreatePaymentDto>(
			this.module,
			{ orderId },
		);
	}
}

export const paymentService = new PaymentService();
