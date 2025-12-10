import {
	FlatList,
	Text,
	View,
	ActivityIndicator,
	RefreshControl,
	TouchableOpacity,
	ListRenderItemInfo,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useQuery } from '@tanstack/react-query';
import { useCallback, useMemo, useRef, useState, memo } from 'react';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { Header } from 'src/shared/componetnts/header';
import { GLOBAL_STYLES } from 'src/shared/styles';
import { styles } from './orders.styles';
import { orderService } from 'src/shared/services/order.service';
import { OrderItem } from '../components/order-item/order-item.components';
import {
	Order,
	PaymentStatus,
	DeliveryStatus,
	SortOrder,
	OrdersQueryParams,
} from 'src/types/order.types';
import { CheckIcon } from 'assets/icons/check-icon';
import { CheckSheetIcon } from 'assets/icons/check-sheet-icon';

const paymentStatuses = [
	undefined,
	PaymentStatus.PENDING,
	PaymentStatus.COMPLETE,
	PaymentStatus.FAILED,
];

const deliveryStatuses = [
	undefined,
	DeliveryStatus.PENDING,
	DeliveryStatus.IN_TRANSIT,
	DeliveryStatus.DELIVERED,
];

// Memoized FlatList component that only re-renders when data changes
const OrdersList = memo<{
	orders: Order[] | undefined;
	isRefetching: boolean;
	refetch: () => void;
	keyExtractor: (item: Order) => string;
}>(({ orders, isRefetching, refetch, keyExtractor }) => {
	const refreshControl = useMemo(
		() => <RefreshControl refreshing={isRefetching} onRefresh={refetch} />,
		[isRefetching, refetch],
	);

	const listEmptyComponent = useMemo(
		() => (
			<View style={styles.emptyContainer}>
				<Text style={styles.emptyText}>No orders found</Text>
			</View>
		),
		[],
	);

	const renderItem = useCallback(
		(props: ListRenderItemInfo<Order>) => <OrderItem {...props} />,
		[],
	);

	return (
		<FlatList
			data={orders || []}
			renderItem={renderItem}
			keyExtractor={keyExtractor}
			showsVerticalScrollIndicator={false}
			contentContainerStyle={styles.ordersListContent}
			refreshControl={refreshControl}
			ListEmptyComponent={listEmptyComponent}
		/>
	);
});

OrdersList.displayName = 'OrdersList';

