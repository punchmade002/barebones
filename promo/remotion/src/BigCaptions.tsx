// Big word-by-word captions (Reel 02b): 1–2 words per page on one line; the word being spoken turns orange
// and pops (a transform, so nothing reflows); spoken words stay bone, upcoming ones are dimmed.
// The pill never moves. Pages break only at pageBreakAfter.
import type {Caption} from '@remotion/captions';
import {createTikTokStyleCaptions} from '@remotion/captions';
import React, {useMemo} from 'react';
import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig, type InteractiveTransformProps} from 'remotion';
import {fontFamily} from './Graphics';

type Props = InteractiveTransformProps & {readonly captions: Caption[]};

const BigCaptionsContent: React.FC<Props> = ({captions, style}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const pages = useMemo(() => createTikTokStyleCaptions({captions, combineTokensWithinMilliseconds: 1e9}).pages, [captions]);
	const t = (frame / fps) * 1000;
	const page = pages.find((p) => t >= p.startMs && t < p.startMs + p.durationMs);
	if (!page) return null;
	return (
		<div style={{display: 'flex', justifyContent: 'center', ...style}}>
			<div
				style={{
					background: '#1A1916', color: '#EDEBE6', fontFamily, fontWeight: 900, fontSize: 92, lineHeight: 1.05,
					letterSpacing: '-0.015em', textTransform: 'uppercase', whiteSpace: 'nowrap', padding: '8px 30px 12px', borderRadius: 18,
				}}
			>
				{page.tokens.map((tok, i) => {
					const next = page.tokens[i + 1];
					const speaking = t >= tok.fromMs && (!next || t < next.fromMs);
					const since = ((t - tok.fromMs) / 1000) * fps; // frames since this word started
					return (
						<span
							key={i}
							style={{
								display: 'inline-block', marginLeft: i === 0 ? 0 : '0.26em', // inline-block drops the token's leading space
								color: speaking ? '#fa4c06' : t < tok.fromMs ? 'rgba(237,235,230,0.38)' : undefined,
								scale: speaking ? interpolate(since, [0, 3, 7], [1, 1.16, 1.08], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)}) : 1,
							}}
						>
							{tok.text.trim()}
						</span>
					);
				})}
			</div>
		</div>
	);
};

export const BigCaptions = Interactive.create({
	Component: BigCaptionsContent,
	componentName: '<BigCaptions>',
	schema: {...Interactive.captionsSchema},
});
