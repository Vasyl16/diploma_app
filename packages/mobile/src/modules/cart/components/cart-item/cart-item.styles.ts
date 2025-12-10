import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from 'src/shared/styles';

export const styles = StyleSheet.create({
	cartItem: {
		padding: 10,
		paddingRight: 28,
		borderRadius: 10,
		borderWidth: 1,
		borderColor: COLORS.mainText,
		gap: 7,
		display: 'flex',
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},

	cartItemRow: {
		display: 'flex',
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		gap: 15,
	},

	cartItemInfo: {
		display: 'flex',
		flexDirection: 'column',
		gap: 7,
	},

	cartItemProperty: {
		fontFamily: FONTS.poppinsRegular,
		fontSize: 16,
	},
	cartItemLabel: {
		fontFamily: FONTS.poppinsBold,
		fontSize: 16,
	},

	cartItemPropWrapper: {
		display: 'flex',
		flexDirection: 'row',
		gap: 2,
	},

	cartItemButton: {
		width: 20,
		height: 20,
	},
});
