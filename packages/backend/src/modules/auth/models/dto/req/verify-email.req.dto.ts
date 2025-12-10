// src/auth/dto/verify-email.dto.ts
import { IsEmail, IsInt } from 'class-validator';

export class VerifyEmailDto {
	@IsEmail()
	email: string;

	@IsInt()
	verification: number;
}
