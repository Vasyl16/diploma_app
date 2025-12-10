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
	buttonContainer: {
		paddingTop: 16,
		paddingBottom: 16,
	},
});
