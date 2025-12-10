import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { SignUpFormData, signUpSchema } from '../../schemas/sign-up.schema';
import { Input } from 'src/shared/componetnts/input';
import { GLOBAL_STYLES } from 'src/shared/styles';
import {
	NAVIGATION_KEYS,
	RootStackParamList,
} from 'src/modules/navigation/types';
import { useMutation } from '@tanstack/react-query';
import { authServise } from 'src/shared/services/auth.service';
import { SignUpBody } from 'src/types/auth.types';
import { ServerError } from 'src/types/error.types';
import { Button } from 'src/shared/componetnts/button/button.component';
import { useAuthStore } from 'src/shared/store/auth/auth.store';
import { styles } from './sign-up.styles';

export const SignUpScreen = () => {
	const navigation = useNavigation<NavigationProp<RootStackParamList>>();

	const {
		control,
		handleSubmit,
		setError,
		formState: { errors },
	} = useForm<SignUpFormData>({
		resolver: zodResolver(signUpSchema),
	});

	const mutation = useMutation({
		mutationFn: (data: SignUpBody) => authServise.sigup(data),
		onError: (error: ServerError) => {
			setError('email', {
				type: 'server',
				message:
					error?.response?.data?.message || 'Something went wrong',
			});
		},
		onSuccess: (_, variables) => {
			navigation.navigate(NAVIGATION_KEYS.VERIFY, {
				email: variables.email,
			});
		},
	});

	const onSubmit = (data: SignUpFormData) => {
		const formatedData: SignUpBody = {
			email: data.email,
			fullName: data.fullName,
			password: data.password,
			phoneNumber: data.phoneNumber,
			shippingAddress: data.shippingAddress,
		};

		mutation.mutate(formatedData);
	};

	return (
		<SafeAreaView>
			<ScrollView
				contentContainerStyle={GLOBAL_STYLES.container}
				showsVerticalScrollIndicator={false}
			>
				<Text style={styles.title}>Sign up</Text>

				<View style={styles.inputBody}>
					<Input
						control={control}
						name="email"
						label="Email"
						defaultValue=""
					/>
					<Input
						control={control}
						name="fullName"
						label="Full name"
						defaultValue=""
					/>
					<Input
						control={control}
						name="phoneNumber"
						label="Phone number"
						defaultValue=""
					/>
					<Input
						control={control}
						name="shippingAddress"
						label="Shipping address"
						defaultValue=""
					/>
					<Input
						control={control}
						name="password"
						label="Password"
						defaultValue=""
						isSecureField={true}
					/>
					<Input
						control={control}
						name="confirmPassword"
						label="Confirm password"
						defaultValue=""
						isSecureField={true}
					/>
					<Button
						title="Sign up"
						onPress={handleSubmit(onSubmit)}
						disabled={
							mutation.isPending || Object.keys(errors).length > 0
						}
					/>
					<View style={styles.signInBlock}>
						<Text style={styles.signInText}>
							Already registered?{' '}
						</Text>
						<TouchableOpacity
							onPress={() =>
								navigation.navigate(NAVIGATION_KEYS.LOGIN)
							}
						>
							<Text style={styles.signInLink}>Sign in</Text>
						</TouchableOpacity>
					</View>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
};
