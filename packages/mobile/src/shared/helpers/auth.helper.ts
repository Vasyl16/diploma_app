import { NavigationProp } from '@react-navigation/native';
import { useAuthStore } from 'src/shared/store/auth/auth.store';
import { useCartStore } from 'src/shared/store/cart/cart.store';
import {
	NAVIGATION_KEYS,
	RootStackParamList,
} from 'src/modules/navigation/types/navigation.type';
import { AsyncStorageKeys } from 'src/shared/services/templat/types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { queryClient } from 'src/shared/providers/app.provider';

/**
 * Clears auth state without navigation (useful for interceptors)
 */
export const clearAuthState = async () => {
	// Reset auth store
	useAuthStore.getState().logout();
	useCartStore.getState().clearCart();

	// Clear React Query cache to prevent stale data
	queryClient.clear();

	// Clear persisted storage to ensure complete cleanup
	await AsyncStorage.multiRemove([AsyncStorageKeys.AUTH_STORE]);
	await AsyncStorage.multiRemove([AsyncStorageKeys.CART_STORE]);
};

/**
 * Clears auth state and navigates to login (for logout button)
 */
export const handleLogout = async () => {
	await clearAuthState();
};
