import { Product } from './product.types';

export type CartItemType = {
	item: Product;
	quantity: number;
	total: number; // price * quantity
};

export type CartState = {
	cartItems: CartItemType[];
	totalAmount: number;
	addToCart: (product: Product, quantity?: number) => void;
	removeFromCart: (productId: string) => void;
	updateQuantity: (productId: string, quantity: number) => void;
	clearCart: () => void;
};
