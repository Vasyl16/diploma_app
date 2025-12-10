import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import axios, { AxiosError } from 'axios';
import { useAuthStore } from 'src/shared/store/auth/auth.store';
import { authServise } from 'src/shared/services/auth.service';
import { clearAuthState } from 'src/shared/helpers/auth.helper';

export const mainAxios = axios.create({
	withCredentials: true,
});

// Flag to prevent infinite refresh loops
let isRefreshing = false;
let failedQueue: Array<{
	resolve: (value?: unknown) => void;
	reject: (error?: unknown) => void;
}> = [];

const processQueue = (
	error: AxiosError | null,
	token: string | null = null,
) => {
	failedQueue.forEach((prom) => {
		if (error) {
			prom.reject(error);
		} else {
			prom.resolve(token);
		}
	});

	failedQueue = [];
};

mainAxios.interceptors.response.use(
	(response): AxiosResponse<unknown, unknown> => {
		return response;
	},
	async (error: AxiosError) => {
		const originalRequest = error.config as InternalAxiosRequestConfig & {
			_retry?: boolean;
		};

		// Check if error is 401/403 and not already retrying
		if (
			error.response &&
			(error.response.status === 401 || error.response.status === 403) &&
			!originalRequest._retry &&
			originalRequest.url &&
			!originalRequest.url.includes('/auth/refresh') // Don't retry refresh endpoint
		) {
			if (isRefreshing) {
				// If already refreshing, queue this request
				return new Promise((resolve, reject) => {
					failedQueue.push({ resolve, reject });
				})
					.then((token) => {
						if (originalRequest.headers) {
							originalRequest.headers.Authorization = `Bearer ${token}`;
						}
						return mainAxios(originalRequest);
					})
					.catch((err) => {
						return Promise.reject(err);
					});
			}

			originalRequest._retry = true;
			isRefreshing = true;

			const refreshToken = useAuthStore.getState().refreshToken;

			if (!refreshToken) {
				// No refresh token, logout user
				processQueue(error, null);
				isRefreshing = false;
				await clearAuthState();
				return Promise.reject(error);
			}

			try {
				// Try to refresh tokens
				const refreshResponse = await authServise.refresh(refreshToken);
				const { accessToken, refreshToken: newRefreshToken } =
					refreshResponse.tokens;

				// Update tokens in store
				useAuthStore.getState().setTokens(accessToken, newRefreshToken);

				// Update original request header with new access token
				if (originalRequest.headers) {
					originalRequest.headers.Authorization = `Bearer ${accessToken}`;
				}

				// Process queued requests
				processQueue(null, accessToken);
				isRefreshing = false;

				// Retry original request
				return mainAxios(originalRequest);
			} catch (refreshError) {
				// Refresh failed, logout user
				processQueue(refreshError as AxiosError, null);
				isRefreshing = false;
				await clearAuthState();
				return Promise.reject(refreshError);
			}
		}

		return Promise.reject(error);
	},
);
