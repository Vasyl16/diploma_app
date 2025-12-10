import { HttpException, HttpStatus } from '@nestjs/common';

export class EmailNotVerifiedException extends HttpException {
	constructor(message = 'Email is not verified') {
		super(
			{ message, errorCode: 'EMAIL_NOT_VERIFIED' }, // <-- extra code
			HttpStatus.FORBIDDEN, // 403 is better than 400 for this case
		);
	}
}
