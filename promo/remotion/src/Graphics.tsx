// Custom motion graphics for Reel 01, shown as pop-up windows at the bottom of the talking video.
// Each scene is a connected composition (index.tsx, "Graphics" folder), so it opens on its own in Studio.
// Keyframes are frames from the scene's start, timed to the voice. The window sits at y 1150–1570:
// below the captions (top 930) and above Instagram's bottom caption area. Sounds live inside each scene.
// Sound effects: Mixkit free SFX (public/sfx-mixkit/SOURCES.txt; gitignored, the licence bars redistributing the files). Kenney CC0 originals stay in public/sfx.
import {loadFont} from '@remotion/google-fonts/Archivo';
import {Audio} from '@remotion/media';
import React from 'react';
import {Easing, Img, Interactive, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';

export const {fontFamily} = loadFont('normal', {weights: ['600', '800', '900'], subsets: ['latin']});

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const out = Easing.bezier(0.16, 1, 0.3, 1);
export const snap = Easing.bezier(0.34, 1.56, 0.64, 1); // overshoots slightly, then settles

// A short sound at a frame, kept inside the graphic it belongs to.
export const Sfx: React.FC<{readonly at: number; readonly src: string; readonly volume: number}> = ({at, src, volume}) => (
	<Sequence from={at} durationInFrames={20} layout="none">
		<Audio src={staticFile(`sfx-mixkit/${src}.wav`)} volume={volume * 0.7} />
	</Sequence>
);

// The pop-up window every graphic sits in: snaps up from below in 6 frames, drops away in 4.
export const Window: React.FC<{readonly length: number; readonly children: React.ReactNode}> = ({length, children}) => {
	const frame = useCurrentFrame();
	return (
		<>
			<div
				style={{
					// Drawn at 860×420, shown at 76% around its centre: lands at x 213–867, y 1105–1425, clear of the
					// TikTok/Instagram right-hand buttons (x > 940) and bottom caption bar (y > 1440).
					position: 'absolute', left: 110, right: 110, top: 1055, height: 420, overflow: 'hidden',
					backgroundColor: '#EDEBE6', border: '6px solid #1A1916', borderRadius: 32, boxShadow: '0 30px 80px rgba(0,0,0,0.45)',
					opacity: interpolate(frame, [0, 2, length - 4, length], [0, 1, 1, 0], clamp),
					scale: 0.76 * interpolate(frame, [0, 6, length - 4, length], [0.7, 1, 1, 0.85], {...clamp, easing: snap, output: 'perceptual-scale'}),
					translate: interpolate(frame, [0, 6, length - 4, length], ['0px 160px', '0px 0px', '0px 0px', '0px 120px'], {...clamp, easing: snap}),
				}}
			>
				{children}
			</div>
			<Sfx at={0} src="window-open" volume={0.22} />
			<Sfx at={length - 5} src="window-close" volume={0.3} />
		</>
	);
};

export const title = {position: 'absolute', left: 0, right: 0, textAlign: 'center', fontFamily, fontWeight: 900, letterSpacing: '-0.02em', textTransform: 'uppercase', color: '#1A1916'} as const;

// A stamp that slams in: big, overshoots small, shakes once.
export const stamp = (frame: number, at: number) => ({
	opacity: interpolate(frame, [at, at + 1], [0, 1], clamp),
	scale: interpolate(frame, [at, at + 4, at + 7], [2.2, 0.92, 1], {...clamp, easing: out, output: 'perceptual-scale' as const}),
	translate: interpolate(frame, [at + 3, at + 5, at + 7, at + 9], ['0px 0px', '-8px 4px', '6px -3px', '0px 0px'], clamp),
});

// ── "Most of the time you spend studying is completely wasted" (88 frames) ───────────────────
// 100 squares = your study time. They fill fast, then all but 9 go grey under a WASTED stamp.
const KEEP = new Set([3, 17, 22, 38, 45, 61, 74, 86, 98]);
const ORDER = Array.from({length: 100}, (_, i) => (i * 37) % 100); // fixed shuffle for the greying wave

const WastedTimeInner: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<Window length={88}>
			<div style={{...title, top: 28, fontSize: 50}}>Your study time</div>
			<div style={{position: 'absolute', top: 108, left: 27, display: 'grid', gridTemplateColumns: 'repeat(20, 34px)', gap: 6}}>
				{Array.from({length: 100}, (_, i) => {
					const filled = interpolate(frame, [3 + i * 0.16, 5 + i * 0.16], [0, 1], clamp);
					const grey = KEEP.has(i) ? 0 : interpolate(frame, [54 + ORDER[i] * 0.08, 56 + ORDER[i] * 0.08], [0, 1], clamp); // on "completely"
					return (
						<div
							key={i}
							style={{
								width: 34, height: 34, borderRadius: 7,
								backgroundColor: grey > 0.5 ? '#CFCAC0' : filled > 0.5 ? '#fa4c06' : '#DDD9D0',
								scale: interpolate(filled, [0, 0.6, 1], [0.3, 1.15, 1]),
							}}
						/>
					);
				})}
			</div>
			<div style={{position: 'absolute', top: 130, left: 0, right: 0, display: 'flex', justifyContent: 'center', rotate: '-7deg', ...stamp(frame, 68)}}>
				<div style={{fontFamily, fontWeight: 900, fontSize: 112, lineHeight: 1, color: '#fa4c06', border: '9px solid #fa4c06', borderRadius: 14, padding: '6px 28px 10px', backgroundColor: 'rgba(237,235,230,0.92)'}}>
					WASTED
				</div>
			</div>
			<div style={{...title, top: 334, fontSize: 30, fontWeight: 800, color: '#6b6760', letterSpacing: '0.02em', opacity: interpolate(frame, [72, 75], [0, 1], clamp)}}>
				Most of it barely comes up
			</div>
			{[3, 6, 9, 12, 15, 18].map((f) => (
				<Sfx key={f} at={f} src="tick" volume={0.35} />
			))}
			<Sfx at={54} src="window-close" volume={0.25} />
			<Sfx at={68} src="stamp" volume={0.55} />
		</Window>
	);
};

