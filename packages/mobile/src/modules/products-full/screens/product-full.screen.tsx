import React, { useState } from 'react';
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
} from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';
import { Header } from 'src/shared/componetnts/header';
import { Button } from 'src/shared/componetnts/button/button.component';
import { GLOBAL_STYLES } from 'src/shared/styles';
import { styles } from './product-full.styles';
import { COLORS } from 'src/shared/styles';
import { productService } from 'src/shared/services/product.service';
import { RootStackParamList } from 'src/modules/navigation/types/navigation.type';
import { NAVIGATION_KEYS } from 'src/modules/navigation/types/navigation.type';
import { useCartStore } from 'src/shared/store/cart/cart.store';

type ProductFullScreenRouteProp = RouteProp<
	RootStackParamList,
	typeof NAVIGATION_KEYS.PRODUCT_DETAIL
>;

export const ProductFullScreen = () => {
	const route = useRoute<ProductFullScreenRouteProp>();
	const navigation = useNavigation<NavigationProp<RootStackParamList>>();
	const { productId } = route.params;

	const [amount, setAmount] = useState(1);
	const addToCart = useCartStore((state) => state.addToCart);
	const cartItems = useCartStore((state) => state.cartItems);

	// Calculate max allowed quantity considering cart items
	const getMaxAllowedQuantity = (productId: string, inStock: number) => {
		const existingCartItem = cartItems.find(
			(item) => item.item.id === productId,
		);
		const currentCartQuantity = existingCartItem?.quantity || 0;
		return inStock - currentCartQuantity;
	};

	const {
		data: product,
		isLoading,
		isError,
	} = useQuery({
		queryKey: ['product', productId],
		queryFn: () => productService.findOne(productId),
		enabled: !!productId,
		gcTime: 0,
		staleTime: 0,
	});

	const handleIncrement = () => {
		if (!product) return;

		const maxAllowed = getMaxAllowedQuantity(product.id, product.inStock);

		setAmount((prev) => {
			if (prev < maxAllowed) {
				return prev + 1;
			}
			return prev;
		});
	};

	const handleDecrement = () => {
		setAmount((prev) => (prev > 1 ? prev - 1 : 1));
	};

	const handleAddToCart = () => {
		if (!product || amount <= 0) {
			return;
		}

		// Find existing item in cart
		const existingCartItem = cartItems.find(
			(item) => item.item.id === product.id,
		);

		// Calculate total quantity (cart quantity + new quantity)
		const currentCartQuantity = existingCartItem?.quantity || 0;
		const totalQuantity = currentCartQuantity + amount;

		// Check if total quantity exceeds stock
		if (totalQuantity > product.inStock) {
			Toast.show({
				type: 'error',
				text1: 'Stock limit exceeded',
				text2: `Only ${product.inStock} items available in stock. You already have ${currentCartQuantity} in your cart.`,
				position: 'top',
				visibilityTime: 4000,
			});
			return;
		}

		// Add to cart
		addToCart(product, amount);
		Toast.show({
			type: 'success',
			text1: 'Item added to cart',
			text2: `${product.name} (${amount}) has been added to your cart.`,
			position: 'top',
			visibilityTime: 3000,
		});

		// Navigate to cart
		navigation.navigate(NAVIGATION_KEYS.CART);
	};

	if (isLoading) {
		return (
			<SafeAreaView style={styles.product} edges={['top']}>
				<View style={[GLOBAL_STYLES.container, { flex: 1 }]}>
					<Header
						title="Product Information"
						showCart={true}
						showBackButton={true}
					/>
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
			<SafeAreaView style={styles.product} edges={['top']}>
				<View style={[GLOBAL_STYLES.container, { flex: 1 }]}>
					<Header
						title="Product"
						showCart={true}
						showBackButton={true}
					/>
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
		<SafeAreaView style={styles.product} edges={['top']}>
			<View style={[GLOBAL_STYLES.container, { flex: 1 }]}>
				<Header title="Product" showCart={true} showBackButton={true} />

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
									amount >=
										getMaxAllowedQuantity(
											product.id,
											product.inStock,
										) && styles.stockButtonDisabled,
								]}
								onPress={
									amount >=
									getMaxAllowedQuantity(
										product.id,
										product.inStock,
									)
										? undefined
										: handleIncrement
								}
								activeOpacity={0.7}
							>
								<MaterialIcons
									name="add"
									size={24}
									color={COLORS.buttonText}
								/>
							</TouchableOpacity>
						</View>
					</View>
				</ScrollView>

				<View style={styles.saveButtonContainer}>
					<Button
						title="Add to Cart"
						disabled={
							amount >
							getMaxAllowedQuantity(product.id, product.inStock)
						}
						onPress={handleAddToCart}
					/>
				</View>
			</View>
		</SafeAreaView>
	);
};
