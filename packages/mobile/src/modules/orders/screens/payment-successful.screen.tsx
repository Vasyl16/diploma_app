import { Text, View } from 'react-native';
import styles from './payment-successful.styles';

import { NavigationProp, useNavigation } from '@react-navigation/native';
import {
	NAVIGATION_KEYS,
	RootStackParamList,
} from 'src/modules/navigation/types';
import SuccessVerifyLogo from 'assets/icons/success-verify';
import { Button } from 'src/shared/componetnts/button/button.component';
import { CheckIcon } from 'assets/icons/check-icon';

const PaymentSuccessfulScreen = () => {
	const navigation = useNavigation<NavigationProp<RootStackParamList>>();

	const HandleNavOrders = () => {
		navigation.navigate(NAVIGATION_KEYS.PRODUCTS, {
			screen: 'Orders',
		});
	};

	return (
		<View style={styles.container}>
			<View style={styles.wrapper}>
				<SuccessVerifyLogo />
				<Text style={styles.text}>Payment successful!</Text>
			</View>
			<Button
				title="View Orders"
				disabled={false}
				icon={<CheckIcon />}
				onPress={HandleNavOrders}
			></Button>
		</View>
	);
};

export default PaymentSuccessfulScreen;
