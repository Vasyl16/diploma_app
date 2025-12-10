import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from 'src/shared/styles';

export const styles = StyleSheet.create({
	orderItem: {
		backgroundColor: COLORS.white,
		padding: 10,
		borderRadius: 10,
		borderWidth: 1,
		borderColor: COLORS.mainText,
		gap: 7,
	},

	orderItemText: {
		maxWidth: '60%',
		fontFamily: FONTS.poppinsRegular,
		fontSize: 16,
	},

	orderLabel: {
		fontFamily: FONTS.poppinsBold,
		fontSize: 16,
	},
});
