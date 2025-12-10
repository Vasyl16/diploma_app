import React, { useState, useEffect } from 'react';
import {
	View,
	Text,
	ScrollView,
	TouchableOpacity,
	ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import {
	useRoute,
	RouteProp,
	useNavigation,
	NavigationProp,
	useFocusEffect,
} from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';
import { Header } from 'src/shared/componetnts/header';
import { Button } from 'src/shared/componetnts/button/button.component';
import { GLOBAL_STYLES } from 'src/shared/styles';
import { styles } from './cart-item-edit.styles';
import { COLORS, FONTS } from 'src/shared/styles';
import { productService } from 'src/shared/services/product.service';
import { RootStackParamList } from 'src/modules/navigation/types/navigation.type';
import { NAVIGATION_KEYS } from 'src/modules/navigation/types/navigation.type';
import { useCartStore } from 'src/shared/store/cart/cart.store';

type CartItemEditScreenRouteProp = RouteProp<
	RootStackParamList,
	typeof NAVIGATION_KEYS.CART_ITEM_EDIT
>;

export const CartItemEditScreen = () => {
	const route = useRoute<CartItemEditScreenRouteProp>();
	const navigation = useNavigation<NavigationProp<RootStackParamList>>();
	const { productId } = route.params;

	const cartItems = useCartStore((state) => state.cartItems);
	const updateQuantity = useCartStore((state) => state.updateQuantity);
	const removeFromCart = useCartStore((state) => state.removeFromCart);

	const cartItem = cartItems.find((item) => item.item.id === productId);
	const initialQuantity = cartItem?.quantity || 1;

	const [amount, setAmount] = useState(initialQuantity);

	const {
		data: product,
		isLoading,
		isError,
	} = useQuery({
		queryKey: ['product', productId],
		queryFn: () => productService.findOne(productId),
		enabled: !!productId,
	});

	useEffect(() => {
		if (cartItem) {
			setAmount(cartItem.quantity);
		}
	}, [cartItem]);

	// Check if item exists when screen comes into focus
	useFocusEffect(
		React.useCallback(() => {
			if (!isLoading && !cartItem) {
				// Item was removed from cart, navigate back to cart
				if (navigation.canGoBack()) {
					navigation.goBack();
				} else {
					navigation.navigate(NAVIGATION_KEYS.CART);
				}
			}
		}, [cartItem, isLoading, navigation]),
	);

	// Calculate max allowed quantity considering cart items
	const getMaxAllowedQuantity = (productId: string, inStock: number) => {
		const existingCartItem = cartItems.find(
			(item) => item.item.id === productId,
		);
		const currentCartQuantity = existingCartItem?.quantity || 0;

		return inStock;
	};

	const handleIncrement = () => {
		if (!product) return;

		const maxAllowed = getMaxAllowedQuantity(product.id, product.inStock);

		setAmount((prev) => {
			if (prev >= maxAllowed) {
				return prev; // Don't increment if already at or above max
			}
			return prev + 1;
		});
	};

	const handleDecrement = () => {
		setAmount((prev) => (prev > 1 ? prev - 1 : 1));
	};

	const handleRemoveFromCart = () => {
		if (!product) return;

		removeFromCart(product.id);
		Toast.show({
			type: 'success',
			text1: 'Item removed',
			text2: `${product.name} has been removed from your cart.`,
			position: 'top',
			visibilityTime: 3000,
		});
		navigation.navigate(NAVIGATION_KEYS.CART);
	};

	const handleSave = () => {
		if (!product || amount <= 0) {
			return;
		}

		// Check if quantity exceeds stock
		if (amount > product.inStock) {
			Toast.show({
				type: 'error',
				text1: 'Stock limit exceeded',
				text2: `Only ${product.inStock} items available in stock.`,
				position: 'top',
				visibilityTime: 4000,
			});
			return;
		}

		// Update quantity in cart
		updateQuantity(product.id, amount);
		Toast.show({
			type: 'success',
			text1: 'Cart updated',
			text2: `${product.name} quantity has been updated.`,
			position: 'top',
			visibilityTime: 3000,
		});
		navigation.goBack();
	};

	if (isLoading) {
		return (
			<SafeAreaView style={styles.cartItemEdit} edges={['top']}>
				<View style={[GLOBAL_STYLES.container, { flex: 1 }]}>
					<Header title="Edit Cart Item" showBackButton={true} />
					<View style={styles.loadingContainer}>
						<ActivityIndicator size="large" />
						<Text style={styles.loadingText}>
							Loading product...
						</Text>
					</View>
				</View>
			</SafeAreaView>
		);
	}

	if (isError || !product) {
		return (
			<SafeAreaView style={styles.cartItemEdit} edges={['top']}>
				<View style={[GLOBAL_STYLES.container, { flex: 1 }]}>
					<Header title="Edit Cart Item" showBackButton={true} />
					<View style={styles.loadingContainer}>
						<Text style={styles.errorText}>
							Error loading product. Please try again.
						</Text>
					</View>
				</View>
			</SafeAreaView>
		);
	}

	return (
		<SafeAreaView style={styles.cartItemEdit} edges={['top']}>
			<View style={[GLOBAL_STYLES.container, { flex: 1 }]}>
				<Header title="Edit Cart Item" showBackButton={true} />

				<ScrollView
					style={styles.scrollView}
					contentContainerStyle={styles.scrollContent}
					showsVerticalScrollIndicator={false}
				>
					<View style={styles.fieldContainer}>
						<Text style={styles.label}>Name:</Text>
						<Text style={styles.value}>{product.name}</Text>
					</View>

					<View style={styles.fieldContainer}>
						<Text style={styles.label}>Description:</Text>
						<Text style={styles.value}>{product.description}</Text>
					</View>

					<View style={styles.fieldContainer}>
						<Text style={styles.label}>Price:</Text>
						<Text style={styles.value}>${product.price}</Text>
					</View>

					<View style={styles.fieldContainer}>
						<Text style={styles.label}>Category:</Text>
						<Text style={styles.value}>{product.category}</Text>
					</View>

					<View style={styles.fieldContainer}>
						<Text style={styles.label}>inStock:</Text>
						<Text style={styles.value}>{product.inStock}</Text>
					</View>

					<View style={styles.fieldContainer}>
						<Text style={styles.label}>Amount:</Text>
						<View style={styles.stockContainer}>
							<TouchableOpacity
								style={[
									styles.stockButton,
									amount === 1 && styles.stockButtonDisabled,
								]}
								onPress={
									amount === 1 ? undefined : handleDecrement
								}
								activeOpacity={0.7}
							>
								<MaterialIcons
									name="remove"
									size={24}
									color={COLORS.buttonText}
								/>
							</TouchableOpacity>
							<Text style={styles.stockValue}>{amount}</Text>
							<TouchableOpacity
								style={[
									styles.stockButton,
									amount >= product.inStock &&
										styles.stockButtonDisabled,
								]}
								onPress={
									amount >= product.inStock
										? undefined
										: handleIncrement
								}
								activeOpacity={0.7}
								disabled={amount >= product.inStock}
							>
								<MaterialIcons
									name="add"
									size={24}
									color={COLORS.buttonText}
								/>
							</TouchableOpacity>
						</View>
						<TouchableOpacity
							style={styles.removeButton}
							onPress={handleRemoveFromCart}
							activeOpacity={0.7}
						>
							<Text style={styles.removeButtonText}>
								Remove from the cart
							</Text>
						</TouchableOpacity>
					</View>
				</ScrollView>

				<View style={styles.saveButtonContainer}>
					<Button title="Save" onPress={handleSave} />
				</View>
			</View>
		</SafeAreaView>
	);
};
