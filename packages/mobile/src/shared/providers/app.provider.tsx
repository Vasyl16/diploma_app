import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Toast from 'react-native-toast-message';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { styles } from './app.provider.styles';

type AppProviderProps = {
	children: React.ReactNode;
};

// Export singleton QueryClient instance for use in helpers/interceptors
export const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			staleTime: Infinity,
			refetchOnWindowFocus: false,
		},
	},
});

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
	const insets = useSafeAreaInsets();

	return (
		<GestureHandlerRootView style={styles.gestureHandlerRoot}>
			<QueryClientProvider client={queryClient}>
				{children}
				<Toast topOffset={insets.top} />
			</QueryClientProvider>
		</GestureHandlerRootView>
	);
};
