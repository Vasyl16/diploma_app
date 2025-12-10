import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';
import { Header } from 'src/shared/componetnts/header';
import { Input } from 'src/shared/componetnts/input';
import { Button } from 'src/shared/componetnts/button/button.component';
import { GLOBAL_STYLES } from 'src/shared/styles';
import { styles } from './change-password.styles';
import { userService } from 'src/shared/services/user.service';
import { UpdatePasswordDto } from 'src/types/user.types';
import { ServerError } from 'src/types/error.types';
import {
	ChangePasswordFormData,
	changePasswordSchema,
} from '../schemas/change-password.schema';

export const ChangePasswordScreen = () => {
	const {
		control,
		handleSubmit,
		reset,
		formState: { isDirty },
	} = useForm<ChangePasswordFormData>({
		resolver: zodResolver(changePasswordSchema),
		defaultValues: {
			currentPassword: '',
			newPassword: '',
			confirmPassword: '',
		},
	});

	const mutation = useMutation({
		mutationFn: (data: UpdatePasswordDto) =>
			userService.changePassword(data),
		onMutate: () => {
			Toast.show({
				type: 'info',
				text1: 'Changing password...',
				text2: 'Please wait',
			});
		},
		onSuccess: () => {
			reset();
			Toast.show({
				type: 'success',
				text1: 'Success',
				text2: 'Password changed successfully',
			});
		},
		onError: (error: ServerError) => {
			const errorMessage =
				error?.response?.data?.message || 'Failed to change password';
			Toast.show({
				type: 'error',
				text1: 'Error',
				text2: errorMessage,
			});
		},
	});

	const handleSave = (data: ChangePasswordFormData) => {
		const updateData: UpdatePasswordDto = {
			currentPassword: data.currentPassword.trim(),
			newPassword: data.newPassword.trim(),
		};
		mutation.mutate(updateData);
	};

	return (
		<SafeAreaView style={styles.container} edges={['top', 'bottom']}>
			<View style={[GLOBAL_STYLES.container, styles.content]}>
				<Header title="Change password" showBackButton />
				<ScrollView
					style={styles.scrollView}
					contentContainerStyle={styles.scrollContent}
					showsVerticalScrollIndicator={false}
				>
					<View style={styles.inputContainer}>
						<Input
							control={control}
							name="currentPassword"
							defaultValue=""
							label="Current Password"
							isSecureField
						/>
						<Input
							control={control}
							name="newPassword"
							defaultValue=""
							label="New Password"
							isSecureField
						/>
						<Input
							control={control}
							name="confirmPassword"
							defaultValue=""
							label="Confirm New Password"
							isSecureField
						/>
					</View>
				</ScrollView>
				<View style={styles.buttonContainer}>
					<Button
						title="Save"
						onPress={handleSubmit(handleSave)}
						disabled={!isDirty || mutation.isPending}
						loading={mutation.isPending}
					/>
				</View>
			</View>
		</SafeAreaView>
	);
};
