import React from 'react';
import {
	View,
	Text,
	TouchableOpacity,
	StyleProp,
	ViewStyle,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import BasketIcon from 'assets/icons/cart-icon';
import { styles } from './header.styles';
import LeftArrowIcon from 'assets/icons/left-arrow-icon';
import { RootStackParamList } from 'src/modules/navigation/types/navigation.type';
import { NAVIGATION_KEYS } from 'src/modules/navigation/types/navigation.type';
import { useCartStore } from 'src/shared/store/cart/cart.store';

type HeaderProps = {
	title: string;
	showBackButton?: boolean;
	showCart?: boolean;
	containerStyle?: StyleProp<ViewStyle>;
};

export const Header = ({
	title,
	showBackButton = false,
	showCart = false,
	containerStyle,
}: HeaderProps) => {
	const navigation = useNavigation<NavigationProp<RootStackParamList>>();
	const cartItems = useCartStore((state) => state.cartItems);

	const handleGoBack = () => {
		if (navigation.canGoBack()) {
			navigation.goBack();
		}
	};

	const handleCartPress = () => {
		navigation.navigate(NAVIGATION_KEYS.CART);
	};

	// Calculate number of unique products in cart
	const cartCount = cartItems.length;

	return (
		<View style={[styles.container, containerStyle]}>
			{showBackButton && (
				<TouchableOpacity
					style={styles.backButton}
					onPress={handleGoBack}
					activeOpacity={0.7}
				>
					<LeftArrowIcon />
				</TouchableOpacity>
			)}

			<Text style={styles.title}>{title}</Text>

			{showCart && (
				<TouchableOpacity
					style={styles.cartIcon}
					onPress={handleCartPress}
					activeOpacity={0.7}
				>
					<BasketIcon />
					{cartCount > 0 && (
						<Text style={styles.cartStockPoint}>{cartCount}</Text>
					)}
				</TouchableOpacity>
			)}
		</View>
	);
};
