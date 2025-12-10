import {
	ExecutionContext,
	Injectable,
	UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';
import { JwtPayload } from '../models/types/jwt-payload.type';

@Injectable()
export class AtGuard extends AuthGuard('jwt-access') {
	constructor(private reflector: Reflector) {
		super();
	}

	canActivate(context: ExecutionContext) {
		// Check if route is public
		const isPublic = this.reflector.getAllAndOverride<boolean>('isPublic', [
			context.getHandler(),
			context.getClass(),
		]);

		if (isPublic) return true;

		return super.canActivate(context);
	}

	handleRequest<TUser = JwtPayload>(
		err: Error | null,
		payload: TUser,
	): TUser {
		if (err || !payload) {
			throw new UnauthorizedException('Invalid token');
		}

		return payload;
	}
}
