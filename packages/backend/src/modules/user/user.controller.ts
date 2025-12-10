import {
	Controller,
	Get,
	Put,
	Delete,
	Body,
	HttpCode,
	HttpStatus,
} from '@nestjs/common';
import { UserService } from './user.service';
import { GetCurrentUser } from '@/common/decorators/get-user.decorator';
import { User } from 'generated/prisma/client';
import { UpdateUserInfoDto } from './models/dto/req/update-user-info.req.dto';
import { UpdatePasswordDto } from './models/dto/req/update-password.req.dto';

@Controller('user')
export class UserController {
	constructor(private readonly userService: UserService) {}

	@Get('me')
	getMe(@GetCurrentUser() user: User) {
		return this.userService.getUserById(user.id);
	}

	@Put()
	@HttpCode(HttpStatus.OK)
	updateUserInfo(
		@GetCurrentUser() user: User,
		@Body() dto: UpdateUserInfoDto,
	) {
		return this.userService.updateUserInfo(user.id, dto);
	}

	@Put('change-password')
	@HttpCode(HttpStatus.OK)
	updatePassword(
		@GetCurrentUser() user: User,
		@Body() dto: UpdatePasswordDto,
	) {
		return this.userService.updatePassword(user.id, dto);
	}

	@Delete()
	@HttpCode(HttpStatus.OK)
	deleteAccount(@GetCurrentUser() user: User) {
		return this.userService.deleteAccount(user.id);
	}
}
