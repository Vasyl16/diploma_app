import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from 'src/shared/styles';

export const styles = StyleSheet.create({
	container: {
		position: 'relative',
	},
	input: {
		width: '100%',
		paddingLeft: 25,
		paddingRight: 55,
		paddingVertical: 12,
		fontSize: 16,
		backgroundColor: COLORS.white,
		borderColor: COLORS.mainBorder,
		borderWidth: 1,
		borderRadius: 10,
		color: COLORS.mainText,
		fontFamily: FONTS.poppinsMedium,
	},
	label: {
		marginBottom: 6,
		fontSize: 14,
		color: COLORS.secondText,
	},
	focused: {
		borderColor: COLORS.mainText,
	},
	wrong: {
		borderWidth: 1,
		borderColor: COLORS.error,
	},

	icon: {
		position: 'absolute',
		top: '30%',
		right: 18,
	},
});
