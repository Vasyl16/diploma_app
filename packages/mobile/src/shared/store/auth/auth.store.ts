import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthState } from 'src/types/auth.types';
import { AsyncStorageKeys } from 'src/shared/services/templat/types';

export const useAuthStore = create<AuthState>()(
	persist(
		(set, get) => ({
			user: null,
			accessToken: null,
			refreshToken: null,

			setUser: (user) => set({ user }),

			setTokens: (accessToken, refreshToken) =>
				set({ accessToken, refreshToken }),

			logout: () =>
				set({ user: null, accessToken: null, refreshToken: null }),

			// derived state
			get isLoggedIn() {
				return get().user !== null;
			},
		}),
		{
			name: AsyncStorageKeys.AUTH_STORE, // key for storage
			storage: createJSONStorage(() => AsyncStorage),
		},
	),
);
