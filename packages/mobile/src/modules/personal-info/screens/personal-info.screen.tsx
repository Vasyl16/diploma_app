import { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Modal from 'react-native-modal';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { Header } from 'src/shared/componetnts/header';
import { Input } from 'src/shared/componetnts/input';
import { Button } from 'src/shared/componetnts/button/button.component';
import { GLOBAL_STYLES } from 'src/shared/styles';
import { styles } from './personal-info.styles';
import { useAuthStore } from 'src/shared/store/auth/auth.store';
import { userService } from 'src/shared/services/user.service';
import { UpdateUserInfoDto } from 'src/types/user.types';
import { ServerError } from 'src/types/error.types';
import {
	NAVIGATION_KEYS,
	RootStackParamList,
} from 'src/modules/navigation/types/navigation.type';
import { handleLogout } from 'src/shared/helpers/auth.helper';
import {
	PersonalInfoFormData,
	personalInfoSchema,
} from '../schemas/personal-info.schema';

export const PersonalInfoScreen = () => {
	const user = useAuthStore((state) => state.user);
	const setUser = useAuthStore((state) => state.setUser);
	const navigation = useNavigation<NavigationProp<RootStackParamList>>();
	const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);

	const {
		control,
		handleSubmit,
		reset,
		formState: { isDirty },
	} = useForm<PersonalInfoFormData>({
		resolver: zodResolver(personalInfoSchema),
		defaultValues: {
			fullName: user?.fullName || '',
			phoneNumber: user?.phoneNumber || '',
			shippingAddress: user?.shippingAddress || '',
		},
	});

	const mutation = useMutation({
		mutationFn: (data: UpdateUserInfoDto) =>
			userService.updateUserInfo(data),
		onMutate: () => {
			Toast.show({
				type: 'info',
				text1: 'Saving...',
				text2: 'Updating your personal information',
			});
		},
		onSuccess: (updatedUser) => {
			setUser(updatedUser);
			reset({
				fullName: updatedUser.fullName,
				phoneNumber: updatedUser.phoneNumber,
				shippingAddress: updatedUser.shippingAddress,
			});
			Toast.show({
				type: 'success',
				text1: 'Success',
				text2: 'Personal information updated successfully',
			});
		},
		onError: (error: ServerError) => {
			const errorMessage =
				error?.response?.data?.message ||
				'Failed to update personal information';
			Toast.show({
				type: 'error',
				text1: 'Error',
				text2: errorMessage,
			});
		},
	});

	const handleSave = (data: PersonalInfoFormData) => {
		const updateData: UpdateUserInfoDto = {
			fullName: data.fullName.trim(),
			phoneNumber: data.phoneNumber,
			shippingAddress: data.shippingAddress.trim(),
		};
		mutation.mutate(updateData);
	};

	const deleteAccountMutation = useMutation({
		mutationFn: () => userService.deleteAccount(),
		onMutate: () => {
			Toast.show({
				type: 'info',
				text1: 'Deleting account...',
				text2: 'Please wait',
			});
		},
		onSuccess: async () => {
			setIsDeleteModalVisible(false);
			// After successful deletion, logout (clear stores and navigate)
			try {
				await handleLogout();
			} catch (logoutError) {
				console.error('Error during logout cleanup:', logoutError);
				// Fallback: navigate to login even if cleanup fails
				navigation.reset({
					index: 0,
					routes: [{ name: NAVIGATION_KEYS.LOGIN }],
				});
			}
			Toast.show({
				type: 'success',
				text1: 'Success',
				text2: 'Account deleted successfully',
			});
		},
		onError: (error: ServerError) => {
			const errorMessage =
				error?.response?.data?.message || 'Failed to delete account';
			Toast.show({
				type: 'error',
				text1: 'Error',
				text2: errorMessage,
			});
		},
	});

	const handleDeleteAccount = () => {
		setIsDeleteModalVisible(true);
	};

	const handleConfirmDelete = () => {
		deleteAccountMutation.mutate();
	};

	const handleCancelDelete = () => {
		setIsDeleteModalVisible(false);
	};

	return (
		<SafeAreaView style={styles.container} edges={['top', 'bottom']}>
			<View style={[GLOBAL_STYLES.container, styles.content]}>
				<Header title="Personal Info" showBackButton />
				<ScrollView
					style={styles.scrollView}
					contentContainerStyle={styles.scrollContent}
					showsVerticalScrollIndicator={false}
				>
					<View style={styles.inputContainer}>
						<View style={styles.emailContainer}>
							<Text style={styles.emailLabel}>Email</Text>
							<Text style={styles.emailValue}>{user?.email}</Text>
						</View>
						<Input
							control={control}
							name="fullName"
							defaultValue={user?.fullName || ''}
							label="Full name"
							rules={{ required: 'Full name is required' }}
						/>
						<Input
							control={control}
							name="phoneNumber"
							defaultValue={user?.phoneNumber || ''}
							label="Phone number"
						/>
						<Input
							control={control}
							name="shippingAddress"
							defaultValue={user?.shippingAddress || ''}
							label="Shipping address"
							rules={{ required: 'Shipping address is required' }}
						/>
					</View>

					<TouchableOpacity
						style={styles.deleteButton}
						onPress={handleDeleteAccount}
						activeOpacity={0.7}
					>
						<Text style={styles.deleteButtonText}>
							Delete Account
						</Text>
					</TouchableOpacity>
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

			<Modal
				isVisible={isDeleteModalVisible}
				onBackdropPress={handleCancelDelete}
				onBackButtonPress={handleCancelDelete}
				style={styles.modal}
			>
				<View style={styles.modalContent}>
					<Text style={styles.modalQuestion}>
						Are you sure you want to delete your account?
					</Text>
					<View style={styles.modalButtons}>
						<Button
							title="No"
							onPress={handleCancelDelete}
							containerStyle={styles.modalButtonNo}
							loading={deleteAccountMutation.isPending}
						/>
						<Button
							title="Yes"
							onPress={handleConfirmDelete}
							containerStyle={styles.modalButtonYes}
							disabled={deleteAccountMutation.isPending}
							loading={deleteAccountMutation.isPending}
						/>
					</View>
				</View>
			</Modal>
		</SafeAreaView>
	);
};
