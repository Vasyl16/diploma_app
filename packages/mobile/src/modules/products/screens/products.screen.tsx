import {
	FlatList,
	Text,
	TouchableOpacity,
	View,
	ActivityIndicator,
	RefreshControl,
	LayoutChangeEvent,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './product.styles';
import { GLOBAL_STYLES } from 'src/shared/styles';
import { SearchInput } from 'src/shared/componetnts/searchInput/searchInput.components';
import { Header } from 'src/shared/componetnts/header';
import { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { productService } from 'src/shared/services/product.service';
import { Product, PriceSortOrder } from 'src/types/product.types';
import { useDebounce } from 'use-debounce';
import { ProductItem } from '../components/product-item/product-item.components';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from 'src/shared/styles';

export const ProductsScreen = () => {
	const [searchProduct, setSearchProduct] = useState('');
	const [priceSort, setPriceSort] = useState<PriceSortOrder | undefined>(
		undefined,
	);

	const [debouncedSearch] = useDebounce(searchProduct, 500);

	const PAGE_LIMIT = 10;

	const handleInputChange = (value: string) => {
		setSearchProduct(value);
	};

	const handleSortAsc = useCallback(() => {
		setPriceSort(PriceSortOrder.ASC);
	}, []);

	const handleSortDesc = useCallback(() => {
		setPriceSort(PriceSortOrder.DESC);
	}, []);

	const handleResetSort = useCallback(() => {
		setPriceSort(undefined);
	}, []);

	const queryParams = useMemo(
		() => ({
			...(debouncedSearch && { name: debouncedSearch }),
			...(priceSort && { priceSort }),
			limit: PAGE_LIMIT,
		}),
		[debouncedSearch, priceSort],
	);

	const {
		data,
		isLoading,
		isError,
		refetch,
		isRefetching,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
	} = useInfiniteQuery({
		queryKey: ['products', queryParams],
		queryFn: ({ pageParam = 1 }) =>
			productService.findAll({ ...queryParams, page: pageParam }),
		getNextPageParam: (lastPage, allPages) => {
			if (lastPage.data.length < PAGE_LIMIT) {
				return undefined;
			}
			if (allPages.length < lastPage.totalPages) {
				return allPages.length + 1;
			}
			return undefined;
		},
		initialPageParam: 1,
	});

	const productsList = useMemo(
		() => data?.pages.flatMap((page) => page.data) ?? [],
		[data],
	);

	const handleEndReached = useCallback(() => {
		if (hasNextPage && !isFetchingNextPage) {
			fetchNextPage();
		}
	}, [hasNextPage, isFetchingNextPage, fetchNextPage]);

	const handleRefresh = useCallback(() => {
		refetch();
	}, [refetch]);

	const keyExtractor = (item: Product) => {
		return item.id;
	};

	const ListEmptyComponent = () => {
		if (isLoading) {
			return (
				<View style={styles.emptyContainer}>
					<ActivityIndicator size="large" />
					<Text style={styles.emptyText}>Loading products...</Text>
				</View>
			);
		}

		if (isError) {
			return (
				<View style={styles.emptyContainer}>
					<Text style={styles.errorText}>
						Error loading products. Please try again.
					</Text>
				</View>
			);
		}

		return (
			<View style={styles.emptyContainer}>
				<Text style={styles.emptyText}>No products found</Text>
			</View>
		);
	};

	const ListFooterComponent = () => {
		if (isFetchingNextPage) {
			return (
				<View style={styles.footerContainer}>
					<ActivityIndicator size="small" />
					<Text style={styles.footerText}>Loading more...</Text>
				</View>
			);
		}

		if (!hasNextPage && productsList.length > 0) {
			return (
				<View style={styles.footerContainer}>
					<Text style={styles.footerText}>End of list</Text>
				</View>
			);
		}

		return null;
	};

	return (
		<SafeAreaView style={styles.product} edges={['top']}>
			<View style={[GLOBAL_STYLES.container, { flex: 1 }]}>
				<Header title="Products" showCart={true} />

				<SearchInput
					extraInputContainerStyles={{
						marginTop: 23,
					}}
					value={searchProduct}
					onChange={handleInputChange}
					placeholder="Enter product name"
				/>

				<View style={styles.sortButtonsContainer}>
					<TouchableOpacity
						style={[
							styles.sortButton,
							priceSort === PriceSortOrder.ASC &&
								styles.sortButtonActive,
						]}
						onPress={handleSortAsc}
					>
						<MaterialIcons
							name="arrow-upward"
							size={20}
							color={
								priceSort === PriceSortOrder.ASC
									? COLORS.buttonText
									: COLORS.secondText
							}
						/>
						<Text
							style={[
								styles.sortButtonText,
								priceSort === PriceSortOrder.ASC &&
									styles.sortButtonTextActive,
							]}
						>
							Sort ASC
						</Text>
					</TouchableOpacity>

					<TouchableOpacity
						style={[
							styles.sortButton,
							priceSort === PriceSortOrder.DESC &&
								styles.sortButtonActive,
						]}
						onPress={handleSortDesc}
					>
						<MaterialIcons
							name="arrow-downward"
							size={20}
							color={
								priceSort === PriceSortOrder.DESC
									? COLORS.buttonText
									: COLORS.secondText
							}
						/>
						<Text
							style={[
								styles.sortButtonText,
								priceSort === PriceSortOrder.DESC &&
									styles.sortButtonTextActive,
							]}
						>
							Sort DESC
						</Text>
					</TouchableOpacity>

					<TouchableOpacity
						style={[
							styles.sortButton,
							priceSort !== undefined && styles.sortButtonReset,
						]}
						onPress={handleResetSort}
					>
						<MaterialIcons
							name="clear"
							size={20}
							color={
								priceSort !== undefined
									? COLORS.buttonText
									: COLORS.secondText
							}
						/>
						<Text
							style={[
								styles.sortButtonText,
								priceSort !== undefined &&
									styles.sortButtonTextActive,
							]}
						>
							Reset
						</Text>
					</TouchableOpacity>
				</View>

				<FlatList
					data={productsList}
					renderItem={(props) => <ProductItem {...props} />}
					keyExtractor={keyExtractor}
					showsVerticalScrollIndicator={false}
					contentContainerStyle={styles.productsListContent}
					ListEmptyComponent={ListEmptyComponent}
					ListFooterComponent={ListFooterComponent}
					onEndReached={handleEndReached}
					onEndReachedThreshold={0.5}
					refreshControl={
						<RefreshControl
							refreshing={isRefetching}
							onRefresh={handleRefresh}
						/>
					}
				/>
			</View>
		</SafeAreaView>
	);
};
