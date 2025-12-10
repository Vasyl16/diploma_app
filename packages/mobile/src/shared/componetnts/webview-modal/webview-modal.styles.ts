import { StyleSheet } from 'react-native';
import { COLORS } from 'src/shared/styles';

export const styles = StyleSheet.create({
	modal: {
		justifyContent: 'center',
		alignItems: 'center',
		margin: 0,
	},
	modalContent: {
		backgroundColor: COLORS.white,
		borderRadius: 12,
		width: '90%',
		height: '80%',
		position: 'relative',
	},
	modalPadding: {
		padding: 16,
	},
	closeButton: {
		position: 'absolute',
		top: 16,
		right: 16,
		width: 32,
		height: 32,
		borderRadius: 16,
		backgroundColor: COLORS.mainBackground,
		justifyContent: 'center',
		alignItems: 'center',
		zIndex: 10,
	},
	webview: {
		flex: 1,
		marginTop: 48,
	},
});
