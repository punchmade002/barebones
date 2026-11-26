// Custom motion graphics for Reel 01, one scene per spoken point. Each is a connected composition
// (registered in index.tsx under "Graphics") so it can be opened and edited on its own in Studio.
// Keyframes are in frames from the scene's start, timed to the voice in the parent shot.
// Content stays between y 250 and 1350 so the captions (bottom 380 px) never overlap it.
import {loadFont} from '@remotion/google-fonts/Archivo';
import React from 'react';
import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';

const {fontFamily} = loadFont('normal', {weights: ['800', '900'], subsets: ['latin']});

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const out = Easing.bezier(0.16, 1, 0.3, 1);

// ── "Most of the time you spend studying is completely wasted" ──────────────────────────────
// 100 squares = your study time. They fill, then all but a few go grey under a WASTED stamp.
const KEEP = new Set([3, 17, 22, 38, 45, 61, 74, 86, 98]);
const ORDER = Array.from({length: 100}, (_, i) => (i * 37) % 100); // fixed shuffle for the greying wave

const WastedTimeInner: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<>
			<div
				style={{
					position: 'absolute', top: 290, left: 0, right: 0, textAlign: 'center',
					fontFamily, fontWeight: 900, fontSize: 76, letterSpacing: '-0.02em', textTransform: 'uppercase', color: '#1A1916',
					opacity: interpolate(frame, [0, 6], [0, 1], clamp),
				}}
			>
				Your study time
			</div>
			<div style={{position: 'absolute', top: 440, left: 126, width: 828, display: 'grid', gridTemplateColumns: 'repeat(10, 72px)', gap: 12}}>
				{Array.from({length: 100}, (_, i) => {
					const filled = interpolate(frame, [2 + i * 0.3, 5 + i * 0.3], [0, 1], clamp);
					const grey = KEEP.has(i) ? 0 : interpolate(frame, [52 + ORDER[i] * 0.12, 56 + ORDER[i] * 0.12], [0, 1], clamp); // on "completely"
					return (
						<div
							key={i}
							style={{
								width: 72, height: 72, borderRadius: 10,
								backgroundColor: grey > 0.5 ? '#CFCAC0' : filled > 0.5 ? '#fa4c06' : '#DDD9D0',
								scale: interpolate(filled, [0, 1], [0.6, 1]),
							}}
						/>
					);
				})}
			</div>
			<div
				style={{
					position: 'absolute', top: 760, left: 0, right: 0, display: 'flex', justifyContent: 'center',
					opacity: interpolate(frame, [68, 71], [0, 1], clamp), // lands on "wasted"
					scale: interpolate(frame, [68, 76], [1.6, 1], {...clamp, easing: out, output: 'perceptual-scale'}),
					rotate: '-8deg',
				}}
			>
				<div
					style={{
						fontFamily, fontWeight: 900, fontSize: 170, lineHeight: 1, letterSpacing: '0.02em', color: '#fa4c06',
						border: '12px solid #fa4c06', borderRadius: 18, padding: '8px 36px 14px', backgroundColor: 'rgba(237,235,230,0.88)',
					}}
				>
					WASTED
				</div>
			</div>
		</>
	);
};

export const WastedTime = Interactive.create({
	Component: WastedTimeInner,
	layout: 'absolute-fill',
	schema: {...Interactive.backgroundSchema},
});

// ── "…finds you the 20% of the course that gets you 80% of the marks" ─────────────────────────
// The course as bars; a scan keeps a few (Crunch Mode), the rest drop away, then the paper meter fills.
// The meter has no number on purpose: the app's data says a third of Biology ≈ 78% of the paper, not 20% → 80%.
const BARS = [430, 300, 520, 360, 250, 470, 330, 410, 280, 500, 350, 230, 450, 320];
const KEPT = new Set([2, 5, 9, 12]);

