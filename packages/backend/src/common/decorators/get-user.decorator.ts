import {
	createParamDecorator,
	ExecutionContext,
	UnauthorizedException,
} from '@nestjs/common';
import { JwtPayload } from '@/modules/auth/models/types/jwt-payload.type';
import { PrismaService } from '@/common/prisma/prisma.service';
import { UserService } from '@/modules/user/user.service';
import { User } from 'generated/prisma/client';

const prismaService = new PrismaService();
const userService = new UserService(prismaService);

export const GetCurrentUser = createParamDecorator(
	async (data: keyof User | undefined, ctx: ExecutionContext) => {
		const request = ctx.switchToHttp().getRequest();
		const payload = request.user as JwtPayload | undefined;

		if (!payload?.userId) {
			throw new UnauthorizedException('User not authenticated');
		}

		const dbUser = await userService.findById(payload.userId);

		if (!dbUser) {
			throw new UnauthorizedException('User not found');
		}

		return data ? dbUser[data] : dbUser;
	},
);
