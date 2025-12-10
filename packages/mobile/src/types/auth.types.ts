import { TokensPair } from './tokens.types';
import { User } from './user.types';

export type SignUpBody = {
	fullName: string;
	email: string;
	phoneNumber: string;
	shippingAddress: string;
	password: string;
};

export type SignInBody = {
	email: string;
	password: string;
};

export type AuthState = {
	user: User | null;
	setUser: (user: User) => void;
	accessToken: string | null;
	refreshToken: string | null;
	setTokens: (accessToken: string, refreshToken: string) => void;
	logout: () => void;
};

export type SignInRes = {
	user: User;
	tokens: TokensPair;
};

export enum ErrorCodeEnums {
	EMAIL_NOT_VERIFIED = 'EMAIL_NOT_VERIFIED',
}

export type VerificationBody = {
	verification: number;
	email: string;
};

export type LogoutRes = {
	message: string;
};

export type RefreshRes = {
	tokens: TokensPair;
};

export type ForgotPasswordBody = {
	email: string;
};

export type VerifyPasswordResetBody = {
	email: string;
	code: number;
};

export type ResetPasswordBody = {
	email: string;
	code: number;
	newPassword: string;
};