export const WastedTime = Interactive.create({Component: WastedTimeInner, layout: 'absolute-fill', schema: {}});

// The CRUNCH banner from the app's subject page: the word stretched to fill its box, "Study less. Score more."
// and "Only on barebones" beside it (app.js crunch-bar-head, styles.css .crunch-go / .crunch-hero).
export const CrunchBanner: React.FC<{readonly style: React.CSSProperties}> = ({style}) => (
	<div style={{position: 'absolute', display: 'flex', alignItems: 'stretch', gap: 18, padding: 6, backgroundColor: '#1A1916', borderRadius: 20, ...style}}>
		<svg viewBox="0 -70.4 100 71.6" preserveAspectRatio="none" style={{width: '44%', margin: '8px 0 8px 12px', overflow: 'visible'}}>
			<text x="0" y="0" textLength="100" lengthAdjust="spacingAndGlyphs" style={{fill: '#fa4c06', fontFamily, fontSize: 100, fontWeight: 900}}>
				CRUNCH
			</text>
		</svg>
		<div style={{display: 'grid', alignContent: 'center', gap: 8, padding: '10px 16px 10px 0'}}>
			<div style={{fontFamily, fontWeight: 800, fontSize: 36, lineHeight: 0.98, letterSpacing: '-0.02em', textTransform: 'uppercase', color: '#F6F4EF'}}>
				Study less.<br />Score more.
			</div>
			<div style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily, fontWeight: 600, fontSize: 22, color: '#F6F4EF'}}>
				Only on <Img src={staticFile('brand/logo-wordmark.png')} style={{height: 30, width: 'auto'}} />
			</div>
		</div>
	</div>
);

