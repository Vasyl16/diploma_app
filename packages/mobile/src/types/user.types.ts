export type User = {
	id: string;
	fullName: string;
	email: string;
	phoneNumber: string;
	shippingAddress: string;
};

export type UpdateUserInfoDto = {
	fullName?: string;
	phoneNumber?: string;
	shippingAddress?: string;
};

export type UpdatePasswordDto = {
	currentPassword: string;
	newPassword: string;
};
