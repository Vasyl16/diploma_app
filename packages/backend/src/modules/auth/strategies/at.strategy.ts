import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload } from '../models/types/jwt-payload.type';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AtStrategy extends PassportStrategy(Strategy, 'jwt-access') {
	constructor(private configService: ConfigService) {
		const secret = configService.get<string>('JWT_ACCESS_SECRET');
		if (!secret) {
			throw new InternalServerErrorException(
				'JWT_ACCESS_SECRET is not defined',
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
