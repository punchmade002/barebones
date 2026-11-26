// Custom motion graphics for Reel 01, shown as pop-up windows over the talking video.
// Each scene is a connected composition (index.tsx, "Graphics" folder), so it opens on its own in Studio.
// Keyframes are frames from the scene's start, timed to the voice. The window sits at y 830–1310:
// below the mouth and above the captions (bottom 380 px). Sounds live inside each scene so they move with it.
// Sound effects: Kenney Interface/Impact Sounds, CC0 (public/sfx/LICENSE-kenney-CC0.txt).
import {loadFont} from '@remotion/google-fonts/Archivo';
import {Audio} from '@remotion/media';
import React from 'react';
import {Easing, Interactive, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';

const {fontFamily} = loadFont('normal', {weights: ['800', '900'], subsets: ['latin']});

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const out = Easing.bezier(0.16, 1, 0.3, 1);

// The pop-up window every graphic sits in, with its open/close sounds. `length` is the scene's duration in frames.
const Window: React.FC<{readonly length: number; readonly children: React.ReactNode}> = ({length, children}) => {
	const frame = useCurrentFrame();
	return (
		<>
			<div
				style={{
					position: 'absolute', left: 70, right: 70, top: 830, height: 480, overflow: 'hidden',
					backgroundColor: '#EDEBE6', border: '6px solid #1A1916', borderRadius: 34, boxShadow: '0 30px 80px rgba(0,0,0,0.45)',
					opacity: interpolate(frame, [0, 4, length - 5, length], [0, 1, 1, 0], clamp),
					scale: interpolate(frame, [0, 8, length - 5, length], [0.86, 1, 1, 0.92], {...clamp, easing: out, output: 'perceptual-scale'}),
					translate: interpolate(frame, [0, 8], ['0px 60px', '0px 0px'], {...clamp, easing: out}),
				}}
			>
				{children}
			</div>
			<Audio name="Window opens" src={staticFile('sfx/window-open.ogg')} volume={0.25} />
			<Audio name="Window closes" src={staticFile('sfx/window-close.ogg')} from={length - 7} volume={0.3} />
		</>
	);
};

const title = {position: 'absolute', left: 0, right: 0, textAlign: 'center', fontFamily, fontWeight: 900, letterSpacing: '-0.02em', textTransform: 'uppercase', color: '#1A1916'} as const;

// ── "Most of the time you spend studying is completely wasted" (88 frames) ───────────────────
// 100 squares = your study time. They fill, then all but 9 go grey under a WASTED stamp.
const KEEP = new Set([3, 17, 22, 38, 45, 61, 74, 86, 98]);
const ORDER = Array.from({length: 100}, (_, i) => (i * 37) % 100); // fixed shuffle for the greying wave

const WastedTimeInner: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<Window length={88}>
			<div style={{...title, top: 44, fontSize: 56}}>Your study time</div>
			<div style={{position: 'absolute', top: 150, left: 37, display: 'grid', gridTemplateColumns: 'repeat(20, 36px)', gap: 7}}>
				{Array.from({length: 100}, (_, i) => {
					const filled = interpolate(frame, [4 + i * 0.28, 7 + i * 0.28], [0, 1], clamp);
					const grey = KEEP.has(i) ? 0 : interpolate(frame, [52 + ORDER[i] * 0.12, 56 + ORDER[i] * 0.12], [0, 1], clamp); // on "completely"
					return (
						<div
							key={i}
							style={{
								width: 36, height: 36, borderRadius: 7,
								backgroundColor: grey > 0.5 ? '#CFCAC0' : filled > 0.5 ? '#fa4c06' : '#DDD9D0',
								scale: interpolate(filled, [0, 1], [0.6, 1]),
							}}
						/>
					);
				})}
			</div>
			<div
				style={{
					position: 'absolute', top: 175, left: 0, right: 0, display: 'flex', justifyContent: 'center', rotate: '-7deg',
					opacity: interpolate(frame, [68, 71], [0, 1], clamp), // lands on "wasted"
					scale: interpolate(frame, [68, 76], [1.6, 1], {...clamp, easing: out, output: 'perceptual-scale'}),
				}}
			>
				<div style={{fontFamily, fontWeight: 900, fontSize: 124, lineHeight: 1, color: '#fa4c06', border: '10px solid #fa4c06', borderRadius: 16, padding: '6px 30px 12px', backgroundColor: 'rgba(237,235,230,0.9)'}}>
					WASTED
				</div>
			</div>
			<div style={{...title, top: 392, fontSize: 34, fontWeight: 800, color: '#6b6760', letterSpacing: '0.02em', opacity: interpolate(frame, [72, 78], [0, 1], clamp)}}>
				Most of it barely comes up
			</div>
			{[4, 10, 16, 22, 28, 34].map((f) => (
				<Sequence key={f} from={f} durationInFrames={6} layout="none">
					<Audio name="Fill tick" src={staticFile('sfx/tick.ogg')} volume={0.3} />
				</Sequence>
			))}
			<Audio name="Stamp" src={staticFile('sfx/stamp.ogg')} from={68} volume={0.5} />
		</Window>
	);
};

