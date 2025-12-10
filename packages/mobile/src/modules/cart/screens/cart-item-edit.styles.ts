import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from 'src/shared/styles';

export const styles = StyleSheet.create({
	cartItemEdit: {
		marginTop: 14,
		flex: 1,
	},
	scrollView: {
		flex: 1,
	},
	scrollContent: {
		paddingTop: 20,
		paddingBottom: 100,
	},
	fieldContainer: {
		marginBottom: 20,
	},
	label: {
		fontFamily: FONTS.poppinsSemiBold,
		fontSize: 16,
		color: COLORS.mainText,
	},
	value: {
		fontFamily: FONTS.poppinsRegular,
		fontSize: 16,
		color: COLORS.mainText,
		paddingTop: 1,
		paddingBottom: 6,
	},
	stockContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 20,
		justifyContent: 'center',
		marginBottom: 15,
	},
	stockButton: {
		width: 50,
		height: 50,
		backgroundColor: COLORS.buttonBg,
		borderRadius: 999,
		color: COLORS.buttonText,
		justifyContent: 'center',
		alignItems: 'center',
	},
	stockButtonDisabled: {
		backgroundColor: COLORS.buttonDisabledBg,
		opacity: 0.6,
		pointerEvents: 'none',
	},
	stockValue: {
		fontFamily: FONTS.poppinsBold,
		fontSize: 20,
		color: COLORS.mainText,
		minWidth: 44,
		textAlign: 'center',
		borderWidth: 1,
		borderColor: COLORS.secondText,
		borderRadius: 8,
		minHeight: 50,
		lineHeight: 50,
		alignSelf: 'center',
	},
	removeButton: {
		paddingVertical: 12,
		paddingHorizontal: 20,
		borderRadius: 8,
		alignItems: 'center',
		marginTop: 10,
	},
	removeButtonText: {
		fontFamily: FONTS.poppinsBold,
		color: COLORS.red,
		fontSize: 16,
	},
	saveButtonContainer: {
		position: 'absolute',
		bottom: 0,
		left: 0,
		right: 0,
		backgroundColor: COLORS.mainBackground,
		paddingHorizontal: 20,
		paddingTop: 10,
		paddingBottom: 20,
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
	errorText: {
		fontFamily: FONTS.poppinsMedium,
		fontSize: 16,
		color: COLORS.error,
		textAlign: 'center',
	},
});
