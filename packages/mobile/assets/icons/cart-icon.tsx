import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

const BasketIcon = () => (
	<Svg fill="none" viewBox="0 0 26 25">
		<Path
			stroke="#1C274C"
			strokeLinecap="round"
			strokeWidth="1.579"
			d="m.79.79.33.116c1.644.578 2.466.867 2.936 1.555s.47 1.602.47 3.43v3.438c0 3.715.08 4.942 1.174 6.096 1.095 1.154 2.856 1.154 6.38 1.154h1.341m5.357 0c1.971 0 2.957 0 3.654-.568s.896-1.533 1.294-3.464l.631-3.063c.439-2.197.658-3.295.097-4.024-.56-.73-2.476-.73-4.605-.73h-7.661m-7.662 0h2.58m.631 15.007a1.895 1.895 0 1 1 0 3.79 1.895 1.895 0 0 1 0-3.79Zm11.369 0a1.895 1.895 0 1 1 0 3.79 1.895 1.895 0 0 1 0-3.79Z"
		></Path>
	</Svg>
);

export default BasketIcon;
