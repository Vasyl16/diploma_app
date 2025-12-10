import {
	BadRequestException,
	ConflictException,
	Injectable,
	NotFoundException,
	UnauthorizedException,
} from '@nestjs/common';
import { SignUpReqDto } from '../models/dto/req/sign-up.req.dto';
import { UserService } from '@/modules/user/user.service';
import * as bcrypt from 'bcrypt';
import { SignInReqDto } from '../models/dto/req/sign-in.req.dto';
import { TokenService } from './token.service';
import { EmailNotVerifiedException } from '@/common/exceptions/email-not-verified.exception';
import { UserMapper } from '@/modules/user/user.presenter';
import { generateFourDigitCode } from '@/common/utils/code-generator';
import { VerifyEmailDto } from '../models/dto/req/verify-email.req.dto';
import { EmailService } from '@/modules/email/email.service';
import { TokenType } from '../models/enums/token-type.enum';
import { JwtPayload } from '../models/types/jwt-payload.type';
import { ForgotPasswordReqDto } from '../models/dto/req/forgot-password.req.dto';
import { VerifyPasswordResetReqDto } from '../models/dto/req/verify-password-reset.req.dto';
import { ResetPasswordReqDto } from '../models/dto/req/reset-password.req.dto';

@Injectable()
export class AuthService {
	constructor(
		private userService: UserService,
		private tokenService: TokenService,
		private emailService: EmailService,
	) {}

	async signUp(dto: SignUpReqDto) {
		const { email, password } = dto;

		const existing = await this.userService.findByEmail(email);
		if (existing) {
			throw new ConflictException('User already exists');
		}

		const hashedPassword = await bcrypt.hash(password, 12);

		dto.password = hashedPassword;

		const verification = generateFourDigitCode();

		await this.userService.create({ ...dto, verification });

		await this.emailService.sendEmail(
			email,
			'Verify your email',
			`<h1>Verify Email</h1><p>You code is <b>${verification}</b></p>`,
		);

		return;
	}

	async signIn(dto: SignInReqDto) {
		const { email, password } = dto;

		const user = await this.userService.findByEmail(email);

		if (!user) throw new UnauthorizedException('Invalid credentials');

		const match = await bcrypt.compare(password, user.password);

		if (!match) throw new UnauthorizedException('Invalid credentials');

		if (!user.isVerified) {
			await this.emailService.sendEmail(
				email,
				'Verify your email',
				`<h1>Verify Email</h1><p>You code is <b>${user.verification}</b></p>`,
			);

			throw new EmailNotVerifiedException();
		}

		const tokens = await this.tokenService.generateAuthTokens({
			userId: user.id,
			role: user.role,
		});

		const refreshTokenHash = await bcrypt.hash(tokens.refreshToken, 12);

		await this.userService.updateRefreshToken(user.id, refreshTokenHash);

		return {
			tokens,
			user: UserMapper.toUserResDto(user),
		};
	}

	async verify(dto: VerifyEmailDto) {
		const { email, verification } = dto;

		const user = await this.userService.findByEmail(email);

		if (!user || user?.isVerified)
			throw new UnauthorizedException('Invalid credentials');

		if (user?.verification !== verification) {
			throw new UnauthorizedException('Invalid credentials');
		}

		await this.userService.verifyUserById(user.id);

		return;
	}

	async refresh(payload: JwtPayload, refreshToken: string) {
		const user = await this.userService.findById(payload.userId);

		if (!user) {
			throw new UnauthorizedException('Invalid refresh token');
		}

		if (!user.refreshToken) {
			throw new UnauthorizedException('Refresh token not found');
		}

		const isRefreshTokenValid = await bcrypt.compare(
			refreshToken,
			user.refreshToken,
		);

		if (!isRefreshTokenValid) {
			throw new UnauthorizedException('Invalid refresh token');
		}

		const tokens = await this.tokenService.generateAuthTokens({
			userId: user.id,
			role: user.role,
		});

		const refreshTokenHash = await bcrypt.hash(tokens.refreshToken, 12);

		await this.userService.updateRefreshToken(user.id, refreshTokenHash);

		return {
			tokens,
		};
	}

	async logout(userId: string) {
		await this.userService.logout(userId);
		return { message: 'Logged out successfully' };
	}

	async forgotPassword(dto: ForgotPasswordReqDto) {
		const { email } = dto;

		const user = await this.userService.findByEmail(email);

		if (!user) {
			throw new NotFoundException('User with this email does not exist');
		}

		const resetCode = generateFourDigitCode();

		await this.userService.updatePasswordResetCode(email, resetCode);

		await this.emailService.sendEmail(
			email,
			'Password Reset Code',
			`<h1>Password Reset</h1><p>Your password reset code is <b>${resetCode}</b></p>`,
		);

		return { message: 'Password reset code has been sent to your email' };
	}

	async verifyPasswordReset(dto: VerifyPasswordResetReqDto) {
		const { email, code } = dto;

		const user = await this.userService.findByEmail(email);

		if (!user) {
			throw new NotFoundException('User with this email does not exist');
		}

		if (!user.passwordResetCode) {
			throw new UnauthorizedException('No password reset code found');
		}

		if (user.passwordResetCode !== code) {
			throw new UnauthorizedException('Invalid reset code');
		}

		return { message: 'Reset code verified successfully' };
	}

	async resetPassword(dto: ResetPasswordReqDto) {
		const { email, code, newPassword } = dto;

		const user = await this.userService.findByEmail(email);

		if (!user) {
			throw new NotFoundException('User with this email does not exist');
		}

		if (!user.passwordResetCode) {
			throw new UnauthorizedException('No password reset code found');
		}

		if (user.passwordResetCode !== code) {
			throw new UnauthorizedException('Invalid reset code');
		}

		const hashedPassword = await bcrypt.hash(newPassword, 12);

		await this.userService.updatePasswordByEmail(email, hashedPassword);

		return { message: 'Password has been reset successfully' };
	}
}
