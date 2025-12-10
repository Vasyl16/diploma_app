import * as React from 'react';
import {
	StyleProp,
	Text,
	TextInput,
	TextStyle,
	TouchableOpacity,
	View,
	ViewStyle,
} from 'react-native';
import {
	Control,
	FieldPath,
	FieldPathValue,
	FieldValues,
	RegisterOptions,
	useController,
} from 'react-hook-form';

import { InputError } from 'src/shared/input-error';
import { COLORS } from 'src/shared/styles';
import { styles } from './searchInput.styles';

type SearchInputProps<
	T extends FieldValues = FieldValues,
	N extends FieldPath<T> = FieldPath<T>,
> = {
	defaultValue?: FieldPathValue<T, N>;
	placeholder?: string;
	label?: string;
	extraInputContainerStyles?: StyleProp<ViewStyle>;
	isSecureField?: boolean;
	value: string;
	onChange: (value: string) => void;
};

export function SearchInput<
	T extends FieldValues,
	N extends FieldPath<T> = FieldPath<T>,
>({
	defaultValue,
	placeholder,
	label,
	extraInputContainerStyles,
	isSecureField,
	onChange,
	value,
}: SearchInputProps<T, N>) {
	const [isFocused, setIsFocused] = React.useState(false);

	const [isSecured, setIsSecured] = React.useState<boolean>(
		isSecureField || false,
	);

	const inputRef = React.createRef<TextInput>();

	const handleFocus = () => {
		if (inputRef.current?.isFocused) {
			setIsFocused(true);
			return;
		}
		setIsFocused(false);
	};

	const handleBlur = () => {
		setIsFocused(false);
	};

	return (
		<View style={[styles.container, extraInputContainerStyles]}>
			{label && <Text style={styles.label}>{label}</Text>}

			<TextInput
				value={value}
				onChangeText={onChange}
				defaultValue={defaultValue}
				placeholder={placeholder}
				placeholderTextColor={COLORS.mainText}
				onBlur={handleBlur}
				onFocus={handleFocus}
				secureTextEntry={isSecured}
				style={[styles.input, isFocused && styles.focused]}
				autoCapitalize="none"
				ref={inputRef}
			/>
		</View>
	);
}
