import {
	ArgumentsHost,
	BadRequestException,
	Catch,
	ExceptionFilter,
	HttpException, // <-- Import HttpException
	HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';

interface CustomErrorResponse {
	message: string | string[];
	errorCode?: string;
}

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
	constructor() {}

	catch(exception: Error, host: ArgumentsHost) {
		const ctx = host.switchToHttp();
		const response = ctx.getResponse<Response>();
		const request = ctx.getRequest<Request>();

		let status: number;
		let messages: string;
		let errorCode: null | string = null;

		if (exception instanceof BadRequestException) {
			status = exception.getStatus();
			messages = (exception as any).getResponse().message as string;
		} else if (exception instanceof HttpException) {
			status = exception.getStatus();
			messages = exception.message as string;
			const res = exception.getResponse() as CustomErrorResponse | string;

			errorCode = (typeof res === 'object' && res?.errorCode) || null;
		} else {
			status = HttpStatus.INTERNAL_SERVER_ERROR;
			messages = 'Internal server error';
			errorCode = null;
		}

		// Optionally log the full error stack for 500 errors
		if (status === HttpStatus.INTERNAL_SERVER_ERROR) {
			console.error('Caught unhandled exception:', exception);
		}
		// 4. Send the structured response
		response.status(status).json({
			// statusCode: status,
			timestamp: new Date().toISOString(),
			path: request.url,
			message: Array.isArray(messages) ? messages : [messages],
			errorCode,
		});
	}
}
