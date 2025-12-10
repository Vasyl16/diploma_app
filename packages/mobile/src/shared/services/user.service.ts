import { HttpFactoryService } from './templat/http-factory.service';
import {
	UpdatePasswordDto,
	UpdateUserInfoDto,
	User,
} from 'src/types/user.types';

class UserService {
	private readonly module = 'user';
	constructor(
		private readonly httpService = new HttpFactoryService().createAuthHttpService(),
	) {}

	public async getMe(): Promise<User> {
		return this.httpService.get<User>(`${this.module}/me`);
	}

	public async updateUserInfo(body: UpdateUserInfoDto): Promise<User> {
		return this.httpService.put<User, UpdateUserInfoDto>(
			`${this.module}`,
			body,
		);
	}

	public async changePassword(body: UpdatePasswordDto): Promise<void> {
		await this.httpService.put(`${this.module}/change-password`, body);
		return;
	}

	public async deleteAccount(): Promise<void> {
		await this.httpService.delete(`${this.module}`);
		return;
	}
}

export const userService = new UserService();
