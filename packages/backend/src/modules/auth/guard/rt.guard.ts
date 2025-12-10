import {
	ExecutionContext,
	Injectable,
	UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';
import { JwtPayload } from '../models/types/jwt-payload.type';

@Injectable()
export class RtGuard extends AuthGuard('jwt-refresh') {
	constructor(private reflector: Reflector) {
		super();
	}

	canActivate(context: ExecutionContext) {
		return super.canActivate(context);
	}

	handleRequest<TUser = JwtPayload>(
		err: Error | null,
		payload: TUser,
	): TUser {
		if (err || !payload) {
			throw new UnauthorizedException('Invalid refresh token');
		}

		return payload;
	}
}
