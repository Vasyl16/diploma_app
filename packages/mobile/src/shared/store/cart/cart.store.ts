import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItemType, CartState } from 'src/types/cart.types';
import { Product } from 'src/types/product.types';
import { AsyncStorageKeys } from 'src/shared/services/templat/types';

export const useCartStore = create<CartState>()(
	persist(
		(set, get) => ({
			cartItems: [],

			get totalAmount() {
				return get().cartItems.reduce(
					(sum, cartItem) => sum + cartItem.total,
					0,
				);
			},

			addToCart: (product: Product, quantity: number = 1) => {
				const { cartItems } = get();
				const existingItemIndex = cartItems.findIndex(
					(item) => item.item.id === product.id,
				);

				if (existingItemIndex >= 0) {
					// Item already exists, update quantity
					const updatedItems = [...cartItems];
					const existingItem = updatedItems[existingItemIndex];
					const newQuantity = existingItem.quantity + quantity;
					updatedItems[existingItemIndex] = {
						...existingItem,
						quantity: newQuantity,
						total: product.price * newQuantity,
					};
					set({ cartItems: updatedItems });
				} else {
					// New item, add to cart
					const newCartItem: CartItemType = {
						item: product,
						quantity,
						total: product.price * quantity,
					};
					set({ cartItems: [...cartItems, newCartItem] });
				}
			},

			removeFromCart: (productId: string) => {
				const { cartItems } = get();
				set({
					cartItems: cartItems.filter(
						(item) => item.item.id !== productId,
					),
				});
			},

			updateQuantity: (productId: string, quantity: number) => {
				if (quantity <= 0) {
					get().removeFromCart(productId);
					return;
				}

				const { cartItems } = get();
				const updatedItems = cartItems.map((item) => {
					if (item.item.id === productId) {
						return {
							...item,
							quantity,
							total: item.item.price * quantity,
						};
					}
					return item;
				});
				set({ cartItems: updatedItems });
			},

			clearCart: () => {
				set({ cartItems: [] });
			},
		}),
		{
			name: AsyncStorageKeys.CART_STORE, // key for storage
			storage: createJSONStorage(() => AsyncStorage),
		},
	),
);
