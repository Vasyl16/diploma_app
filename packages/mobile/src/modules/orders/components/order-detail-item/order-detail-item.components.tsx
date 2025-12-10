import { ListRenderItem, Text, TouchableOpacity, View } from 'react-native';
import { OrderDetail, PaymentStatus } from 'src/types/order.types';
import { styles } from './order-detail-item.styles';
import BinIcon from 'assets/icons/bin-icon';

type OrderDetailItemWithRemove = OrderDetail & {
	onRemove?: (orderDetailId: string) => void;
	paymentStatus: PaymentStatus;
};

export const OrderDetailItem: ListRenderItem<OrderDetailItemWithRemove> = ({
	item,
}) => {
	const handleRemove = () => {
		if (item.onRemove) {
			item.onRemove(item.orderDetailId);
		}
	};

	const total = item.priceAtPurchase * item.quantity;

	return (
		<View style={styles.orderDetailItem}>
			<View style={styles.orderDetailItemInfo}>
				<View style={styles.orderDetailItemRow}>
					<Text style={styles.orderDetailItemProperty}>
						{item.product?.name || 'Product'}
					</Text>
				</View>
				<View style={styles.orderDetailItemRow}>
					<View style={styles.orderDetailItemPropWrapper}>
						<Text style={styles.orderDetailItemLabel}>Total: </Text>
						<Text style={styles.orderDetailItemProperty}>
							${total.toFixed(2)}
						</Text>
					</View>
					<View style={styles.orderDetailItemPropWrapper}>
						<Text style={styles.orderDetailItemLabel}>
							Amount:{' '}
						</Text>
						<Text style={styles.orderDetailItemProperty}>
							{item.quantity}
						</Text>
					</View>
				</View>
			</View>
			{item.paymentStatus !== PaymentStatus.COMPLETE && (
				<View>
					<TouchableOpacity
						style={styles.orderDetailItemButton}
						onPress={handleRemove}
						activeOpacity={0.7}
					>
						<BinIcon />
					</TouchableOpacity>
				</View>
			)}
		</View>
	);
};
