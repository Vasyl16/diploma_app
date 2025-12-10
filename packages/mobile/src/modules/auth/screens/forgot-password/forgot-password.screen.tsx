import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { Input } from 'src/shared/componetnts/input';
import { GLOBAL_STYLES } from 'src/shared/styles';
import { styles } from './forgot-password.styles';
import LeftArrowIcon from 'assets/icons/left-arrow-icon';
import {
	NAVIGATION_KEYS,
	RootStackParamList,
} from 'src/modules/navigation/types';
import { Button } from 'src/shared/componetnts/button/button.component';
import { authServise } from 'src/shared/services/auth.service';
import { ServerError } from 'src/types/error.types';
import { ForgotPasswordBody } from 'src/types/auth.types';
import { z } from 'zod';

const forgotPasswordSchema = z.object({
	email: z
		.string()
		.email('Invalid email address')
		.min(1, 'Email is required'),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export const ForgotPasswordScreen = () => {
	const navigation = useNavigation<NavigationProp<RootStackParamList>>();

	const {
		control,
		handleSubmit,
		setError,
		formState: { errors },
	} = useForm<ForgotPasswordFormData>({
		resolver: zodResolver(forgotPasswordSchema),
		defaultValues: {
			email: '',
		},
	});

	const mutation = useMutation({
		mutationFn: (body: ForgotPasswordBody) =>
			authServise.forgotPassword(body),
		onError: (error: ServerError) => {
			Toast.show({
				type: 'error',
				text1: error?.response?.data?.message || 'Something went wrong',
				position: 'top',
				visibilityTime: 4000,
			});
			setError('email', {
				type: 'server',
				message:
					error?.response?.data?.message || 'Something went wrong',
			});
		},
		onSuccess: (_, body) => {
			Toast.show({
				type: 'success',
				text1: 'Reset code sent to your email',
				position: 'top',
				visibilityTime: 3000,
			});
			navigation.navigate(NAVIGATION_KEYS.VERIFY_RESET_CODE, {
				email: body.email,
			});
		},
	});

	const onSubmit = (data: ForgotPasswordFormData) => {
		mutation.mutate({ email: data.email });
	};

	const handleGoBack = () => {
		if (navigation.canGoBack()) {
			navigation.goBack();
		}
	};

	return (
		<SafeAreaView>
			<ScrollView
				contentContainerStyle={GLOBAL_STYLES.container}
				showsVerticalScrollIndicator={false}
			>
				<TouchableOpacity
					style={styles.backButton}
					onPress={handleGoBack}
					activeOpacity={0.7}
				>
					<LeftArrowIcon />
				</TouchableOpacity>
				<View style={styles.container}>
					<Text style={styles.title}>Forgot Password</Text>
					<Text style={styles.subtitle}>
						Enter your email address and we'll send you a reset code
					</Text>

					<View style={styles.inputBody}>
						<Input
							control={control}
							name="email"
							label="Email"
							defaultValue=""
						/>
						<Button
							title="Send Reset Code"
							onPress={handleSubmit(onSubmit)}
							disabled={
								mutation.isPending ||
								Object.keys(errors).length > 0
							}
						/>
						<View style={styles.backToLoginBlock}>
							<TouchableOpacity
								onPress={() =>
									navigation.navigate(NAVIGATION_KEYS.LOGIN)
								}
							>
								<Text style={styles.backToLoginLink}>
									Back to Login
								</Text>
							</TouchableOpacity>
						</View>
					</View>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
};
