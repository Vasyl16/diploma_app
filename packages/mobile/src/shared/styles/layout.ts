import { StyleSheet } from 'react-native';
import { COLORS } from './colors';

export const GLOBAL_STYLES = StyleSheet.create({
	app: {
		backgroundColor: COLORS.mainBackground,
	},

	container: {
		paddingHorizontal: 16,
	},
	flex1: {
		flex: 1,
	},
});
