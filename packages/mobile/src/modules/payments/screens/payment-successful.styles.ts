import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from 'src/shared/styles';

export const styles = StyleSheet.create({
	container: {
		flex: 1,
		paddingTop: 260,
		paddingBottom: 30,
		paddingHorizontal: 16,
		justifyContent: 'space-between',
	},
	wrapper: {
		gap: 20,
		alignItems: 'center',
	},
	text: {
		fontFamily: FONTS.poppinsRegular,
		fontSize: 16,
		lineHeight: 22,
		color: COLORS.mainText,
	},
});
