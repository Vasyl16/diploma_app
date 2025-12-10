import * as React from 'react';
import { Text } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const OpenPassIcon = () => (
	<Text>
		<Svg width="23" height="21" fill="none" viewBox="0 0 23 17">
			<Path
				stroke="#5397F5"
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeWidth="2.096"
				d="M14.191 8.384a3.144 3.144 0 1 1-6.287 0 3.144 3.144 0 0 1 6.287 0"
			></Path>
			<Path
				stroke="#5397F5"
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeWidth="2.096"
				d="M11.048 1.048c-4.692 0-8.665 3.084-10 7.336 1.335 4.252 5.308 7.336 10 7.336s8.664-3.085 10-7.336c-1.335-4.252-5.308-7.336-10-7.336"
			></Path>
		</Svg>
	</Text>
);

export default OpenPassIcon;
