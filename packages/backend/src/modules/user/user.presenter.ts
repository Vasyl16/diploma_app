import { User } from 'generated/prisma/client';
import { UserResDto } from './models/dto/res/user.res.dto';

export class UserMapper {
	public static toUserResDto(user: User): UserResDto {
		return {
			id: user.id,
			email: user.email,
			fullName: user.fullName,
			phoneNumber: user.phoneNumber,
			shippingAddress: user.shippingAddress,
			role: user.role,
		};
	}
}
