import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from 'src/shared/componetnts/header';
import { GLOBAL_STYLES } from 'src/shared/styles';
import { styles } from './faq.styles';
import { FAQAccordionItem } from '../components/faq-accordion-item/faq-accordion-item.component';
import { faqData } from '../constants/faq.constants';

export const FAQScreen = () => {
	const [openItemId, setOpenItemId] = useState<number | null>(null);

	const handleItemPress = (id: number) => {
		setOpenItemId(openItemId === id ? null : id);
	};

	return (
		<SafeAreaView style={styles.container} edges={['top']}>
			<View style={[GLOBAL_STYLES.container, styles.content]}>
				<Header title="FAQ" showBackButton />
				<ScrollView
					style={styles.scrollView}
					contentContainerStyle={styles.scrollContent}
					showsVerticalScrollIndicator={false}
				>
					{faqData.map((item) => (
						<FAQAccordionItem
							key={item.id}
							question={item.question}
							answer={item.answer}
							isOpen={openItemId === item.id}
							onPress={() => handleItemPress(item.id)}
						/>
					))}
				</ScrollView>
			</View>
		</SafeAreaView>
	);
};
