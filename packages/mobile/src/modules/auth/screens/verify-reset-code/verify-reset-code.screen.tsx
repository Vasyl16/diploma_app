import {
	Text,
	TextInput,
	TouchableOpacity,
	ScrollView,
	View,
} from 'react-native';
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
import { styles } from './verify-reset-code.styles';
import { Button } from 'src/shared/componetnts/button/button.component';
import CodeInput from 'src/shared/componetnts/code-input/code-input';
import { authServise } from 'src/shared/services/auth.service';
import { VerifyPasswordResetBody } from 'src/types/auth.types';
import LeftArrowIcon from 'assets/icons/left-arrow-icon';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GLOBAL_STYLES } from 'src/shared/styles';

export const VerifyResetCodeScreen = () => {
	const inputRef = useRef<TextInput>(null);
	const [code, setCode] = useState<string>('');

	const navigation = useNavigation<NavigationProp<RootStackParamList>>();

	const handleChangeText = (text: string) => {
		setCode(text);
	};

	const route =
		useRoute<
			RouteProp<RootStackParamList, NAVIGATION_KEYS.VERIFY_RESET_CODE>
		>();

	const { email } = route.params;

	const mutation = useMutation({
		mutationFn: (body: VerifyPasswordResetBody) =>
			authServise.verifyPasswordReset(body),
		onError: (error: ServerError) => {
			Toast.show({
				type: 'error',
				text1: error?.response?.data?.message || 'Invalid reset code',
				position: 'top',
				visibilityTime: 4000,
			});
		},
		onSuccess: (_, body) => {
			navigation.navigate(NAVIGATION_KEYS.RESET_PASSWORD, {
				email: body.email,
				code: body.code,
			});
		},
	});

	const handleSubmitCode = async (data: string) => {
		if (data.length < 4) {
			return;
		}

		const codeNumber = parseInt(data);
		mutation.mutate({ email, code: codeNumber });
	};

	const handleGoBack = () => {
		if (navigation.canGoBack()) {
			navigation.goBack();
		}
	};

	return (
		<SafeAreaView>
			<ScrollView
				contentContainerStyle={GLOBAL_STYLES.container}
				showsVerticalScrollIndicator={false}
			>
				<TouchableOpacity
					style={styles.backButton}
					onPress={handleGoBack}
					activeOpacity={0.7}
				>
					<LeftArrowIcon />
				</TouchableOpacity>
				<TouchableOpacity
					onPress={() => {
						inputRef.current?.focus();
					}}
					style={styles.container}
				>
					<View>
						<Text style={styles.title}>Password Reset Code</Text>
						<Text style={styles.text}>
							Please type the reset code from your email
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
						title="Verify Code"
						disabled={code.length !== 4 || mutation.isPending}
						onPress={() => handleSubmitCode(code)}
					></Button>
				</TouchableOpacity>
			</ScrollView>
		</SafeAreaView>
	);
};
