import { z } from 'zod';

export const signInSchema = z.object({
	email: z.string().min(1, 'Shipping email is required'),

	password: z.string().min(1, 'Shipping password is required'),
});

export type SignInFormData = z.infer<typeof signInSchema>;
