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
		paddingTop: 77,
		paddingHorizontal: 16,
	},
	title: {
		fontSize: 24,
		fontFamily: FONTS.poppinsBold,
		color: COLORS.mainText,
		textAlign: 'center',
		marginBottom: 16,
	},
	subtitle: {
		fontSize: 14,
		fontFamily: FONTS.poppinsRegular,
		color: COLORS.secondText,
		textAlign: 'center',
		marginBottom: 40,
	},
	inputBody: {
		marginTop: 20,
	},
	backToLoginBlock: {
		display: 'flex',
		flexDirection: 'row',
		alignItems: 'center',
		paddingBottom: 28,
		marginTop: 40,
		justifyContent: 'center',
	},
	backToLoginLink: {
		fontSize: 16,
		color: COLORS.buttonBg,
		fontFamily: FONTS.poppinsBold,
	},
});
