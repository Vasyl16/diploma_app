import { Transform } from 'class-transformer';
import { IsString, IsOptional, Matches, MinLength } from 'class-validator';

export class UpdateUserInfoDto {
	@IsOptional()
	@Matches(/^(\+\d{1,3})?\d{7,15}$/, {
		message:
			'phoneNumber must be a valid phone number (e.g., 0965570911 or +380965570911)',
	})
	@IsString()
	phoneNumber?: string;

	@Transform(({ value }) =>
		typeof value === 'string' ? value.trim() : value,
	)
	@IsString()
	@MinLength(1, { message: 'fullName must be at least 1 character long' })
	fullName: string;

	@Transform(({ value }) =>
		typeof value === 'string' ? value.trim() : value,
	)
	@IsString()
	@MinLength(1, {
		message: 'shippingAddress must be at least 1 character long',
	})
	shippingAddress: string;
}