export const OrdersScreen = () => {
	const paymentBottomSheetRef = useRef<BottomSheet>(null);
	const deliveryBottomSheetRef = useRef<BottomSheet>(null);

	const [isOpenPayment, setIsOpenPayment] = useState(false);
	const [isOpenDelivery, setIsOpenDelivery] = useState(false);

	const [sortOrder, setSortOrder] = useState<SortOrder>(SortOrder.DESC);
	const [selectedPaymentStatus, setSelectedPaymentStatus] = useState<
		PaymentStatus | undefined
	>(undefined);
	const [selectedDeliveryStatus, setSelectedDeliveryStatus] = useState<
		DeliveryStatus | undefined
	>(undefined);

	const snapPoints = useMemo(() => ['30%'], []);

	// Query params
	const queryParams: OrdersQueryParams = useMemo(() => {
		const params: OrdersQueryParams = {};
		if (selectedPaymentStatus) params.paymentStatus = selectedPaymentStatus;
		if (selectedDeliveryStatus)
			params.deliveryStatus = selectedDeliveryStatus;
		if (sortOrder) params.sortBy = sortOrder;
		return params;
	}, [selectedPaymentStatus, selectedDeliveryStatus, sortOrder]);

	const {
		data: orders,
		isLoading,
		isError,
		refetch,
		isRefetching,
	} = useQuery({
		queryKey: ['orders', queryParams],
		queryFn: () => orderService.findAll(queryParams),
	});

	const keyExtractor = useCallback((item: Order) => item.orderId, []);

	const handleOpenPayment = useCallback(() => {
		deliveryBottomSheetRef.current?.close();
		setIsOpenDelivery(false);
		paymentBottomSheetRef.current?.expand();
		setIsOpenPayment(true);
	}, []);

	const handleClosePayment = useCallback(() => {
		paymentBottomSheetRef.current?.close();
		setIsOpenPayment(false);
	}, []);

	const handleOpenDelivery = useCallback(() => {
		paymentBottomSheetRef.current?.close();
		setIsOpenPayment(false);
		deliveryBottomSheetRef.current?.expand();
		setIsOpenDelivery(true);
	}, []);

	const handleCloseDelivery = useCallback(() => {
		deliveryBottomSheetRef.current?.close();
		setIsOpenDelivery(false);
	}, []);

	const handleSelectPaymentStatus = useCallback(
		(status: PaymentStatus | undefined) => {
			setSelectedPaymentStatus(status);
		},
		[],
	);

	const handleSelectDeliveryStatus = useCallback(
		(status: DeliveryStatus | undefined) => {
			setSelectedDeliveryStatus(status);
		},
		[],
	);

	const toggleSortOrder = useCallback(() => {
		setSortOrder((prev) =>
			prev === SortOrder.ASC ? SortOrder.DESC : SortOrder.ASC,
		);
	}, []);

	// Memoize loading/error components to prevent re-renders
	const loadingComponent = useMemo(
		() => (
			<View style={styles.loadingContainer}>
				<ActivityIndicator size="large" />
				<Text style={styles.loadingText}>Loading orders...</Text>
			</View>
		),
		[],
	);

	const errorComponent = useMemo(
		() => (
			<View style={styles.emptyContainer}>
				<Text style={styles.errorText}>
					Error loading orders. Please try again.
				</Text>
			</View>
		),
		[],
	);

	return (
		<GestureHandlerRootView style={styles.gestureHandlerRoot}>
			<SafeAreaView style={styles.orders} edges={['top']}>
				<View style={[GLOBAL_STYLES.container, { flex: 1 }]}>
					<Header title="Orders" />
					<Text style={styles.filterTitle}>Filter by</Text>

					{/* Filter and Sort Buttons */}
					<View style={styles.filterContainer}>
						<View style={styles.filterButtonWrapper}>
							<TouchableOpacity
								style={styles.filterButton}
								onPress={
									isOpenPayment
										? handleClosePayment
										: handleOpenPayment
								}
							>
								<Text style={styles.filterButtonText}>
									Payment:
								</Text>
							</TouchableOpacity>
							<Text style={styles.selectedText}>
								{selectedPaymentStatus || 'All'}
							</Text>
						</View>

						<View style={styles.filterButtonWrapper}>
							<TouchableOpacity
								style={styles.filterButton}
								onPress={
									isOpenDelivery
										? handleCloseDelivery
										: handleOpenDelivery
								}
							>
								<Text style={styles.filterButtonText}>
									Delivery:
								</Text>
							</TouchableOpacity>
							<Text style={styles.selectedText}>
								{selectedDeliveryStatus || 'All'}
							</Text>
						</View>

						<View style={styles.filterButtonWrapper}>
							<TouchableOpacity
								style={styles.filterButton}
								onPress={toggleSortOrder}
							>
								<Text style={styles.filterButtonText}>
									Date:
								</Text>
							</TouchableOpacity>
							<Text style={styles.selectedText}>
								{sortOrder === SortOrder.ASC
									? 'ASC > Desc'
									: 'Desc > Asc'}
							</Text>
						</View>
					</View>

					{isLoading ? (
						loadingComponent
					) : isError ? (
						errorComponent
					) : (
						<OrdersList
							orders={orders}
							isRefetching={isRefetching}
							refetch={refetch}
							keyExtractor={keyExtractor}
						/>
					)}
				</View>

				{/* Payment Status Bottom Sheet */}
				<BottomSheet
					ref={paymentBottomSheetRef}
					index={-1}
					snapPoints={snapPoints}
					enablePanDownToClose
					onClose={handleClosePayment}
				>
					<BottomSheetView style={styles.bottomSheetContent}>
						<Text style={styles.bottomSheetTitle}>
							Payment Status
						</Text>
						<FlatList
							data={paymentStatuses}
							renderItem={({ item }) => (
								<TouchableOpacity
									style={styles.bottomSheetOption}
									onPress={() =>
										handleSelectPaymentStatus(item)
									}
								>
									<Text
										style={
											selectedPaymentStatus === item
												? styles.bottomSheetOptionTextSelected
												: styles.bottomSheetOptionText
										}
									>
										{item || 'All'}
									</Text>
									{selectedPaymentStatus === item && (
										<CheckSheetIcon />
									)}
								</TouchableOpacity>
							)}
							keyExtractor={(item, index) =>
								item || `all-${index}`
							}
						/>
					</BottomSheetView>
				</BottomSheet>

				{/* Delivery Status Bottom Sheet */}
				<BottomSheet
					ref={deliveryBottomSheetRef}
					index={-1}
					snapPoints={snapPoints}
					enablePanDownToClose
					onClose={handleCloseDelivery}
				>
					<BottomSheetView style={styles.bottomSheetContent}>
						<Text style={styles.bottomSheetTitle}>
							Delivery Status
						</Text>
						<FlatList
							data={deliveryStatuses}
							renderItem={({ item }) => (
								<TouchableOpacity
									style={styles.bottomSheetOption}
									onPress={() =>
										handleSelectDeliveryStatus(item)
									}
								>
									<Text
										style={
											selectedDeliveryStatus === item
												? styles.bottomSheetOptionTextSelected
												: styles.bottomSheetOptionText
										}
									>
										{item || 'All'}
									</Text>
									{selectedDeliveryStatus === item && (
										<CheckSheetIcon />
									)}
								</TouchableOpacity>
							)}
							keyExtractor={(item, index) =>
								item || `all-${index}`
							}
						/>
					</BottomSheetView>
				</BottomSheet>
			</SafeAreaView>
		</GestureHandlerRootView>
	);
};
