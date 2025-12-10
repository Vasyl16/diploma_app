import {
	Injectable,
	CanActivate,
	ExecutionContext,
	ForbiddenException,
} from '@nestjs/common';
import { Role } from 'generated/prisma/enums';
import { Observable } from 'rxjs';

@Injectable()
export class RolesGuard implements CanActivate {
	canActivate(
		context: ExecutionContext,
	): boolean | Promise<boolean> | Observable<boolean> {
		const request = context.switchToHttp().getRequest();
		const { role } = request.user;

		if (role !== Role.ADMIN) {
			throw new ForbiddenException('Access denied: Admins only');
		}

		return true;
	}
}
