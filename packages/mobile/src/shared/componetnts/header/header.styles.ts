import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from 'src/shared/styles';

export const styles = StyleSheet.create({
	container: {
		position: 'relative',
		alignItems: 'center',
		justifyContent: 'center',
		minHeight: 40,
		paddingHorizontal: 35,
	},

	title: {
		fontFamily: FONTS.poppinsBold,
		fontSize: 24,
		textAlign: 'center',
		color: COLORS.mainText,
	},

	backButton: {
		position: 'absolute',
		left: 0,
		top: 0,
		bottom: 0,
		justifyContent: 'center',
		alignItems: 'center',
		width: 40,
		zIndex: 1,
	},

	cartIcon: {
		position: 'absolute',
		top: 0,
		right: 0,
		width: 35,
		height: 35,
		display: 'flex',
		justifyContent: 'center',
		alignItems: 'center',
	},

	cartStockPoint: {
		zIndex: 1,
		backgroundColor: COLORS.cartStockBG,
		color: COLORS.buttonText,
		fontFamily: FONTS.poppinsMedium,
		fontSize: 10,
		paddingHorizontal: 4,
		paddingVertical: 2,
		borderRadius: 999,
		minWidth: 23,
		height: 23,
		lineHeight: 19,
		alignSelf: 'center',
		textAlign: 'center',
		bottom: -5,
		right: -4,
		position: 'absolute',
	},
});
