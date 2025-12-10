import {
	IsEmail,
	IsInt,
	IsString,
	IsStrongPassword,
	MinLength,
} from 'class-validator';

export class ResetPasswordReqDto {
	@IsEmail()
	email: string;

	@IsInt()
	code: number;

	@IsString()
	@IsStrongPassword()
	newPassword: string;
}
