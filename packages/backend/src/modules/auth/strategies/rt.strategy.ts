import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload } from '../models/types/jwt-payload.type';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class RtStrategy extends PassportStrategy(Strategy, 'jwt-refresh') {
	constructor(private configService: ConfigService) {
		const secret = configService.get<string>('JWT_REFRESH_SECRET');
		if (!secret) {
			throw new InternalServerErrorException(
				'JWT_REFRESH_SECRET is not defined',
			);
		}

		super({
			jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
			secretOrKey: secret,
		});
	}

	validate(payload: JwtPayload) {
		return payload;
	}
}
