import { IsEmail, IsInt } from 'class-validator';

export class VerifyPasswordResetReqDto {
	@IsEmail()
	email: string;

	@IsInt()
	code: number;
}
