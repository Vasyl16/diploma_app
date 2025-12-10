import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Modal from 'react-native-modal';
import { WebView } from 'react-native-webview';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from 'src/shared/styles';
import { styles } from './webview-modal.styles';

type WebViewModalProps = {
	isVisible: boolean;
	onClose: () => void;
	uri: string;
};

export const WebViewModal = ({
	isVisible,
	onClose,
	uri,
}: WebViewModalProps) => {
	const insets = useSafeAreaInsets();

	return (
		<Modal
			isVisible={isVisible}
			onBackdropPress={onClose}
			onBackButtonPress={onClose}
			style={[
				styles.modal,
				{
					paddingTop: insets.top,
					paddingBottom: insets.bottom,
					paddingLeft: insets.left,
					paddingRight: insets.right,
				},
			]}
		>
			<View style={[styles.modalContent, styles.modalPadding]}>
				<TouchableOpacity
					style={styles.closeButton}
					onPress={onClose}
					activeOpacity={0.7}
				>
					<MaterialIcons
						name="close"
						size={20}
						color={COLORS.mainText}
					/>
				</TouchableOpacity>
				<WebView
					source={{ uri }}
					style={styles.webview}
					startInLoadingState={true}
				/>
			</View>
		</Modal>
	);
};
