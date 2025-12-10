import { IsStrongPassword } from 'class-validator';
import { AuthBaseReqDto } from './user-base.req.dto';
import { PickType } from '@nestjs/mapped-types';

export class SignUpReqDto extends PickType(AuthBaseReqDto, [
	'email',
	'password',
	'shippingAddress',
	'fullName',
	'phoneNumber',
]) {
	@IsStrongPassword()
	password: string;
}
