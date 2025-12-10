import {
	CanActivate,
	ExecutionContext,
	Injectable,
	NestMiddleware,
	NotFoundException,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class IsExistMiddleware implements NestMiddleware, CanActivate {
	constructor(
		public readonly prisma: PrismaService,
		public readonly model: keyof PrismaService,
	) {}

	async use(req: Request, res: Response, next: NextFunction) {
		await this.ensureExists(req.params.id);
		next();
	}

	async canActivate(context: ExecutionContext) {
		const request = context.switchToHttp().getRequest<Request>();
		await this.ensureExists(request.params.id);
		return true;
	}

	async ensureExists(id?: string) {
		if (!id) {
			throw new NotFoundException('id not provided');
		}

		if (!(this.model in this.prisma)) {
			throw new NotFoundException('Model not found in PrismaService');
		}

		const model = this.prisma[
			this.model
		] as PrismaClient[keyof PrismaClient];

		// Handle Order model which uses orderId instead of id
		const whereClause = this.model === 'order' ? { orderId: id } : { id };

		const resource = await model.findUnique({ where: whereClause });

		if (!resource) {
			throw new NotFoundException(`Resource with id ${id} not found`);
		}
	}
}

export function generateIsExistMiddleware(model: keyof PrismaService) {
	@Injectable()
	class TypedIsExistMiddleware extends IsExistMiddleware {
		constructor(prismaService: PrismaService) {
			super(prismaService, model);
		}
	}

	return TypedIsExistMiddleware;
}
