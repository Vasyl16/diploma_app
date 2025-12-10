import { User } from 'generated/prisma/client';

export class UserCreateReqDto
	implements
		Pick<
			User,
			| 'fullName'
			| 'phoneNumber'
			| 'email'
			| 'shippingAddress'
			| 'verification'
			| 'password'
		>
{
	password: string;
	verification: number;
	email: string;
	fullName: string;
	phoneNumber: string;
	shippingAddress: string;
}
