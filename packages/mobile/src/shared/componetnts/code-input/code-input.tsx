import { Text, View } from 'react-native';
import { styles } from './code-input.styles';

interface CodeInputProps {
	text: string;
}

const CodeInput = ({ text }: CodeInputProps) => {
	return (
		<View style={styles.item}>
			<Text>{text}</Text>
		</View>
	);
};

export default CodeInput;
