import { z } from 'zod';

export const signUpSchema = z
	.object({
		fullName: z.string().min(1, 'Full name is required'),
		email: z.string().email('Invalid email'),
		phoneNumber: z
			.string()
			.min(10, 'Phone number must be at least 10 digits')
			.regex(/^\+?[0-9]{10,14}$/, 'Invalid phone number'),
		shippingAddress: z.string().min(1, 'Shipping adres is required'),
		password: z
			.string()
			.regex(
				/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
				'Password must contain uppercase, lowercase, number, and special character',
			),
		confirmPassword: z.string(),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: 'Passwords should match',
		path: ['confirmPassword'],
	});

export type SignUpFormData = z.infer<typeof signUpSchema>;