export const WastedTime = Interactive.create({Component: WastedTimeInner, layout: 'absolute-fill', schema: {}});

// ── "…finds you the 20% of the course that gets you 80% of the marks" (125 frames) ──────────────
// The course as bars; a scan keeps a few (Crunch Mode), the rest drop away, then the paper meter fills.
// The meter has no number on purpose: the app's data says a third of Biology ≈ 78% of the paper, not 20% → 80%.
const BARS = [430, 300, 520, 360, 250, 470, 330, 410, 280, 500, 350, 230, 450, 320];
const KEPT = new Set([2, 5, 9, 12]);

const CrunchCourseInner: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<Window length={125}>
			<div style={{...title, top: 30, fontSize: 50, opacity: interpolate(frame, [0, 4, 26, 30], [0, 1, 1, 0], clamp)}}>The whole course</div>
			<div
				style={{
					position: 'absolute', top: 22, left: 0, right: 0, display: 'flex', justifyContent: 'center',
					opacity: interpolate(frame, [30, 33], [0, 1], clamp),
					scale: interpolate(frame, [30, 38], [1.5, 1], {...clamp, easing: out, output: 'perceptual-scale'}),
				}}
			>
				<div style={{fontFamily, fontWeight: 900, fontSize: 60, lineHeight: 1, color: '#EDEBE6', backgroundColor: '#fa4c06', padding: '8px 24px 10px', borderRadius: 12, rotate: '-3deg'}}>
					CRUNCH MODE
				</div>
			</div>
			{BARS.map((w, i) => {
				const passed = interpolate(frame, [8 + (i / 14) * 32, 12 + (i / 14) * 32], [0, 1], clamp);
				const gone = KEPT.has(i) ? 0 : interpolate(frame, [44 + i * 0.8, 58 + i * 0.8], [0, 1], {...clamp, easing: out});
				return (
					<div
						key={i}
						style={{
							position: 'absolute', left: 50, top: 118 + i * 23, height: 15, borderRadius: 5,
							width: w * 0.92 * (1 - gone), opacity: 1 - gone,
							backgroundColor: KEPT.has(i) && passed > 0.5 ? '#fa4c06' : passed > 0.5 ? '#CFCAC0' : '#1A1916',
						}}
					/>
				);
			})}
			<div
				style={{
					position: 'absolute', left: 30, width: 520, height: 5, borderRadius: 3, backgroundColor: '#fa4c06', boxShadow: '0 0 18px #fa4c06',
					top: interpolate(frame, [8, 40], [112, 440], {...clamp, easing: Easing.inOut(Easing.quad)}),
					opacity: interpolate(frame, [6, 8, 40, 44], [0, 1, 1, 0], clamp),
				}}
			/>
			<div style={{position: 'absolute', left: 640, width: 190, top: 112, height: 300, opacity: interpolate(frame, [62, 70], [0, 1], clamp)}}>
				<div style={{position: 'absolute', inset: 0, border: '6px solid #1A1916', borderRadius: 18, overflow: 'hidden'}}>
					<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: '#fa4c06', height: `${interpolate(frame, [74, 104], [0, 78], {...clamp, easing: out})}%`}} />
				</div>
				<div style={{position: 'absolute', top: 314, left: -40, right: -40, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: 34, color: '#1A1916'}}>THE PAPER</div>
			</div>
			<Audio name="Crunch stamp" src={staticFile('sfx/stamp.ogg')} from={30} volume={0.5} />
			<Audio name="Bars drop" src={staticFile('sfx/drop.ogg')} from={46} volume={0.45} />
			<Audio name="Paper full" src={staticFile('sfx/success.ogg')} from={100} volume={0.3} />
		</Window>
	);
};

