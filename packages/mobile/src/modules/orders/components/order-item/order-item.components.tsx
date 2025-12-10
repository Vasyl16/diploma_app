import { ListRenderItem, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '@react-navigation/native';
import { Order } from 'src/types/order.types';
import { styles } from './order-item.styles';
import { formatDate } from 'src/shared/helpers/date.helper';
import { RootStackParamList } from 'src/modules/navigation/types/navigation.type';
import { NAVIGATION_KEYS } from 'src/modules/navigation/types/navigation.type';

export const OrderItem: ListRenderItem<Order> = ({ item }) => {
	const navigation = useNavigation<NavigationProp<RootStackParamList>>();

	const handlePress = () => {
		navigation.navigate(NAVIGATION_KEYS.ORDER_DETAILS, {
			orderId: item.orderId,
		});
	};

	return (
		<TouchableOpacity
			style={styles.orderItem}
			onPress={handlePress}
			activeOpacity={0.7}
		>
			<Text style={styles.orderItemText}>
				<Text style={styles.orderLabel}>Date: </Text>
				{formatDate(item.createdAt)}
			</Text>
			<Text style={styles.orderItemText}>
				<Text style={styles.orderLabel}>ID: </Text>
				{item.orderId}
			</Text>
			<Text style={styles.orderItemText}>
				<Text style={styles.orderLabel}>Payment Status: </Text>
				{item.paymentStatus}
			</Text>
			<Text style={styles.orderItemText}>
				<Text style={styles.orderLabel}>Delivery Status: </Text>
				{item.deliveryStatus}
			</Text>
			<Text style={styles.orderItemText}>
				<Text style={styles.orderLabel}>Total: </Text>$
				{item.totalAmount.toFixed(2)}
			</Text>
		</TouchableOpacity>
	);
};
