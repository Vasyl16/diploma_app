import { z } from 'zod';

export const changePasswordSchema = z
	.object({
		currentPassword: z
			.string()
			.regex(
				/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
				'Password must contain uppercase, lowercase, number, and special character',
			),
		newPassword: z
			.string()
			.regex(
				/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
				'Password must contain uppercase, lowercase, number, and special character',
			),
		confirmPassword: z.string(),
	})
	.refine((data) => data.newPassword === data.confirmPassword, {
		message: 'Passwords should match',
		path: ['confirmPassword'],
	});

export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;
