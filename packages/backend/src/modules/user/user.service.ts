import { PrismaService } from '@/common/prisma/prisma.service';
import { SignUpReqDto } from '../auth/models/dto/req/sign-up.req.dto';
import {
	BadRequestException,
	Injectable,
	NotFoundException,
	UnauthorizedException,
} from '@nestjs/common';
import { UserCreateReqDto } from './models/dto/req/user-create.req.dto';
import { UserMapper } from './user.presenter';
import { UpdateUserInfoDto } from './models/dto/req/update-user-info.req.dto';
import { UpdatePasswordDto } from './models/dto/req/update-password.req.dto';
import { PaymentStatus } from 'generated/prisma/enums';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
	constructor(private prismaService: PrismaService) {}

	async create(dto: UserCreateReqDto) {
		const user = await this.prismaService.user.create({
			data: dto,
		});

		return user;
	}

	async findByEmail(email: string) {
		const user = await this.prismaService.user.findUnique({
			where: { email },
		});

		return user;
	}

	async findById(id: string) {
		const user = await this.prismaService.user.findUnique({
			where: { id },
		});

		return user;
	}

	async verifyUserById(id: string) {
		await this.prismaService.user.update({
			where: { id: id },
			data: { isVerified: true },
		});
	}

	async updateRefreshToken(id: string, refreshTokenHash: string) {
		await this.prismaService.user.update({
			where: { id },
			data: { refreshToken: refreshTokenHash },
		});
	}

	async logout(userId: string) {
		await this.prismaService.user.update({
			where: { id: userId },
			data: { refreshToken: null },
		});
	}

	async getUserById(id: string) {
		const user = await this.prismaService.user.findFirst({ where: { id } });

		if (!user) {
			throw new BadRequestException('User not found');
		}

		return UserMapper.toUserResDto(user);
	}

	async updateUserInfo(userId: string, dto: UpdateUserInfoDto) {
		const user = await this.prismaService.user.findUnique({
			where: { id: userId },
		});

		if (!user) {
			throw new NotFoundException('User not found');
		}

		const updatedUser = await this.prismaService.user.update({
			where: { id: userId },
			data: dto,
		});

		return UserMapper.toUserResDto(updatedUser);
	}

	async updatePassword(userId: string, dto: UpdatePasswordDto) {
		const user = await this.prismaService.user.findUnique({
			where: { id: userId },
		});

		if (!user) {
			throw new NotFoundException('User not found');
		}

		// Verify current password
		const isPasswordValid = await bcrypt.compare(
			dto.currentPassword,
			user.password,
		);

		if (!isPasswordValid) {
			throw new UnauthorizedException('Current password is incorrect');
		}

		// Check if new password is different from current password
		const isSamePassword = await bcrypt.compare(
			dto.newPassword,
			user.password,
		);

		if (isSamePassword) {
			throw new BadRequestException(
				'New password must be different from current password',
			);
		}

		const hashedPassword = await bcrypt.hash(dto.newPassword, 12);

		await this.prismaService.user.update({
			where: { id: userId },
			data: { password: hashedPassword },
		});

		return { message: 'Password updated successfully' };
	}

	async updatePasswordResetCode(email: string, resetCode: number) {
		await this.prismaService.user.update({
			where: { email },
			data: { passwordResetCode: resetCode },
		});
	}

	async updatePasswordByEmail(email: string, hashedPassword: string) {
		await this.prismaService.user.update({
			where: { email },
			data: {
				password: hashedPassword,
				passwordResetCode: null,
			},
		});
	}

	async deleteAccount(userId: string) {
		const user = await this.prismaService.user.findUnique({
			where: { id: userId },
		});

		if (!user) {
			throw new NotFoundException('User not found');
		}

		return this.prismaService.$transaction(async (tx) => {
			// Get ALL orders for the user (must delete all to avoid foreign key constraint)
			const allOrders = await tx.order.findMany({
				where: {
					userId,
				},
				include: {
					orderDetails: {
						include: {
							product: true,
						},
					},
				},
			});

			// Process each order
			for (const order of allOrders) {
				// Delete payments
				await tx.payment.deleteMany({
					where: { orderId: order.orderId },
				});

				// Restore stock only for FAILED or PENDING orders
				if (
					order.paymentStatus === PaymentStatus.FAILED ||
					order.paymentStatus === PaymentStatus.PENDING
				) {
					// Restore stock for all products in order details
					for (const detail of order.orderDetails) {
						await tx.product.update({
							where: { id: detail.productId },
							data: {
								inStock: {
									increment: detail.quantity,
								},
							},
						});
					}
				}

				// Delete order details
				await tx.orderDetail.deleteMany({
					where: { orderId: order.orderId },
				});

				// Delete the order
				await tx.order.delete({
					where: { orderId: order.orderId },
				});
			}

			// Delete the user
			await tx.user.delete({
				where: { id: userId },
			});

			return { message: 'Account deleted successfully' };
		});
	}
}
