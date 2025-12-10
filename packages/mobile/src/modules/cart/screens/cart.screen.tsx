import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { useMutation } from '@tanstack/react-query';
import { styles } from './cart.styles';
import { GLOBAL_STYLES } from 'src/shared/styles';
import { Header } from 'src/shared/componetnts/header';
import { Button } from 'src/shared/componetnts/button/button.component';
import { CartItem } from '../components/cart-item/cart-item.components';
import { useCartStore } from 'src/shared/store/cart/cart.store';
import { orderService } from 'src/shared/services/order.service';
import { CreateOrderDto } from 'src/types/order.types';
import { RootStackParamList } from 'src/modules/navigation/types/navigation.type';
import { NAVIGATION_KEYS } from 'src/modules/navigation/types/navigation.type';
import { CartItemType } from 'src/types/cart.types';

export const CartScreen = () => {
	const navigation = useNavigation<NavigationProp<RootStackParamList>>();
	const cartItems = useCartStore((state) => state.cartItems);
	const totalAmount = useCartStore((state) => state.totalAmount);
	const clearCart = useCartStore((state) => state.clearCart);

	const keyExtractor = (item: CartItemType) => item.item.id;

	const createOrderMutation = useMutation({
		mutationFn: (data: CreateOrderDto) => orderService.create(data),
		onSuccess: () => {
			clearCart();
			Toast.show({
				type: 'success',
				text1: 'Order created',
				text2: 'Your order has been created successfully.',
				position: 'top',
				visibilityTime: 3000,
			});
			// Navigate to Products (Tab Navigator) and switch to Orders tab
			navigation.navigate(NAVIGATION_KEYS.PRODUCTS, { screen: 'Orders' });
		},
		onError: (error: any) => {
			Toast.show({
				type: 'error',
				text1: 'Order creation failed',
				text2:
					error?.response?.data?.message ||
					'Failed to create order. Please try again.',
				position: 'top',
				visibilityTime: 4000,
			});
		},
	});

	const handleCreateOrder = () => {
		if (cartItems.length === 0) {
			Toast.show({
				type: 'error',
				text1: 'Cart is empty',
				text2: 'Please add items to your cart before creating an order.',
				position: 'top',
				visibilityTime: 3000,
			});
			return;
		}

		const orderDetails = cartItems.map((item) => ({
			productId: item.item.id,
			quantity: item.quantity,
		}));

		const createOrderDto: CreateOrderDto = {
			orderDetails,
		};

		createOrderMutation.mutate(createOrderDto);
	};

	return (
		<SafeAreaView style={styles.cart} edges={['top']}>
			<View style={[GLOBAL_STYLES.container, { flex: 1 }]}>
				<Header title="Cart" showBackButton={true} />

				<Text style={styles.totalAmountValue}>
					Total amount: ${totalAmount.toFixed(2)}
				</Text>

				<FlatList
					data={cartItems}
					renderItem={(props) => (
						<CartItem
							item={props.item}
							index={props.index}
							separators={props.separators}
						/>
					)}
					keyExtractor={keyExtractor}
					showsVerticalScrollIndicator={false}
					contentContainerStyle={styles.cartListContent}
					ListEmptyComponent={() => (
						<View style={styles.emptyContainer}>
							<Text style={styles.emptyText}>
								Your cart is empty
							</Text>
						</View>
					)}
				/>

				{cartItems.length > 0 && (
					<View style={styles.createOrderButtonContainer}>
						<Button
							title="Create Order"
							onPress={handleCreateOrder}
							loading={createOrderMutation.isPending}
							disabled={createOrderMutation.isPending}
						/>
					</View>
				)}
			</View>
			<Toast />
		</SafeAreaView>
	);
};
