import { AuthBaseReqDto } from './user-base.req.dto';
import { PickType } from '@nestjs/mapped-types';

export class SignInReqDto extends PickType(AuthBaseReqDto, [
	'email',
	'password',
]) {}
