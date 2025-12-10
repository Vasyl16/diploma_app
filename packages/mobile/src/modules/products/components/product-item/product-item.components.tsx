import { ListRenderItem, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '@react-navigation/native';
import { Product } from 'src/types/product.types';
import { styles } from './product-item.styles';
import { RootStackParamList } from 'src/modules/navigation/types/navigation.type';
import { NAVIGATION_KEYS } from 'src/modules/navigation/types/navigation.type';

export const ProductItem: ListRenderItem<Product> = ({ item }) => {
	const navigation = useNavigation<NavigationProp<RootStackParamList>>();

	const handlePress = () => {
		navigation.navigate(NAVIGATION_KEYS.PRODUCT_DETAIL, {
			productId: item.id,
		});
	};

	return (
		<TouchableOpacity
			style={styles.productItem}
			onPress={handlePress}
			activeOpacity={0.7}
		>
			<View style={styles.productItemRow}>
				<Text style={styles.productProperty}>{item.name}</Text>
				<View style={styles.productItemPropWrapper}>
					<Text style={styles.productLabel}>Price:</Text>
					<Text style={styles.productProperty}>${item.price}</Text>
				</View>
			</View>
			<View>
				<View style={styles.productItemPropWrapper}>
					<Text style={styles.productLabel}>Category:</Text>
					<Text style={styles.productProperty}>{item.category}</Text>
				</View>
			</View>
		</TouchableOpacity>
	);
};
