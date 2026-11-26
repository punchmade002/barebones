// barebones caption style: one fixed pill, bottom-anchored, the word being spoken turns orange.
// Nothing moves or scales, so the text never jumps around. Pages break only at pageBreakAfter.
import type {Caption} from '@remotion/captions';
import {createTikTokStyleCaptions} from '@remotion/captions';
import {loadFont} from '@remotion/google-fonts/Archivo';
import React, {useMemo} from 'react';
import {Interactive, useCurrentFrame, useVideoConfig, type InteractiveTransformProps} from 'remotion';

const {fontFamily} = loadFont('normal', {weights: ['900'], subsets: ['latin']});

type Props = InteractiveTransformProps & {readonly captions: Caption[]};

const BrandCaptionsContent: React.FC<Props> = ({captions, style}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const pages = useMemo(
		() => createTikTokStyleCaptions({captions, combineTokensWithinMilliseconds: 1e9}).pages,
		[captions],
	);
	const t = (frame / fps) * 1000;
	const page = pages.find((p) => t >= p.startMs && t < p.startMs + p.durationMs);
	if (!page) return null;
	return (
		<div style={{display: 'flex', justifyContent: 'center', ...style}}>
			<div
				style={{
					maxWidth: 780, // x 150–930: clear of the TikTok/Instagram button column on the right
					background: '#1A1916',
					color: '#EDEBE6',
					fontFamily,
					fontWeight: 900,
					fontSize: 64,
					lineHeight: 1.1,
					letterSpacing: '-0.01em',
					textTransform: 'uppercase',
					textAlign: 'center',
					textWrap: 'balance',
					padding: '10px 26px',
					borderRadius: 14,
				}}
			>
				{page.tokens.map((tok, i) => {
					const next = page.tokens[i + 1];
					const speaking = t >= tok.fromMs && (!next || t < next.fromMs);
					return (
						<span key={i} style={{color: speaking ? '#fa4c06' : undefined}}>
							{tok.text}
						</span>
					);
				})}
			</div>
		</div>
	);
};

export const BrandCaptions = Interactive.create({
	Component: BrandCaptionsContent,
	componentName: '<BrandCaptions>',
	schema: {...Interactive.captionsSchema},
});
