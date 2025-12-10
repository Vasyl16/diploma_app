import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from 'src/shared/styles';

export const styles = StyleSheet.create({
	product: {
		position: 'relative',
		marginTop: 14,
		flex: 1,
	},

	productsListContent: {
		gap: 25,
		paddingBottom: 20,
		marginTop: 25,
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

	footerContainer: {
		paddingVertical: 20,
		alignItems: 'center',
		gap: 8,
	},

	footerText: {
		fontFamily: FONTS.poppinsRegular,
		fontSize: 14,
		color: COLORS.secondText,
	},

	sortButtonsContainer: {
		flexDirection: 'row',
		gap: 10,
		marginTop: 15,
		marginBottom: 10,
	},

	sortButton: {
		flex: 1,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		paddingVertical: 10,
		paddingHorizontal: 12,
		borderRadius: 8,
		backgroundColor: COLORS.white,
		borderWidth: 1,
		borderColor: COLORS.secondText,
		gap: 6,
	},

	sortButtonActive: {
		backgroundColor: COLORS.buttonBg,
		borderColor: COLORS.buttonBg,
	},

	sortButtonReset: {
		backgroundColor: COLORS.secondText,
		borderColor: COLORS.secondText,
	},

	sortButtonText: {
		fontFamily: FONTS.poppinsMedium,
		fontSize: 14,
		color: COLORS.secondText,
	},

	sortButtonTextActive: {
		color: COLORS.buttonText,
	},
});
