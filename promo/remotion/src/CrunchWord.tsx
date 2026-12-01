// The stretched orange CRUNCH word from the app's banner (styles.css .crunch-go), on its own: the user wants only the
// word, bigger, without the rest of the banner. The SVG squashes/stretches the glyphs to fill whatever box it's given,
// so set width and height on `style` (e.g. width 800, height 190). Never rotate it.
import React from 'react';
import {fontFamily} from './Graphics';

export const CrunchWord: React.FC<{readonly style?: React.CSSProperties; readonly color?: string}> = ({style, color = '#fa4c06'}) => (
	<svg viewBox="0 -70.4 100 71.6" preserveAspectRatio="none" style={{display: 'block', overflow: 'visible', ...style}}>
		<text x="0" y="0" textLength="100" lengthAdjust="spacingAndGlyphs" style={{fill: color, fontFamily, fontSize: 100, fontWeight: 900}}>
			CRUNCH
		</text>
	</svg>
);
