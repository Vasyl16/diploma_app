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

import { styles } from './input.styles';
import ClosePassIcon from 'assets/icons/close-pass-icon';
import OpenPassIcon from 'assets/icons/open-pass-icon';
import { InputError } from 'src/shared/input-error';

type InputProps<
	T extends FieldValues = FieldValues,
	N extends FieldPath<T> = FieldPath<T>,
> = {
	name: N;
	control: Control<T>;
	defaultValue: FieldPathValue<T, N>;
	rules?:
		| Omit<
				RegisterOptions<T, N>,
				'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'
		  >
		| undefined;
	label?: string;
	extraInputContainerStyles?: StyleProp<ViewStyle>;
	isSecureField?: boolean;
	extraErrorStyles?: StyleProp<TextStyle>;
	editable?: boolean;
};

export function Input<
	T extends FieldValues,
	N extends FieldPath<T> = FieldPath<T>,
>({
	control,
	name,
	rules,
	defaultValue,
	label,
	extraInputContainerStyles,
	isSecureField,
	extraErrorStyles = {},
	editable = true,
}: InputProps<T, N>) {
	const [isFocused, setIsFocused] = React.useState(false);

	const [isSecured, setIsSecured] = React.useState<boolean>(
		isSecureField || false,
	);

	const inputRef = React.createRef<TextInput>();

	const {
		field: { value, onBlur, onChange },
		fieldState: { error },
	} = useController({
		control,
		defaultValue,
		name,
		rules,
	});

	const handleFocus = () => {
		if (inputRef.current?.isFocused) {
			setIsFocused(true);
			return;
		}
		setIsFocused(false);
	};

	const handleBlur = () => {
		onBlur();
		setIsFocused(false);
	};

	return (
		<View style={[styles.container, extraInputContainerStyles]}>
			{label && <Text style={styles.label}>{label}</Text>}

			<View style={styles.relativeContainer}>
				<TextInput
					value={value}
					onChangeText={onChange}
					onBlur={handleBlur}
					onFocus={handleFocus}
					secureTextEntry={isSecured}
					editable={editable}
					style={[
						styles.input,
						isFocused && styles.focused,
						error && styles.wrong,
						!editable && styles.disabled,
					]}
					autoCapitalize="none"
					ref={inputRef}
				/>
				{isSecureField && (
					<TouchableOpacity
						style={styles.icon}
						onPress={() => {
							setIsSecured(!isSecured);
						}}
					>
						{isSecured ? <ClosePassIcon /> : <OpenPassIcon />}
					</TouchableOpacity>
				)}
			</View>

			<InputError<T>
				control={control}
				field={name}
				extraErrorStyles={extraErrorStyles}
			/>
		</View>
	);
}
