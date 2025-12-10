import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './services/auth.service';
import { SignUpReqDto } from './models/dto/req/sign-up.req.dto';
import { SignInReqDto } from './models/dto/req/sign-in.req.dto';
import { VerifyEmailDto } from './models/dto/req/verify-email.req.dto';
import { ForgotPasswordReqDto } from './models/dto/req/forgot-password.req.dto';
import { VerifyPasswordResetReqDto } from './models/dto/req/verify-password-reset.req.dto';
import { ResetPasswordReqDto } from './models/dto/req/reset-password.req.dto';
import { Public } from '@/common/decorators/is-public.decorator';
import { RtGuard } from './guard/rt.guard';
import { GetRefreshToken } from '@/common/decorators/get-refresh-token.decorator';
import { GetRawRefreshToken } from '@/common/decorators/get-raw-refresh-token.decorator';
import { JwtPayload } from './models/types/jwt-payload.type';
import { AtGuard } from './guard/at.guard';
import { GetCurrentUser } from '@/common/decorators/get-user.decorator';
import { User } from 'generated/prisma/client';

@Controller('auth')
export class AuthController {
	constructor(private readonly authService: AuthService) {}

	@Post('sign-up')
	@Public()
	@HttpCode(201)
	async signUp(@Body() dto: SignUpReqDto) {
		await this.authService.signUp(dto);
	}

	@Post('sign-in')
	@Public()
	@HttpCode(200)
	async signIn(@Body() dto: SignInReqDto) {
		return this.authService.signIn(dto);
	}

	@Post('verify')
	@Public()
	@HttpCode(200)
	async verify(@Body() dto: VerifyEmailDto) {
		return this.authService.verify(dto);
	}

	@Public()
	@Post('refresh')
	@UseGuards(RtGuard)
	@HttpCode(200)
	async refresh(
		@GetRefreshToken() payload: JwtPayload,
		@GetRawRefreshToken() refreshToken: string,
	) {
		return this.authService.refresh(payload, refreshToken);
	}

	@Post('logout')
	@HttpCode(200)
	async logout(@GetCurrentUser() user: User) {
		return this.authService.logout(user.id);
	}

	@Post('forgot-password')
	@Public()
	@HttpCode(200)
	async forgotPassword(@Body() dto: ForgotPasswordReqDto) {
		return this.authService.forgotPassword(dto);
	}

	@Post('verify-password-reset')
	@Public()
	@HttpCode(200)
	async verifyPasswordReset(@Body() dto: VerifyPasswordResetReqDto) {
		return this.authService.verifyPasswordReset(dto);
	}

	@Post('reset-password')
	@Public()
	@HttpCode(200)
	async resetPassword(@Body() dto: ResetPasswordReqDto) {
		return this.authService.resetPassword(dto);
	}
}
