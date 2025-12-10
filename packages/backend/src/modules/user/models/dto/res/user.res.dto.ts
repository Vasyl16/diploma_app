import { Role, User } from 'generated/prisma/client';

export class UserResDto
	implements
		Omit<
			User,
			| 'password'
			| 'token'
			| 'isVerified'
			| 'createdAt'
			| 'verification'
			| 'refreshToken'
			| 'passwordResetCode'
		>
{
	id: string;
	email: string;
	fullName: string;
	phoneNumber: string;
	shippingAddress: string;
	role: Role;
}