// ── "…finds you the 20% of the course that gets you 80% of the marks" (125 frames) ──────────────
// The course as bars; a scan keeps a few, the rest fly off, the CRUNCH banner slams in, then the paper meter fills.
// The meter has no number on purpose: the app's data says a third of Biology ≈ 78% of the paper, not 20% → 80%.
const BARS = [430, 300, 520, 360, 250, 470, 330, 410, 280, 500, 350, 230, 450, 320];
const KEPT = new Set([2, 5, 9, 12]);

const CrunchCourseInner: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<Window length={125}>
			<div style={{...title, top: 40, fontSize: 48, opacity: interpolate(frame, [0, 3, 26, 29], [0, 1, 1, 0], clamp)}}>The whole course</div>
			<CrunchBanner
				style={{
					left: 20, right: 20, top: 16, height: 124,
					opacity: interpolate(frame, [29, 30], [0, 1], clamp),
					translate: interpolate(frame, [29, 35], ['-900px 0px', '0px 0px'], {...clamp, easing: snap}),
				}}
			/>
			{BARS.map((w, i) => {
				const passed = interpolate(frame, [6 + (i / 14) * 20, 8 + (i / 14) * 20], [0, 1], clamp);
				const gone = KEPT.has(i) ? 0 : interpolate(frame, [38 + i * 0.5, 44 + i * 0.5], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
				return (
					<div
						key={i}
						style={{
							position: 'absolute', left: 40, top: 160 + i * 18, height: 11, borderRadius: 4, width: w * 0.85,
							opacity: 1 - gone,
							translate: `${gone * -520}px 0px`,
							backgroundColor: KEPT.has(i) && passed > 0.5 ? '#fa4c06' : passed > 0.5 ? '#CFCAC0' : '#1A1916',
						}}
					/>
				);
			})}
			<div
				style={{
					position: 'absolute', left: 24, width: 470, height: 5, borderRadius: 3, backgroundColor: '#fa4c06', boxShadow: '0 0 18px #fa4c06',
					top: interpolate(frame, [6, 26], [154, 410], clamp),
					opacity: interpolate(frame, [5, 6, 26, 28], [0, 1, 1, 0], clamp),
				}}
			/>
			<div
				style={{
					position: 'absolute', left: 610, width: 170, top: 156, height: 200,
					opacity: interpolate(frame, [60, 62], [0, 1], clamp),
					scale: interpolate(frame, [60, 66], [0.6, 1], {...clamp, easing: snap, output: 'perceptual-scale'}),
				}}
			>
				<div style={{position: 'absolute', inset: 0, border: '6px solid #1A1916', borderRadius: 16, overflow: 'hidden'}}>
					<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: '#fa4c06', height: `${interpolate(frame, [72, 90], [0, 78], {...clamp, easing: out})}%`}} />
				</div>
				<div style={{position: 'absolute', top: 210, left: -40, right: -40, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: 30, color: '#1A1916'}}>THE PAPER</div>
			</div>
			{[6, 10, 14, 18, 22].map((f) => (
				<Sfx key={f} at={f} src="tick" volume={0.35} />
			))}
			<Sfx at={29} src="stamp" volume={0.55} />
			<Sfx at={38} src="window-close" volume={0.3} />
			<Sfx at={60} src="drop" volume={0.45} />
			<Sfx at={88} src="success" volume={0.3} />
		</Window>
	);
};

export const CrunchCourse = Interactive.create({Component: CrunchCourseInner, layout: 'absolute-fill', schema: {}});

