import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { RootNavigator } from '../navigation/components/root-navigator';
import { useFonts } from 'expo-font';
import { FONTS, GLOBAL_STYLES } from 'src/shared/styles';
import { AppProvider } from 'src/shared/providers/app.provider';

export const App = () => {
	const [loaded] = useFonts({
		[FONTS.poppinsBold]: require('../../../assets/fonts/Poppins-Bold.ttf'),
		[FONTS.poppinsMedium]: require('../../../assets/fonts/Poppins-Medium.ttf'),
		[FONTS.poppinsRegular]: require('../../../assets/fonts/Poppins-Regular.ttf'),
		[FONTS.poppinsSemiBold]: require('../../../assets/fonts/Poppins-SemiBold.ttf'),
	});

	if (!loaded) return null;

	return (
		<SafeAreaProvider style={GLOBAL_STYLES.app}>
			<AppProvider>
				<RootNavigator />
			</AppProvider>
		</SafeAreaProvider>
	);
};
