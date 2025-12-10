import {
	createParamDecorator,
	ExecutionContext,
	UnauthorizedException,
} from '@nestjs/common';
import { JwtPayload } from '@/modules/auth/models/types/jwt-payload.type';

export const GetRefreshToken = createParamDecorator(
	(data: unknown, ctx: ExecutionContext): JwtPayload => {
		const request = ctx.switchToHttp().getRequest();
		const payload = request.user as JwtPayload | undefined;

		if (!payload?.userId) {
			throw new UnauthorizedException('Invalid refresh token');
		}

		return payload;
	},
);
