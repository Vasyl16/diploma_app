import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../../styles';

export const styles = StyleSheet.create({
	button: {
		backgroundColor: COLORS.buttonBg,
		paddingVertical: 14,
		borderRadius: 10,
		alignItems: 'center',
		justifyContent: 'center',
		marginTop: 10,
	},
	disabled: {
		backgroundColor: COLORS.buttonDisabledBg,
		opacity: 0.6,
	},
	buttonContent: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		gap: 8,
	},
	iconContainer: {
		alignItems: 'center',
		justifyContent: 'center',
		width: 20,
		height: 20,
	},
	buttonText: {
		fontFamily: FONTS.poppinsBold,
		color: COLORS.white,
		fontSize: 16,
	},
});
