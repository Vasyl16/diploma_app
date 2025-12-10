import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useRef, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import {
	NavigationProp,
	RouteProp,
	useNavigation,
	useRoute,
} from '@react-navigation/native';
import {
	NAVIGATION_KEYS,
	RootStackParamList,
} from 'src/modules/navigation/types';
import Toast from 'react-native-toast-message';
import { ServerError } from 'src/types/error.types';
import { styles } from './verify.styles';
import { Button } from 'src/shared/componetnts/button/button.component';
import CodeInput from 'src/shared/componetnts/code-input/code-input';
import { VerificationBody } from 'src/types/auth.types';
import { authServise } from 'src/shared/services/auth.service';

export const VerifyScreen = () => {
	const inputRef = useRef<TextInput>(null);
	const [code, setCode] = useState<string>('');

	const navigation = useNavigation<NavigationProp<RootStackParamList>>();

	const handleChangeText = (text: string) => {
		setCode(text);
	};

	const route =
		useRoute<RouteProp<RootStackParamList, NAVIGATION_KEYS.VERIFY>>();

	const { email } = route.params;

	const mutation = useMutation({
		mutationFn: (data: VerificationBody) => authServise.checkVerify(data),
		onError: (error: ServerError) => {
			Toast.show({
				type: 'error',
				text1: error?.response?.data?.message || 'Something went wrong',
				position: 'top',
				visibilityTime: 4000,
			});
		},
		onSuccess: () => {
			navigation.navigate(NAVIGATION_KEYS.VERIFY_SCREEN);
		},
	});

	const handleSubmitCode = async (data: string) => {
		if (data.length < 4) {
			return;
		}

		const formattedData: VerificationBody = {
			verification: parseInt(data),
			email,
		};

		mutation.mutate(formattedData);
	};

	return (
		<>
			<TouchableOpacity
				onPress={() => {
					inputRef.current?.focus();
				}}
				style={styles.container}
			>
				<View>
					<Text style={styles.title}>Email Verification</Text>
					<Text style={styles.text}>
						Please type the code from the email
					</Text>
					<View style={styles.wrapper}>
						<CodeInput text={code[0]}></CodeInput>
						<CodeInput text={code[1]}></CodeInput>
						<CodeInput text={code[2]}></CodeInput>
						<CodeInput text={code[3]}></CodeInput>
					</View>

					<TextInput
						ref={inputRef}
						value={code}
						onChangeText={handleChangeText}
						keyboardType="number-pad"
						maxLength={4}
						style={styles.hiddenInput}
						autoFocus
					/>
				</View>
				<Button
					title="Submit"
					disabled={code.length !== 4 || mutation.isPending}
					onPress={() => handleSubmitCode(code)}
				></Button>
			</TouchableOpacity>
		</>
	);
};
