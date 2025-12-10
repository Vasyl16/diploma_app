import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from 'src/shared/styles';

export const styles = StyleSheet.create({
	orderDetailItem: {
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

	orderDetailItemRow: {
		display: 'flex',
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		gap: 15,
	},

	orderDetailItemInfo: {
		display: 'flex',
		flexDirection: 'column',
		gap: 7,
	},

	orderDetailItemProperty: {
		fontFamily: FONTS.poppinsRegular,
		fontSize: 16,
	},
	orderDetailItemLabel: {
		fontFamily: FONTS.poppinsBold,
		fontSize: 16,
	},

	orderDetailItemPropWrapper: {
		display: 'flex',
		flexDirection: 'row',
		gap: 2,
	},

	orderDetailItemButton: {
		width: 20,
		height: 20,
	},
});
