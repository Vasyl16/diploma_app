import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from 'src/shared/styles';

export const styles = StyleSheet.create({
	title: {
		paddingTop: 40,
		fontSize: 16,
		fontFamily: FONTS.poppinsBold,
		textAlign: 'center',
	},

	inputBody: {
		marginTop: 40,
	},

	button: {
		backgroundColor: COLORS.buttonBg,
		padding: 12,
		borderRadius: 8,
		alignItems: 'center',
	},
	buttonText: {
		fontFamily: FONTS.poppinsBold,
		fontSize: 16,
		color: COLORS.buttonText,
	},

	buttonDisabled: {
		backgroundColor: COLORS.buttonDisabledBg,
		pointerEvents: 'none',
	},

	signInBlock: {
		display: 'flex',
		flexDirection: 'row',
		alignItems: 'center',
		paddingBottom: 28,
		marginTop: 40,
		justifyContent: 'center',
	},

	logoIcon: {
		marginTop: 77,
		alignSelf: 'center',
		marginBottom: 20,
	},

	signInText: {
		fontSize: 16,
		color: COLORS.mainText,
		fontFamily: FONTS.poppinsRegular,
	},

	signInLink: {
		fontSize: 16,
		color: COLORS.buttonBg,
		fontFamily: FONTS.poppinsBold,
	},
	forgotPasswordBlock: {
		display: 'flex',
		flexDirection: 'row',
		alignItems: 'center',
		marginTop: 20,
		justifyContent: 'center',
	},
	forgotPasswordLink: {
		fontSize: 14,
		color: COLORS.buttonBg,
		fontFamily: FONTS.poppinsMedium,
	},
});
