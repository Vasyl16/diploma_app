import { ListRenderItem, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { CartItem as CartItemType } from 'src/types/cart.types';
import { styles } from './cart-item.styles';
import BinIcon from 'assets/icons/bin-icon';
import { RootStackParamList } from 'src/modules/navigation/types/navigation.type';
import { NAVIGATION_KEYS } from 'src/modules/navigation/types/navigation.type';
import { useCartStore } from 'src/shared/store/cart/cart.store';

export const CartItem: ListRenderItem<CartItemType> = ({ item }) => {
	const navigation = useNavigation<NavigationProp<RootStackParamList>>();
	const removeFromCart = useCartStore((state) => state.removeFromCart);

	const handlePress = () => {
		navigation.navigate(NAVIGATION_KEYS.CART_ITEM_EDIT, {
			productId: item.item.id,
		});
	};

	const handleRemove = () => {
		removeFromCart(item.item.id);
		Toast.show({
			type: 'success',
			text1: 'Item removed',
			text2: `${item.item.name} has been removed from your cart.`,
			position: 'top',
			visibilityTime: 3000,
		});
	};

	return (
		<TouchableOpacity
			style={styles.cartItem}
			onPress={handlePress}
			activeOpacity={0.7}
		>
			<View style={styles.cartItemInfo}>
				<View style={styles.cartItemRow}>
					<Text style={styles.cartItemProperty}>
						{item.item.name}
					</Text>
				</View>
				<View style={styles.cartItemRow}>
					<View style={styles.cartItemPropWrapper}>
						<Text style={styles.cartItemLabel}>Total: </Text>
						<Text style={styles.cartItemProperty}>
							${item.item.price * item.quantity}
						</Text>
					</View>
					<View style={styles.cartItemPropWrapper}>
						<Text style={styles.cartItemLabel}>Amount: </Text>
						<Text style={styles.cartItemProperty}>
							{item.quantity}
						</Text>
					</View>
				</View>
			</View>
			<View>
				<TouchableOpacity
					style={styles.cartItemButton}
					onPress={handleRemove}
					activeOpacity={0.7}
				>
					<BinIcon />
				</TouchableOpacity>
			</View>
		</TouchableOpacity>
	);
};