const CrunchCourseInner: React.FC = () => {
	const frame = useCurrentFrame();
	const scanY = interpolate(frame, [8, 40], [430, 1100], {...clamp, easing: Easing.inOut(Easing.quad)});
	return (
		<>
			<div
				style={{
					position: 'absolute', top: 280, left: 0, right: 0, textAlign: 'center',
					fontFamily, fontWeight: 900, fontSize: 76, letterSpacing: '-0.02em', textTransform: 'uppercase', color: '#1A1916',
					opacity: interpolate(frame, [0, 4, 26, 30], [0, 1, 1, 0], clamp),
				}}
			>
				The whole course
			</div>
			<div
				style={{
					position: 'absolute', top: 262, left: 0, right: 0, display: 'flex', justifyContent: 'center',
					opacity: interpolate(frame, [30, 33], [0, 1], clamp),
					scale: interpolate(frame, [30, 38], [1.5, 1], {...clamp, easing: out, output: 'perceptual-scale'}),
				}}
			>
				<div style={{fontFamily, fontWeight: 900, fontSize: 96, lineHeight: 1, color: '#EDEBE6', backgroundColor: '#fa4c06', padding: '10px 30px 14px', borderRadius: 16, rotate: '-3deg'}}>
					CRUNCH MODE
				</div>
			</div>
			{BARS.map((w, i) => {
				const y = 440 + i * 48;
				const passed = interpolate(frame, [8 + (i / 14) * 32, 12 + (i / 14) * 32], [0, 1], clamp);
				const gone = KEPT.has(i) ? 0 : interpolate(frame, [44 + i * 0.8, 58 + i * 0.8], [0, 1], {...clamp, easing: out});
				return (
					<div
						key={i}
						style={{
							position: 'absolute', left: 110, top: y, height: 34, borderRadius: 8,
							width: w * (1 - gone),
							opacity: 1 - gone,
							backgroundColor: KEPT.has(i) && passed > 0.5 ? '#fa4c06' : passed > 0.5 ? '#CFCAC0' : '#1A1916',
						}}
					/>
				);
			})}
			<div style={{position: 'absolute', left: 90, right: 90, top: scanY, height: 6, borderRadius: 3, backgroundColor: '#fa4c06', opacity: interpolate(frame, [6, 8, 40, 44], [0, 1, 1, 0], clamp), boxShadow: '0 0 24px #fa4c06'}} />
			<div style={{position: 'absolute', left: 740, width: 230, top: 430, height: 690, opacity: interpolate(frame, [62, 70], [0, 1], clamp)}}>
				<div style={{position: 'absolute', inset: 0, border: '8px solid #1A1916', borderRadius: 22, overflow: 'hidden'}}>
					<div
						style={{
							position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: '#fa4c06',
							height: `${interpolate(frame, [74, 104], [0, 78], {...clamp, easing: out})}%`,
						}}
					/>
				</div>
				<div style={{position: 'absolute', top: 700, left: -40, right: -40, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: 44, color: '#1A1916'}}>
					THE PAPER
				</div>
			</div>
		</>
	);
};

export const CrunchCourse = Interactive.create({
	Component: CrunchCourseInner,
	layout: 'absolute-fill',
	schema: {...Interactive.backgroundSchema},
});

// ── "it's completely free if you sign up before next Friday" ────────────────────────────────
const FreeOfferInner: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<>
			<div
				style={{
					position: 'absolute', top: 330, left: 0, right: 0, display: 'flex', justifyContent: 'center',
					translate: interpolate(frame, [0, 10], ['0px 120px', '0px 0px'], {...clamp, easing: out}),
					opacity: interpolate(frame, [0, 6], [0, 1], clamp),
				}}
			>
				<div style={{position: 'relative', width: 620, height: 380, backgroundColor: '#1A1916', borderRadius: 34, rotate: '-6deg'}}>
					<div style={{position: 'absolute', left: 44, top: 162, width: 56, height: 56, borderRadius: 28, backgroundColor: '#EDEBE6'}} />
					<div style={{position: 'absolute', left: 150, top: 50, fontFamily, fontWeight: 800, fontSize: 40, letterSpacing: '0.08em', color: '#CFCAC0'}}>PRICE</div>
					<div
						style={{
							position: 'absolute', left: 150, top: 96, fontFamily, fontWeight: 900, fontSize: 230, lineHeight: 1, color: '#fa4c06',
							opacity: interpolate(frame, [26, 29], [0, 1], clamp),
							scale: interpolate(frame, [26, 34], [1.7, 1], {...clamp, easing: out, output: 'perceptual-scale'}),
						}}
					>
						€0
					</div>
				</div>
			</div>
			<div
				style={{
					position: 'absolute', top: 860, left: 0, right: 0, display: 'flex', justifyContent: 'center',
					translate: interpolate(frame, [60, 70], ['0px 140px', '0px 0px'], {...clamp, easing: out}),
					opacity: interpolate(frame, [60, 66], [0, 1], clamp),
				}}
			>
				<div style={{width: 640, borderRadius: 26, overflow: 'hidden', border: '8px solid #1A1916', backgroundColor: '#F7F6F2'}}>
					<div style={{backgroundColor: '#fa4c06', color: '#EDEBE6', fontFamily, fontWeight: 900, fontSize: 52, textAlign: 'center', padding: '12px 0'}}>SIGN UP BEFORE</div>
					<div style={{fontFamily, fontWeight: 900, fontSize: 132, lineHeight: 1, textAlign: 'center', color: '#1A1916', padding: '26px 0 34px'}}>FRIDAY</div>
				</div>
			</div>
		</>
	);
};

export const FreeOffer = Interactive.create({
	Component: FreeOfferInner,
	layout: 'absolute-fill',
	schema: {...Interactive.backgroundSchema},
});
