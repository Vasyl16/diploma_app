import React from 'react';
import {
	ActivityIndicator,
	Text,
	TouchableOpacity,
	View,
	ViewStyle,
	TextStyle,
	StyleProp,
} from 'react-native';
import { styles } from './button.styles';

type Props = {
	title: string;
	onPress: () => void;
	disabled?: boolean;
	loading?: boolean;
	icon?: React.ReactNode;
	containerStyle?: StyleProp<ViewStyle>;
	textStyle?: StyleProp<TextStyle>;
};

export const Button = ({
	title,
	onPress,
	disabled = false,
	loading = false,
	icon,
	containerStyle,
	textStyle,
}: Props) => {
	const isDisabled = disabled || loading;

	return (
		<TouchableOpacity
			style={[
				styles.button,
				isDisabled && styles.disabled,
				containerStyle,
			]}
			onPress={onPress}
			disabled={isDisabled}
			activeOpacity={0.7}
		>
			{loading ? (
				<ActivityIndicator size="small" />
			) : (
				<View style={styles.buttonContent}>
					{icon && <View style={styles.iconContainer}>{icon}</View>}
					<Text style={[styles.buttonText, textStyle]}>{title}</Text>
				</View>
			)}
		</TouchableOpacity>
	);
};
