import { StyleSheet } from 'react-native';
import { COLORS } from 'src/shared/styles';

export const styles = StyleSheet.create({
	item: {
		borderWidth: 1,
		borderColor: COLORS.secondText,
		borderRadius: 10,
		width: 44,
		height: 50,
		backgroundColor: COLORS.white,
		justifyContent: 'center',
		alignItems: 'center',
	},
});
