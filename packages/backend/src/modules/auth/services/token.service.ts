import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config/dist/config.service';
import { JwtService } from '@nestjs/jwt';
import { Config, JwtConfig } from 'src/configs/config.type';

import { TokenType } from '../models/enums/token-type.enum';
import { JwtPayload } from '../models/types/jwt-payload.type';
import { TokenPair } from '../models/types/token-pair.type';
import { StringValue } from 'ms';

@Injectable()
export class TokenService {
	private readonly jwtConfig: JwtConfig;

	constructor(
		private readonly jwtService: JwtService,
		private readonly configService: ConfigService<Config>,
	) {
		this.jwtConfig = configService.get<JwtConfig>('jwt') as JwtConfig;
	}

	public async generateAuthTokens(payload: JwtPayload): Promise<TokenPair> {
		const accessToken = await this.generateAccessToken(payload);
		const refreshToken = await this.generateRefreshToken(payload);

		return {
			accessToken,
			refreshToken,
		};
	}

	public async generateAccessToken(payload: JwtPayload): Promise<string> {
		return await this.jwtService.signAsync(payload, {
			secret: this.jwtConfig.accessSecret,
			expiresIn: this.jwtConfig.accessExpiresIn,
		});
	}

	public async generateRefreshToken(payload: JwtPayload): Promise<string> {
		return await this.jwtService.signAsync(payload, {
			secret: this.jwtConfig.refreshSecret,
			expiresIn: this.jwtConfig.refreshExpiresIn,
		});
	}

	public async verifyToken(
		token: string,
		tokenType: TokenType,
	): Promise<any> {
		return await this.jwtService.verifyAsync(token, {
			secret: this.getSecretType(tokenType),
		});
	}

	private getSecretType(tokenType: string): string {
		let secret: string;
		switch (tokenType) {
			case TokenType.ACCESS:
				secret = this.jwtConfig.accessSecret;
				break;
			case TokenType.REFRESH:
				secret = this.jwtConfig.refreshSecret;
				break;
			default:
				throw new BadRequestException('Invalid token type');
		}

		return secret;
	}
}