export const CrunchCourse = Interactive.create({Component: CrunchCourseInner, layout: 'absolute-fill', schema: {}});

// ── "it's completely free if you sign up before next Friday" (106 frames) ─────────────────────
// The price ticks down from €50 and lands on €0 on "free"; then the deadline card drops in.
const FreeOfferInner: React.FC = () => {
	const frame = useCurrentFrame();
	const price = Math.round(interpolate(frame, [6, 28], [50, 0], {...clamp, easing: Easing.in(Easing.quad)}));
	return (
		<Window length={106}>
			<div style={{position: 'absolute', left: 46, top: 108, width: 430, height: 260, backgroundColor: '#1A1916', borderRadius: 26, rotate: '-6deg'}}>
				<div style={{position: 'absolute', left: 32, top: 106, width: 42, height: 42, borderRadius: 21, backgroundColor: '#EDEBE6'}} />
				<div style={{position: 'absolute', left: 106, top: 34, fontFamily, fontWeight: 800, fontSize: 30, letterSpacing: '0.08em', color: '#CFCAC0'}}>PRICE</div>
				<div
					style={{
						position: 'absolute', left: 104, top: 70, fontFamily, fontWeight: 900, fontSize: 150, lineHeight: 1, fontVariantNumeric: 'tabular-nums',
						color: price === 0 ? '#fa4c06' : '#EDEBE6',
						scale: interpolate(frame, [28, 31, 36], [1, 1.25, 1], {...clamp, easing: out}),
					}}
				>
					€{price}
				</div>
			</div>
			<div
				style={{
					position: 'absolute', left: 520, top: 96, width: 330, borderRadius: 20, overflow: 'hidden', border: '6px solid #1A1916', backgroundColor: '#F7F6F2',
					opacity: interpolate(frame, [60, 64], [0, 1], clamp),
					translate: interpolate(frame, [60, 70], ['0px -80px', '0px 0px'], {...clamp, easing: out}),
				}}
			>
				<div style={{backgroundColor: '#fa4c06', color: '#EDEBE6', fontFamily, fontWeight: 900, fontSize: 30, textAlign: 'center', padding: '10px 0'}}>SIGN UP BEFORE</div>
				<div style={{fontFamily, fontWeight: 900, fontSize: 78, lineHeight: 1, textAlign: 'center', color: '#1A1916', padding: '30px 0 36px'}}>FRIDAY</div>
			</div>
			{[8, 12, 16, 19, 22, 24, 26].map((f) => (
				<Sequence key={f} from={f} durationInFrames={4} layout="none">
					<Audio name="Price tick" src={staticFile('sfx/tick.ogg')} volume={0.3} />
				</Sequence>
			))}
			<Audio name="Price hits zero" src={staticFile('sfx/success.ogg')} from={28} volume={0.3} />
			<Audio name="Deadline drops" src={staticFile('sfx/drop.ogg')} from={62} volume={0.5} />
		</Window>
	);
};

export const FreeOffer = Interactive.create({Component: FreeOfferInner, layout: 'absolute-fill', schema: {}});
