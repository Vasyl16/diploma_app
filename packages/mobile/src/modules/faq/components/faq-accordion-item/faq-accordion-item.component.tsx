import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Animated, {
	useAnimatedStyle,
	useSharedValue,
	withTiming,
} from 'react-native-reanimated';
import { MaterialIcons } from '@expo/vector-icons';
import { styles } from './faq-accordion-item.styles';
import { COLORS } from 'src/shared/styles';
import { FAQAccordionItemProps } from '../../types/faz-zccordion-item.types';

export const FAQAccordionItem = ({
	question,
	answer,
	isOpen,
	onPress,
}: FAQAccordionItemProps) => {
	const rotation = useSharedValue(isOpen ? 90 : 0);
	const height = useSharedValue(0);
	const opacity = useSharedValue(isOpen ? 1 : 0);
	const contentHeight = React.useRef(0);

	React.useEffect(() => {
		rotation.value = withTiming(isOpen ? 90 : 0, { duration: 200 });

		height.value = withTiming(isOpen ? contentHeight.current : 0, {
			duration: 250,
		});

		opacity.value = withTiming(isOpen ? 1 : 0, { duration: 200 });
	}, [isOpen]);

	const arrowStyle = useAnimatedStyle(() => ({
		transform: [{ rotate: `${rotation.value}deg` }],
	}));

	const wrapperStyle = useAnimatedStyle(() => ({
		height: height.value,
		opacity: opacity.value,
	}));

	return (
		<View style={styles.container}>
			<TouchableOpacity
				style={styles.header}
				onPress={onPress}
				activeOpacity={0.7}
			>
				<Text style={styles.question}>{question}</Text>
				<Animated.View style={arrowStyle}>
					<MaterialIcons
						name="keyboard-arrow-right"
						size={24}
						color={COLORS.mainText}
					/>
				</Animated.View>
			</TouchableOpacity>

			{/* animated height wrapper */}
			<Animated.View style={[styles.contentWrapper, wrapperStyle]}>
				{/* hidden view used to measure height */}
				<View
					style={[styles.hiddenContent, styles.content]}
					onLayout={(e) => {
						contentHeight.current = e.nativeEvent.layout.height;
					}}
				>
					<Text style={styles.answer}>{answer}</Text>
				</View>

				{/* actual visible content */}
				<View style={styles.content}>
					<Text style={styles.answer}>{answer}</Text>
				</View>
			</Animated.View>
		</View>
	);
};
