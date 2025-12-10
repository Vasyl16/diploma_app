import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Input } from 'src/shared/componetnts/input';
import { GLOBAL_STYLES } from 'src/shared/styles';
import { styles } from './login.styles';
import {
	NAVIGATION_KEYS,
	RootStackParamList,
} from 'src/modules/navigation/types';
import { SignInFormData, signInSchema } from '../../schemas/sign-in.schema';
import { useMutation } from '@tanstack/react-query';
import { authServise } from 'src/shared/services/auth.service';
import { ErrorCodeEnums, SignInBody, SignInRes } from 'src/types/auth.types';
import { ServerError } from 'src/types/error.types';
import { Button } from 'src/shared/componetnts/button/button.component';
import { useAuthStore } from 'src/shared/store/auth/auth.store';
import LogoIcon from 'assets/icons/logo-icon';

export const LogInScreen = () => {
	const navigation = useNavigation<NavigationProp<RootStackParamList>>();

	const { setUser, setTokens } = useAuthStore();

	const {
		control,
		handleSubmit,
		setError,
		formState: { errors },
	} = useForm<SignInFormData>({
		resolver: zodResolver(signInSchema),
		defaultValues: {
			email: '',
			password: '',
		},
	});

	const mutation = useMutation({
		mutationFn: (data: SignInBody) => authServise.sigIn(data),
		onError: (error: ServerError, variables) => {
			console.log(error.message);
			if (
				error.response?.data.errorCode ===
				ErrorCodeEnums.EMAIL_NOT_VERIFIED
			) {
				navigation.navigate(NAVIGATION_KEYS.VERIFY, {
					email: variables.email,
				});

				return;
			}
			setError('email', {
				type: 'server',
				message:
					error?.response?.data?.message || 'Something went wrong',
			});
		},
		onSuccess: (res: SignInRes) => {
			setTokens(res.tokens.accessToken, res.tokens.refreshToken);
			setUser(res.user);
		},
	});

	const onSubmit = (data: SignInFormData) => {
		mutation.mutate(data);
	};

	return (
		<SafeAreaView>
			<ScrollView
				contentContainerStyle={GLOBAL_STYLES.container}
				showsVerticalScrollIndicator={false}
			>
				<View style={styles.logoIcon}>
					<LogoIcon></LogoIcon>
				</View>

				<View style={styles.inputBody}>
					<Input
						control={control}
						name="email"
						label="Email"
						defaultValue=""
					/>
					<Input
						control={control}
						name="password"
						label="Password"
						defaultValue=""
						isSecureField={true}
					/>
					<Button
						title="Sign in"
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
								navigation.navigate(NAVIGATION_KEYS.SIGN_UP)
							}
						>
							<Text style={styles.signInLink}>Sign up</Text>
						</TouchableOpacity>
					</View>
					<View style={styles.forgotPasswordBlock}>
						<TouchableOpacity
							onPress={() =>
								navigation.navigate(
									NAVIGATION_KEYS.FORGOT_PASSWORD,
								)
							}
						>
							<Text style={styles.forgotPasswordLink}>
								Forgot Password?
							</Text>
						</TouchableOpacity>
					</View>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
};
