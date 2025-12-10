import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from 'src/shared/styles';

export const styles = StyleSheet.create({
	orderDetails: {
		position: 'relative',
		marginTop: 14,
		flex: 1,
	},

	totalAmountValue: {
		marginTop: 10,
		fontSize: 16,
		color: COLORS.mainText,
		textAlign: 'center',
		fontFamily: FONTS.poppinsBold,
	},

	orderDetailsListContent: {
		gap: 25,
		paddingBottom: 20,
		marginTop: 25,
		paddingHorizontal: 20,
	},

	emptyContainer: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		paddingVertical: 40,
		minHeight: 200,
	},

	emptyText: {
		fontFamily: FONTS.poppinsMedium,
		fontSize: 16,
		color: COLORS.secondText,
		textAlign: 'center',
		marginTop: 12,
	},

	errorText: {
		fontFamily: FONTS.poppinsMedium,
		fontSize: 16,
		color: COLORS.error,
		textAlign: 'center',
		marginTop: 12,
	},

	loadingContainer: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		paddingVertical: 40,
	},

	loadingText: {
		fontFamily: FONTS.poppinsMedium,
		fontSize: 16,
		color: COLORS.secondText,
		marginTop: 12,
	},

	payButtonContainer: {
		position: 'absolute',
		bottom: 0,
		left: 0,
		right: 0,
		backgroundColor: COLORS.mainBackground,
		paddingHorizontal: 20,
		paddingTop: 10,
		paddingBottom: 20,
	},
});
