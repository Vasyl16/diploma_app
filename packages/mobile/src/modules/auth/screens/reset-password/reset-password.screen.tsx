import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import {
	NavigationProp,
	RouteProp,
	useNavigation,
	useRoute,
} from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { Input } from 'src/shared/componetnts/input';
import { GLOBAL_STYLES } from 'src/shared/styles';
import { styles } from './reset-password.styles';
import LeftArrowIcon from 'assets/icons/left-arrow-icon';
import {
	NAVIGATION_KEYS,
	RootStackParamList,
} from 'src/modules/navigation/types';
import { Button } from 'src/shared/componetnts/button/button.component';
import { authServise } from 'src/shared/services/auth.service';
import { ServerError } from 'src/types/error.types';
import { ResetPasswordBody } from 'src/types/auth.types';
import {
	resetPasswordSchema,
	ResetPasswordFormData,
} from '../../schemas/reset-password.schema';

export const ResetPasswordScreen = () => {
	const navigation = useNavigation<NavigationProp<RootStackParamList>>();

	const route =
		useRoute<
			RouteProp<RootStackParamList, NAVIGATION_KEYS.RESET_PASSWORD>
		>();

	const { email, code } = route.params;

	const {
		control,
		handleSubmit,
		setError,
		formState: { errors },
	} = useForm<ResetPasswordFormData>({
		resolver: zodResolver(resetPasswordSchema),
		defaultValues: {
			newPassword: '',
			confirmPassword: '',
		},
	});

	const mutation = useMutation({
		mutationFn: (body: ResetPasswordBody) =>
			authServise.resetPassword(body),
		onError: (error: ServerError) => {
			Toast.show({
				type: 'error',
				text1: error?.response?.data?.message || 'Something went wrong',
				position: 'top',
				visibilityTime: 4000,
			});
			setError('newPassword', {
				type: 'server',
				message:
					error?.response?.data?.message || 'Something went wrong',
			});
		},
		onSuccess: () => {
			Toast.show({
				type: 'success',
				text1: 'Password reset successfully',
				position: 'top',
				visibilityTime: 3000,
			});
			navigation.navigate(NAVIGATION_KEYS.LOGIN);
		},
	});

	const onSubmit = (data: ResetPasswordFormData) => {
		mutation.mutate({
			email,
			code,
			newPassword: data.newPassword,
		});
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
					<Text style={styles.title}>Reset Password</Text>
					<Text style={styles.subtitle}>
						Enter your new password below
					</Text>

					<View style={styles.inputBody}>
						<Input
							control={control}
							name="newPassword"
							label="New Password"
							defaultValue=""
							isSecureField={true}
						/>
						<Input
							control={control}
							name="confirmPassword"
							label="Confirm Password"
							defaultValue=""
							isSecureField={true}
						/>
						<Button
							title="Reset Password"
							onPress={handleSubmit(onSubmit)}
							disabled={
								mutation.isPending ||
								Object.keys(errors).length > 0
							}
						/>
					</View>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
};
