import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import OrdersIcon from 'assets/icons/orders-icon';
import ProductsIcon from 'assets/icons/products-icon';
import SettingsIcon from 'assets/icons/settings-icon';
import { OrdersScreen } from 'src/modules/orders/screens/orers.screen';
import { ProductsScreen } from 'src/modules/products/screens/products.screen';
import { SettingsScreen } from 'src/modules/settings/screens/settings.screen';
import { COLORS, FONTS } from 'src/shared/styles';

const Tab = createBottomTabNavigator();

export const TabNavigator = () => {
	return (
		<Tab.Navigator
			screenOptions={({ route }) => ({
				headerShown: false,
				tabBarActiveTintColor: COLORS.buttonBg,
				tabBarInactiveTintColor: COLORS.secondText,

				tabBarStyle: {
					backgroundColor: COLORS.white,
					height: 80,
					paddingBottom: 10,
					paddingTop: 5,
				},

				tabBarLabelStyle: {
					fontFamily: FONTS.poppinsRegular,
					fontSize: 16,
					lineHeight: 22,
				},
				tabBarIconStyle: {
					marginBottom: 6,
				},

				tabBarIcon: ({ color }) => {
					if (route.name === 'Products') {
						return <ProductsIcon fill={color} />;
					} else if (route.name === 'Orders') {
						return <OrdersIcon fill={color} />;
					} else if (route.name === 'Settings') {
						return <SettingsIcon fill={color} />;
					}
				},
			})}
		>
			<Tab.Screen
				name="Products"
				component={ProductsScreen}
				options={{
					tabBarLabel: 'Products',
				}}
			/>
			<Tab.Screen
				name="Orders"
				component={OrdersScreen}
				options={{
					tabBarLabel: 'Orders',
				}}
			/>
			<Tab.Screen
				name="Settings"
				component={SettingsScreen}
				options={{
					tabBarLabel: 'Settings',
				}}
			/>
		</Tab.Navigator>
	);
};
