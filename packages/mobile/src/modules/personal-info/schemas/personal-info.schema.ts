import { z } from 'zod';

export const personalInfoSchema = z.object({
	fullName: z.string().min(1, 'Full name is required'),
	phoneNumber: z
		.string()
		.refine(
			(val) =>
				val === '' ||
				(val.length >= 10 && /^\+?[0-9]{10,14}$/.test(val)),
			{
				message: 'Invalid phone number',
			},
		),
	shippingAddress: z.string().min(1, 'Shipping adres is required'),
});

export type PersonalInfoFormData = z.infer<typeof personalInfoSchema>;
