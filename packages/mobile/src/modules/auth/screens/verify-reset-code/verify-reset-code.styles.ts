import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from 'src/shared/styles';

export const styles = StyleSheet.create({
	backButton: {
		position: 'absolute',
		left: 16,
		top: 20,
		zIndex: 1,
		padding: 8,
	},
	container: {
		flex: 1,
		paddingTop: 77,
		paddingBottom: 30,
		paddingHorizontal: 16,
		justifyContent: 'space-between',
	},
	title: {
		fontFamily: FONTS.poppinsBold,
		fontSize: 16,
		lineHeight: 22,
		color: COLORS.mainText,
		textAlign: 'center',
		marginBottom: 40,
	},
	text: {
		fontFamily: FONTS.poppinsMedium,
		fontSize: 14,
		lineHeight: 22,
		color: COLORS.secondText,
		textAlign: 'center',
		marginBottom: 49,
	},
	wrapper: {
		flexDirection: 'row',
		gap: 10,
		justifyContent: 'center',
	},
	hiddenInput: {
		position: 'absolute',
		top: 0,
		left: 0,
		opacity: 0,
	},
	error: {
		marginTop: 20,
		fontSize: 14,
		fontFamily: FONTS.poppinsMedium,
		lineHeight: 22,
		color: COLORS.error,
		textAlign: 'center',
	},
});
