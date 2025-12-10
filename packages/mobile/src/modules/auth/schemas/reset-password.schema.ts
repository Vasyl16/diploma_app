import { z } from 'zod';

export const resetPasswordSchema = z
	.object({
		newPassword: z
			.string()
			.regex(
				/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
				'Password must contain uppercase, lowercase, number, and special character',
			),
		confirmPassword: z.string().min(1, 'Please confirm your password'),
	})
	.refine((data) => data.newPassword === data.confirmPassword, {
		message: "Passwords don't match",
		path: ['confirmPassword'],
	});

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
