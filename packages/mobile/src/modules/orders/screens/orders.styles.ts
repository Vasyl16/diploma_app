import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from 'src/shared/styles';

export const styles = StyleSheet.create({
	orders: {
		position: 'relative',
		marginTop: 14,
		flex: 1,
	},
	gestureHandlerRoot: {
		flex: 1,
	},

	ordersListContent: {
		gap: 25,
		paddingVertical: 20,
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

	filterContainer: {
		flexDirection: 'row',
		gap: 10,
		paddingVertical: 5,
		justifyContent: 'space-between',
	},

	filterTitle: {
		fontFamily: FONTS.poppinsBold,
		fontSize: 16,
		color: COLORS.mainText,
	},

	filterButtonWrapper: {
		flex: 1,
		alignItems: 'flex-start',
	},

	filterButton: {
		alignItems: 'flex-start',
		width: '100%',
		justifyContent: 'center',
	},

	filterButtonText: {
		fontFamily: FONTS.poppinsBold,
		fontSize: 16,
		color: COLORS.mainText,
	},

	selectedText: {
		fontFamily: FONTS.poppinsMedium,
		fontSize: 16,
		color: COLORS.selected,
		marginTop: 5,
		textAlign: 'center',
	},

	bottomSheetContent: {
		flex: 1,
		padding: 20,
	},

	bottomSheetTitle: {
		fontFamily: FONTS.poppinsBold,
		fontSize: 18,
		color: COLORS.mainText,
		marginBottom: 20,
	},

	bottomSheetOption: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingVertical: 15,
		paddingHorizontal: 10,
		gap: 20,
	},

	bottomSheetOptionText: {
		fontFamily: FONTS.poppinsRegular,
		fontSize: 16,
		color: COLORS.mainText,
	},

	bottomSheetOptionTextSelected: {
		fontFamily: FONTS.poppinsRegular,
		fontSize: 16,
		color: COLORS.selected,
	},

	selectedIndicator: {
		fontFamily: FONTS.poppinsBold,
		fontSize: 18,
		color: COLORS.buttonBg,
	},
});
