import { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '@react-navigation/native';
import { Header } from 'src/shared/componetnts/header';
import { WebViewModal } from 'src/shared/componetnts/webview-modal/webview-modal.component';
import { GLOBAL_STYLES } from 'src/shared/styles';
import { styles } from './settings.styles';
import {
	NAVIGATION_KEYS,
	RootStackParamList,
} from 'src/modules/navigation/types/navigation.type';
import { handleLogout } from 'src/shared/helpers/auth.helper';
import { useMutation } from '@tanstack/react-query';
import { authServise } from 'src/shared/services/auth.service';
import { ServerError } from 'src/types/error.types';
import Toast from 'react-native-toast-message';

export const SettingsScreen = () => {
	const navigation = useNavigation<NavigationProp<RootStackParamList>>();
	const [isTermsModalVisible, setIsTermsModalVisible] = useState(false);

	const logoutMutation = useMutation({
		mutationFn: () => authServise.logout(),
		onSuccess: async () => {
			Toast.show({
				type: 'success',
				text1: 'Logged out successfully',
				position: 'top',
				visibilityTime: 2000,
			});

			try {
				await handleLogout();
			} catch (error) {
				console.error('Error during logout cleanup:', error);
				// Still try to navigate even if cleanup fails
				navigation.reset({
					index: 0,
					routes: [{ name: NAVIGATION_KEYS.LOGIN }],
				});
			}
		},
		onError: async (error: ServerError) => {
			Toast.show({
				type: 'error',
				text1: error?.response?.data?.message || 'Failed to logout',
				position: 'top',
				visibilityTime: 4000,
			});

			// Still logout locally even if API call fails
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
		},
	});

	const handlePersonalInfoPress = () => {
		navigation.navigate(NAVIGATION_KEYS.PERSONAL_INFO);
	};

	const handleChangePasswordPress = () => {
		navigation.navigate(NAVIGATION_KEYS.CHANGE_PASSWORD);
	};

	const handleFAQPress = () => {
		navigation.navigate(NAVIGATION_KEYS.FAQ);
	};

	const onLogoutPress = () => {
		logoutMutation.mutate();
	};

	const handleTermsConditionsPress = () => {
		setIsTermsModalVisible(true);
	};

	const handleCloseTermsModal = () => {
		setIsTermsModalVisible(false);
	};

	return (
		<SafeAreaView style={styles.container} edges={['top']}>
			<View style={[GLOBAL_STYLES.container, styles.content]}>
				<Header title="Settings" />
				<View style={styles.menuList}>
					<TouchableOpacity
						style={styles.menuItem}
						activeOpacity={0.7}
						onPress={handlePersonalInfoPress}
					>
						<Text style={styles.menuItemText}>Personal info</Text>
					</TouchableOpacity>
					<TouchableOpacity
						style={styles.menuItem}
						activeOpacity={0.7}
						onPress={handleChangePasswordPress}
					>
						<Text style={styles.menuItemText}>Change password</Text>
					</TouchableOpacity>
					<TouchableOpacity
						style={styles.menuItem}
						activeOpacity={0.7}
						onPress={handleFAQPress}
					>
						<Text style={styles.menuItemText}>FAQ</Text>
					</TouchableOpacity>
					<TouchableOpacity
						style={styles.menuItem}
						activeOpacity={0.7}
						onPress={handleTermsConditionsPress}
					>
						<Text style={styles.menuItemText}>
							Terms & Conditions
						</Text>
					</TouchableOpacity>
					<TouchableOpacity
						style={styles.menuItem}
						activeOpacity={0.7}
						onPress={onLogoutPress}
					>
						<Text style={styles.logoutText}>Logout</Text>
					</TouchableOpacity>
				</View>
			</View>

			<WebViewModal
				isVisible={isTermsModalVisible}
				onClose={handleCloseTermsModal}
				uri="https://google.com"
			/>
		</SafeAreaView>
	);
};
