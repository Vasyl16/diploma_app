import { Text, View } from 'react-native';
import styles from './success-verify.styles';

import { NavigationProp, useNavigation } from '@react-navigation/native';
import {
	NAVIGATION_KEYS,
	RootStackParamList,
} from 'src/modules/navigation/types';
import SuccessVerifyLogo from 'assets/icons/success-verify';
import { Button } from 'src/shared/componetnts/button/button.component';

const SuccessVerifyScreen = () => {
	const navigation = useNavigation<NavigationProp<RootStackParamList>>();

	const HandleNavLogin = () => {
		navigation.navigate(NAVIGATION_KEYS.LOGIN);
	};

	return (
		<View style={styles.container}>
			<View style={styles.wrapper}>
				<SuccessVerifyLogo />
				<Text style={styles.text}>
					Account successfully registered!
				</Text>
			</View>
			<Button
				title="Sign In"
				disabled={false}
				onPress={HandleNavLogin}
			></Button>
		</View>
	);
};

export default SuccessVerifyScreen;
