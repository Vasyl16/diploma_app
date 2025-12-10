import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from 'src/shared/styles';

export const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: COLORS.mainBackground,
	},
	content: {
		flex: 1,
		marginTop: 14,
	},
	scrollView: {
		flex: 1,
	},
	scrollContent: {
		paddingTop: 20,
		paddingBottom: 20,
	},
	inputContainer: {
		gap: 0,
	},
	emailContainer: {
		marginBottom: 20,
	},
	emailLabel: {
		fontSize: 14,
		color: COLORS.secondText,
		marginBottom: 6,
	},
	emailValue: {
		fontSize: 16,
		color: COLORS.secondText,
		backgroundColor: COLORS.mainBackground,
		borderColor: COLORS.mainBorder,
		borderWidth: 1,
		borderRadius: 10,
		paddingLeft: 25,
		paddingRight: 55,
		paddingVertical: 12,
		fontFamily: FONTS.poppinsMedium,
	},
	deleteButton: {
		alignItems: 'center',
		marginTop: 20,
		paddingVertical: 12,
	},
	deleteButtonText: {
		fontFamily: FONTS.poppinsRegular,
		fontSize: 16,
		color: COLORS.error,
	},
	buttonContainer: {
		paddingTop: 16,
		paddingBottom: 16,
	},
	modal: {
		justifyContent: 'center',
		alignItems: 'center',
		margin: 0,
	},
	modalContent: {
		backgroundColor: COLORS.white,
		borderRadius: 12,
		padding: 24,
		width: '85%',
		alignItems: 'center',
	},
	modalQuestion: {
		fontFamily: FONTS.poppinsRegular,
		fontSize: 16,
		color: COLORS.mainText,
		textAlign: 'center',
		marginBottom: 24,
	},
	modalButtons: {
		flexDirection: 'row',
		gap: 12,
		width: '100%',
	},
	modalButtonNo: {
		flex: 1,
		backgroundColor: '#FF6B6B',
	},
	modalButtonYes: {
		flex: 1,
		backgroundColor: COLORS.buttonBg,
	},
});
