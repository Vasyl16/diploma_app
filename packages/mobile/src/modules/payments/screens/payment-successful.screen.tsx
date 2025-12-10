import { Text, View } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { Button } from 'src/shared/componetnts/button/button.component';
import { styles } from './payment-successful.styles';
import { RootStackParamList } from 'src/modules/navigation/types/navigation.type';
import { NAVIGATION_KEYS } from 'src/modules/navigation/types/navigation.type';
import SuccessVerifyLogo from 'assets/icons/success-verify';
import { CheckIcon } from 'assets/icons/check-icon';

export const PaymentSuccessfulScreen = () => {
	const navigation = useNavigation<NavigationProp<RootStackParamList>>();

	const handleOk = () => {
		navigation.navigate(NAVIGATION_KEYS.PRODUCTS);
	};

	return (
		<View style={styles.container}>
			<View style={styles.wrapper}>
				<SuccessVerifyLogo />
				<Text style={styles.text}>Payment successful!</Text>
			</View>
			<Button
				title="OK"
				icon={<CheckIcon />}
				disabled={false}
				onPress={handleOk}
			/>
		</View>
	);
};
