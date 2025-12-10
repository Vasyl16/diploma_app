import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import {
	useNavigation,
	useRoute,
	NavigationProp,
	RouteProp,
} from '@react-navigation/native';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { styles } from './order-details.styles';
import { GLOBAL_STYLES } from 'src/shared/styles';
import { Header } from 'src/shared/componetnts/header';
import { Button } from 'src/shared/componetnts/button/button.component';
import { OrderDetailItem } from '../components/order-detail-item/order-detail-item.components';
import { orderService } from 'src/shared/services/order.service';
import { RootStackParamList } from 'src/modules/navigation/types/navigation.type';
import { NAVIGATION_KEYS } from 'src/modules/navigation/types/navigation.type';
import { OrderDetail, PaymentStatus } from 'src/types/order.types';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import { OrderPayIcon } from 'assets/icons/order-pay-icon';
import { paymentService } from 'src/shared/services/payment.service';

type OrderDetailsScreenRouteProp = RouteProp<
	RootStackParamList,
	typeof NAVIGATION_KEYS.ORDER_DETAILS
>;

export const OrderDetailsScreen = () => {
	const navigation = useNavigation<NavigationProp<RootStackParamList>>();
	const route = useRoute<OrderDetailsScreenRouteProp>();
	const queryClient = useQueryClient();
	const { orderId } = route.params;

	const {
		data: order,
		isLoading,
		isError,
		refetch,
	} = useQuery({
		queryKey: ['order', orderId],
		queryFn: () => orderService.findOne(orderId),
	});

	const deleteOrderDetailMutation = useMutation({
		mutationFn: (orderDetailId: string) =>
			orderService.deleteOrderDetail(orderId, orderDetailId),
		onSuccess: (updatedOrder) => {
			queryClient.invalidateQueries({ queryKey: ['order', orderId] });
			queryClient.invalidateQueries({ queryKey: ['orders'] });

			// Check if order was deleted (null means it was deleted)
			if (updatedOrder === null) {
				Toast.show({
					type: 'success',
					text1: 'Order deleted',
					text2: 'The order has been deleted.',
					position: 'top',
					visibilityTime: 3000,
				});
				navigation.navigate(NAVIGATION_KEYS.PRODUCTS, {
					screen: 'Orders',
				});
			} else {
				Toast.show({
					type: 'success',
					text1: 'Item removed',
					text2: 'Item has been removed from the order.',
					position: 'top',
					visibilityTime: 3000,
				});
			}
		},
		onError: (error: any) => {
			Toast.show({
				type: 'error',
				text1: 'Failed to remove item',
				text2:
					error?.response?.data?.message ||
					'Failed to remove item. Please try again.',
				position: 'top',
				visibilityTime: 4000,
			});
		},
	});

	const handleRemoveItem = useCallback(
		(orderDetailId: string) => {
			deleteOrderDetailMutation.mutate(orderDetailId);
		},
		[deleteOrderDetailMutation],
	);

	const paymentMutation = useMutation({
		mutationFn: () => paymentService.createPayment(orderId),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['order', orderId] });
			queryClient.invalidateQueries({ queryKey: ['orders'] });
			navigation.navigate(NAVIGATION_KEYS.PAYMENT_SUCCESSFUL);
		},
		onError: (error: any) => {
			Toast.show({
				type: 'error',
				text1: 'Payment failed',
				text2:
					error?.response?.data?.message ||
					'Payment could not be processed. Please try again.',
				position: 'top',
				visibilityTime: 4000,
			});
		},
	});

	const handlePay = useCallback(() => {
		paymentMutation.mutate();
	}, [paymentMutation]);

	useFocusEffect(
		useCallback(() => {
			refetch();
		}, [refetch]),
	);

	const keyExtractor = (item: OrderDetail) => item.orderDetailId;

	const renderItem = ({ item }: { item: OrderDetail }) => {
		const itemWithRemoveAndStatus: OrderDetail & {
			onRemove?: (orderDetailId: string) => void;
			paymentStatus: PaymentStatus;
		} = {
			...item,
			onRemove: handleRemoveItem,
			paymentStatus: order?.paymentStatus || PaymentStatus.PENDING,
		};
		return (
			<OrderDetailItem
				item={itemWithRemoveAndStatus}
				index={0}
				separators={{
					highlight: () => {},
					unhighlight: () => {},
					updateProps: () => {},
				}}
			/>
		);
	};

	if (isLoading) {
		return (
			<SafeAreaView style={styles.orderDetails} edges={['top']}>
				<View style={[GLOBAL_STYLES.container, { flex: 1 }]}>
					<Header title="Order details" showBackButton={true} />
					<View style={styles.loadingContainer}>
						<Text style={styles.loadingText}>Loading order...</Text>
					</View>
				</View>
			</SafeAreaView>
		);
	}

	if (isError || !order) {
		return (
			<SafeAreaView style={styles.orderDetails} edges={['top']}>
				<View style={[GLOBAL_STYLES.container, { flex: 1 }]}>
					<Header title="Order details" showBackButton={true} />
					<View style={styles.emptyContainer}>
						<Text style={styles.errorText}>
							Error loading order. Please try again.
						</Text>
					</View>
				</View>
			</SafeAreaView>
		);
	}

	const orderDetails = order.orderDetails || [];

	return (
		<SafeAreaView style={styles.orderDetails} edges={['top']}>
			<View style={[GLOBAL_STYLES.container, { flex: 1 }]}>
				<Header title="Order details" showBackButton={true} />

				<Text style={styles.totalAmountValue}>
					Total amount: ${order.totalAmount.toFixed(2)}
				</Text>

				<FlatList
					data={orderDetails}
					renderItem={renderItem}
					keyExtractor={keyExtractor}
					showsVerticalScrollIndicator={false}
					contentContainerStyle={styles.orderDetailsListContent}
					ListEmptyComponent={() => (
						<View style={styles.emptyContainer}>
							<Text style={styles.emptyText}>
								No items in this order
							</Text>
						</View>
					)}
				/>

				{orderDetails.length > 0 &&
					order.paymentStatus !== PaymentStatus.COMPLETE && (
						<View style={styles.payButtonContainer}>
							<Button
								icon={<OrderPayIcon />}
								title="Pay"
								onPress={handlePay}
								loading={paymentMutation.isPending}
								disabled={paymentMutation.isPending}
							/>
						</View>
					)}
			</View>
			<Toast />
		</SafeAreaView>
	);
};