// ── "it's completely free if you sign up before next Friday" (106 frames) ─────────────────────
// The price ticks down from €50 and slams onto €0 on "free"; then the deadline card drops in.
// Defaults are Reel 01's timing; Reel 02 passes its own (frames from the graphic's start).
type FreeOfferTiming = {readonly freeAt?: number; readonly fridayAt?: number; readonly urlAt?: number; readonly length?: number; readonly ticks?: number[]};
export const FreeOfferInner: React.FC<FreeOfferTiming> = ({freeAt = 28, fridayAt = 60, urlAt, length = 106, ticks = [8, 12, 16, 19, 22, 24, 26]}) => {
	const frame = useCurrentFrame();
	const price = Math.round(interpolate(frame, [Math.max(3, freeAt - 22), freeAt], [50, 0], {...clamp, easing: Easing.in(Easing.quad)}));
	return (
		<Window length={length}>
			<div
				style={{
					position: 'absolute', left: 30, top: 70, width: 400, height: 240, backgroundColor: '#1A1916', borderRadius: 24,
					rotate: interpolate(frame, [0, Math.min(8, freeAt - 2), freeAt, freeAt + 3, freeAt + 8], ['-16deg', '-6deg', '-6deg', '-2deg', '-6deg'], {...clamp, easing: out}),
				}}
			>
				<div style={{position: 'absolute', left: 28, top: 99, width: 40, height: 40, borderRadius: 20, backgroundColor: '#EDEBE6'}} />
				<div style={{position: 'absolute', left: 96, top: 30, fontFamily, fontWeight: 800, fontSize: 28, letterSpacing: '0.08em', color: '#CFCAC0'}}>PRICE</div>
				<div
					style={{
						position: 'absolute', left: 94, top: 64, fontFamily, fontWeight: 900, fontSize: 140, lineHeight: 1, fontVariantNumeric: 'tabular-nums',
						color: price === 0 ? '#fa4c06' : '#EDEBE6',
						scale: interpolate(frame, [freeAt, freeAt + 3, freeAt + 7], [1, 1.3, 1], {...clamp, easing: out}),
					}}
				>
					€{price}
				</div>
			</div>
			<div
				style={{
					position: 'absolute', left: 470, top: 74, width: 340, borderRadius: 18, overflow: 'hidden', border: '6px solid #1A1916', backgroundColor: '#F7F6F2',
					opacity: interpolate(frame, [fridayAt, fridayAt + 1], [0, 1], clamp),
					translate: interpolate(frame, [fridayAt, fridayAt + 5, fridayAt + 8, fridayAt + 10], ['0px -420px', '0px 12px', '0px -6px', '0px 0px'], {...clamp, easing: out}),
				}}
			>
				<div style={{backgroundColor: '#fa4c06', color: '#EDEBE6', fontFamily, fontWeight: 900, fontSize: 28, textAlign: 'center', padding: '10px 0'}}>SIGN UP BEFORE</div>
				<div style={{fontFamily, fontWeight: 900, fontSize: 74, lineHeight: 1, textAlign: 'center', color: '#1A1916', padding: '28px 0 34px'}}>FRIDAY</div>
			</div>
			{ticks.map((f) => (
				<Sfx key={f} at={f} src="tick" volume={0.35} />
			))}
			<Sfx at={freeAt} src="stamp" volume={0.45} />
			<Sfx at={freeAt + 1} src="success" volume={0.3} />
			<Sfx at={fridayAt + 4} src="drop" volume={0.5} />
			{urlAt === undefined ? null : (
				<>
					<div
						style={{
							position: 'absolute', left: 0, right: 0, top: 322, display: 'flex', justifyContent: 'center',
							opacity: interpolate(frame, [urlAt, urlAt + 1], [0, 1], clamp),
							scale: interpolate(frame, [urlAt, urlAt + 6], [0.6, 1], {...clamp, easing: snap, output: 'perceptual-scale'}),
						}}
					>
						<div style={{fontFamily, fontWeight: 900, fontSize: 64, lineHeight: 1, color: '#ffffff', backgroundColor: '#fa4c06', borderRadius: 16, padding: '10px 30px 14px'}}>barebones.ie</div>
					</div>
					<Sfx at={urlAt} src="window-open" volume={0.35} />
				</>
			)}
		</Window>
	);
};

export const FreeOffer = Interactive.create({Component: FreeOfferInner, layout: 'absolute-fill', schema: {}});
