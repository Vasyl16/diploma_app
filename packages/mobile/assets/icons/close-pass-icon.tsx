import * as React from 'react';
import { Text } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const ClosePassIcon = () => (
	<Text>
		<Svg width="23" height="21" fill="none" viewBox="0 0 23 21">
			<Path
				stroke="#5397F5"
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeWidth="2.096"
				d="M1.616 1.048 20.48 19.912M8.789 8.293a3.144 3.144 0 0 0 4.47 4.422M5.284 4.87a10.5 10.5 0 0 0-4.236 5.61c1.335 4.252 5.308 7.336 10 7.336a10.43 10.43 0 0 0 5.659-1.658M10 3.196a11 11 0 0 1 1.048-.052c4.693 0 8.665 3.084 10 7.336a10.4 10.4 0 0 1-1.246 2.62"
			></Path>
		</Svg>
	</Text>
);

export default ClosePassIcon;
