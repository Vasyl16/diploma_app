import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from 'src/shared/styles';

export const styles = StyleSheet.create({
	productItem: {
		backgroundColor: COLORS.white,
		padding: 10,
		borderRadius: 10,
		borderWidth: 1,
		borderColor: COLORS.mainText,
		gap: 7,
		// paddingBottom: 100,
	},

	productItemRow: {
		display: 'flex',
		flexDirection: 'row',
		justifyContent: 'space-between',
	},

	productItemPropWrapper: {
		display: 'flex',
		flexDirection: 'row',
		gap: 2,
	},

	productLabel: {
		fontFamily: FONTS.poppinsBold,
		fontSize: 16,
	},

	productProperty: {
		fontFamily: FONTS.poppinsRegular,
		fontSize: 16,
	},
});
