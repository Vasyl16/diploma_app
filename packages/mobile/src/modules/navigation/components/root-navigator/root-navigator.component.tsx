import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { NavContainer } from '../nav-container/nav-container.component';
import {
	NAVIGATION_KEYS,
	RootStackParamList,
} from '../../types/navigation.type';
import { SCREEN_OPTIONS } from '../../constants';
import { LogInScreen } from 'src/modules/auth/screens/login/login.screen';
import { VerifyScreen } from 'src/modules/auth/screens/verify/verify.screen';
import SuccessVerifyScreen from 'src/modules/auth/screens/success-verify/success-verify.screen';
import { useAuthStore } from 'src/shared/store/auth/auth.store';
import { SignUpScreen } from 'src/modules/auth/screens/sign-up/sign-up.screen';
import { ForgotPasswordScreen } from 'src/modules/auth/screens/forgot-password/forgot-password.screen';
import { VerifyResetCodeScreen } from 'src/modules/auth/screens/verify-reset-code/verify-reset-code.screen';
import { ResetPasswordScreen } from 'src/modules/auth/screens/reset-password/reset-password.screen';
import { TabNavigator } from '../home-navigator/home-navigator';
import { ProductFullScreen } from 'src/modules/products-full/screens/product-full.screen';
import { CartScreen } from 'src/modules/cart/screens/cart.screen';
import { CartItemEditScreen } from 'src/modules/cart/screens/cart-item-edit.screen';
import { OrderDetailsScreen } from 'src/modules/orders/screens/order-details.screen';
import PaymentSuccessfulScreen from 'src/modules/orders/screens/payment-successful.screen';
import { PersonalInfoScreen } from 'src/modules/personal-info/screens/personal-info.screen';
import { ChangePasswordScreen } from 'src/modules/change-password/screens/change-password.screen';
import { FAQScreen } from 'src/modules/faq/screens/faq.screen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
	const user = useAuthStore((state) => state.user);
	const isLoggedIn = Boolean(user);

	return (
		<NavContainer>
			<Stack.Navigator
				initialRouteName={
					isLoggedIn
						? NAVIGATION_KEYS.PRODUCTS
						: NAVIGATION_KEYS.LOGIN
				}
			>
				{!isLoggedIn ? (
					<>
						<Stack.Screen
							name={NAVIGATION_KEYS.LOGIN}
							component={LogInScreen}
							options={SCREEN_OPTIONS}
						/>
						<Stack.Screen
							name={NAVIGATION_KEYS.SIGN_UP}
							component={SignUpScreen}
							options={SCREEN_OPTIONS}
						/>
						<Stack.Screen
							name={NAVIGATION_KEYS.VERIFY}
							component={VerifyScreen}
							options={SCREEN_OPTIONS}
						/>

						<Stack.Screen
							name={NAVIGATION_KEYS.VERIFY_SCREEN}
							component={SuccessVerifyScreen}
							options={SCREEN_OPTIONS}
						/>
						<Stack.Screen
							name={NAVIGATION_KEYS.FORGOT_PASSWORD}
							component={ForgotPasswordScreen}
							options={SCREEN_OPTIONS}
						/>
						<Stack.Screen
							name={NAVIGATION_KEYS.VERIFY_RESET_CODE}
							component={VerifyResetCodeScreen}
							options={SCREEN_OPTIONS}
						/>
						<Stack.Screen
							name={NAVIGATION_KEYS.RESET_PASSWORD}
							component={ResetPasswordScreen}
							options={SCREEN_OPTIONS}
						/>
					</>
				) : (
					<>
						<Stack.Screen
							name={NAVIGATION_KEYS.PRODUCTS}
							component={TabNavigator}
							options={SCREEN_OPTIONS}
						/>
						<Stack.Screen
							name={NAVIGATION_KEYS.PRODUCT_DETAIL}
							component={ProductFullScreen}
							options={SCREEN_OPTIONS}
						/>
						<Stack.Screen
							name={NAVIGATION_KEYS.CART}
							component={CartScreen}
							options={SCREEN_OPTIONS}
						/>
						<Stack.Screen
							name={NAVIGATION_KEYS.CART_ITEM_EDIT}
							component={CartItemEditScreen}
							options={SCREEN_OPTIONS}
						/>
						<Stack.Screen
							name={NAVIGATION_KEYS.ORDER_DETAILS}
							component={OrderDetailsScreen}
							options={SCREEN_OPTIONS}
						/>
						<Stack.Screen
							name={NAVIGATION_KEYS.PAYMENT_SUCCESSFUL}
							component={PaymentSuccessfulScreen}
							options={SCREEN_OPTIONS}
						/>
						<Stack.Screen
							name={NAVIGATION_KEYS.PERSONAL_INFO}
							component={PersonalInfoScreen}
							options={SCREEN_OPTIONS}
						/>
						<Stack.Screen
							name={NAVIGATION_KEYS.CHANGE_PASSWORD}
							component={ChangePasswordScreen}
							options={SCREEN_OPTIONS}
						/>

						<Stack.Screen
							name={NAVIGATION_KEYS.FAQ}
							component={FAQScreen}
							options={SCREEN_OPTIONS}
						/>
					</>
				)}
			</Stack.Navigator>
		</NavContainer>
	);
};
