import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from 'src/shared/styles';

export const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: COLORS.mainBackground,
	},
	content: {
		flex: 1,
		marginTop: 14,
	},
	menuList: {
		gap: 20,
		marginTop: 20,
	},
	menuItem: {
		paddingVertical: 12,
	},
	menuItemText: {
		fontFamily: FONTS.poppinsRegular,
		fontSize: 16,
		color: COLORS.mainText,
	},
	logoutText: {
		fontFamily: FONTS.poppinsRegular,
		fontSize: 16,
		color: COLORS.error,
	},
});
