import {
	SignInBody,
	SignInRes,
	SignUpBody,
	VerificationBody,
	LogoutRes,
	RefreshRes,
	ForgotPasswordBody,
	VerifyPasswordResetBody,
	ResetPasswordBody,
} from 'src/types/auth.types';
import { HttpFactoryService } from './templat/http-factory.service';

class AuthService {
	private readonly module = 'auth';
	private readonly httpService = new HttpFactoryService().createHttpService();
	private readonly authHttpService =
		new HttpFactoryService().createAuthHttpService();

	public async sigup(body: SignUpBody) {
		await this.httpService.post(`${this.module}/sign-up`, body);
		return;
	}

	public async sigIn(body: SignInBody): Promise<SignInRes> {
		return this.httpService.post<SignInRes, SignInBody>(
			`${this.module}/sign-in`,
			body,
		);
	}

	public async checkVerify(data: VerificationBody) {
		await this.httpService.post(`${this.module}/verify`, data);
		return;
	}

	public async refresh(refreshToken: string): Promise<RefreshRes> {
		// Use regular httpService with manual header for refresh endpoint
		return this.httpService.post<RefreshRes, Record<string, never>>(
			`${this.module}/refresh`,
			{},
			{
				headers: {
					Authorization: `Bearer ${refreshToken}`,
				},
			},
		);
	}

	public async logout(): Promise<LogoutRes> {
		return this.authHttpService.post<LogoutRes, Record<string, never>>(
			`${this.module}/logout`,
			{},
		);
	}

	public async forgotPassword(body: ForgotPasswordBody) {
		await this.httpService.post(`${this.module}/forgot-password`, body);
		return;
	}

	public async verifyPasswordReset(body: VerifyPasswordResetBody) {
		await this.httpService.post(
			`${this.module}/verify-password-reset`,
			body,
		);
		return;
	}

	public async resetPassword(body: ResetPasswordBody) {
		await this.httpService.post(`${this.module}/reset-password`, body);
		return;
	}
}

export const authServise = new AuthService();
