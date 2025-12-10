import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from 'src/shared/styles';

export const styles = StyleSheet.create({
	container: {
		backgroundColor: COLORS.white,
		borderBottomWidth: 1,
		borderBottomColor: COLORS.mainBorder,
	},
	header: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		paddingVertical: 16,
		paddingHorizontal: 20,
	},
	question: {
		flex: 1,
		fontFamily: FONTS.poppinsRegular,
		fontSize: 16,
		color: COLORS.mainText,
		marginRight: 12,
	},
	contentWrapper: {
		overflow: 'hidden',
	},
	content: {
		paddingHorizontal: 20,
		paddingBottom: 16,
	},
	hiddenContent: {
		position: 'absolute',
		opacity: 0,
		zIndex: -1,
		width: '100%',
	},
	answer: {
		fontFamily: FONTS.poppinsRegular,
		fontSize: 14,
		color: COLORS.secondText,
		lineHeight: 22,
	},
});
