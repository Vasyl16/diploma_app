import {
	Controller,
	Post,
	Body,
	HttpCode,
	HttpStatus,
	BadRequestException,
} from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './models/dto/req/create-payment.req.dto';
import { PaymentResult } from 'generated/prisma/enums';

@Controller('payments')
export class PaymentsController {
	constructor(private readonly paymentsService: PaymentsService) {}

	@Post()
	@HttpCode(HttpStatus.OK)
	async createPayment(@Body() dto: CreatePaymentDto) {
		const payment = await this.paymentsService.createPayment(dto.orderId);

		// If payment failed, throw error
		if (payment.paymentStatus === PaymentResult.FAILED) {
			throw new BadRequestException('Payment failed');
		}

		// If payment successful, return OK
		return { message: 'OK' };
	}
}
