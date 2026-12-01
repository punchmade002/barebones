// Full-screen beats for Reel 02b. Each grows out of the split window (x 40–940, y 1115–1555) to cover the
// whole frame, then lays its content out in Instagram's safe area: x 40–940, y 240–1590, keeping y 970–1110 clear
// for the captions. Keyframes are frames from the graphic's start, on the same words as Graphics02.
import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import React from 'react';
import {CrunchBanner, Sfx, clamp, fontFamily, out, snap, stamp} from './Graphics';
import {RANKED, SHUFFLED, VALUE} from './Graphics02';

const INK = '#1A1916';
const ORANGE = '#fa4c06';
const MUTED = '#8d877c';
const BOX = {left: 40, top: 1115, width: 900, height: 440};

const FullScreen: React.FC<{readonly at: number; readonly children: React.ReactNode}> = ({at, children}) => {
	const frame = useCurrentFrame();
	const p = interpolate(frame, [at, at + 7], [0, 1], {...clamp, easing: snap});
	return (
		<>
			<div
				style={{
					position: 'absolute', backgroundColor: '#EDEBE6',
					left: BOX.left * (1 - p), top: BOX.top * (1 - p), width: BOX.width + (1080 - BOX.width) * p, height: BOX.height + (1920 - BOX.height) * p,
					borderRadius: Math.max(0, 32 * (1 - p)), border: `${Math.max(0, 6 * (1 - p))}px solid ${INK}`,
					opacity: interpolate(frame, [at, at + 1], [0, 1], clamp),
				}}
			/>
			<div style={{position: 'absolute', inset: 0, opacity: interpolate(frame, [at + 5, at + 8], [0, 1], clamp)}}>{children}</div>
			<Sfx at={at} src="success" volume={0.4} />
		</>
	);
};

// ── "Crunch Mode ranks everything on the Leaving Cert from most to least valuable." (123 frames) ─
const ROW = 110;
const FullRankingInner: React.FC = () => {
	const frame = useCurrentFrame();
	const sort = interpolate(frame, [18, 30], [0, 1], {...clamp, easing: snap});
	return (
		<FullScreen at={4}>
			{RANKED.map((name, i) => (
				<div
					key={name}
					style={{
						position: 'absolute', left: 40, width: 740, height: ROW - 20, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 10,
						top: 270 + (SHUFFLED[i] + (i - SHUFFLED[i]) * sort) * ROW,
						opacity: interpolate(frame, [9 + i * 2, 11 + i * 2], [0, 1], clamp),
						scale: interpolate(frame, [9 + i * 2, 14 + i * 2], [0.6, 1], {...clamp, easing: snap, output: 'perceptual-scale'}),
					}}
				>
					<div style={{fontFamily, fontWeight: 900, fontSize: 46, lineHeight: 1, color: INK, textTransform: 'uppercase', letterSpacing: '-0.01em'}}>{name}</div>
					<div style={{height: 22, borderRadius: 11, backgroundColor: '#DDD9D0', overflow: 'hidden'}}>
						<div style={{width: `${VALUE[i] * 100}%`, height: '100%', borderRadius: 11, backgroundColor: i < 4 ? ORANGE : '#CFCAC0'}} />
					</div>
				</div>
			))}
			<div style={{position: 'absolute', left: 810, width: 130, top: 270, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: 36, lineHeight: 1, color: ORANGE, ...stamp(frame, 77)}}>▲<br />MOST</div>
			<div
				style={{
					position: 'absolute', left: 872, width: 6, top: 360, height: interpolate(frame, [77, 91], [0, 470], {...clamp, easing: out}), borderRadius: 3,
					background: `linear-gradient(${ORANGE}, #CFCAC0)`,
				}}
			/>
			<div style={{position: 'absolute', left: 810, width: 130, top: 860, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: 36, lineHeight: 1, color: MUTED, ...stamp(frame, 91)}}>LEAST<br />▼</div>
			<CrunchBanner
				style={{
					left: 40, width: 900, top: 1180, height: 170, boxSizing: 'border-box',
					translate: interpolate(frame, [12, 19], ['-1100px 0px', '0px 0px'], {...clamp, easing: snap}),
				}}
			/>
			<div style={{position: 'absolute', left: 40, width: 900, top: 1385, textAlign: 'center', fontFamily, fontWeight: 800, fontSize: 28, letterSpacing: '0.06em', color: MUTED, opacity: interpolate(frame, [34, 38], [0, 1], clamp)}}>
				BIOLOGY · RANKED BY CRUNCH MODE
			</div>
			<Sfx at={18} src="window-close" volume={0.35} />
			<Sfx at={77} src="stamp" volume={0.4} />
			<Sfx at={91} src="drop" volume={0.4} />
		</FullScreen>
	);
};

export const FullRanking = Interactive.create({Component: FullRankingInner, layout: 'absolute-fill', schema: {}});

// ── "then the notes worth the least completely disappear." (82 frames) ───────────────────────
// least +31, completely disappear +43…58. Hidden notes come back with one tap in the app (CRUNCH_MODE.md).
const NOTE_LINES = [820, 640, 760, 860, 560, 700, 610, 800, 520, 740].map((w, i) => ({w, keep: ![1, 4, 6, 8].includes(i)}));
const FullNotesInner: React.FC = () => {
	const frame = useCurrentFrame();
	const gone = interpolate(frame, [43, 58], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
	const close = interpolate(frame, [56, 64], [0, 1], {...clamp, easing: snap});
	const flag = interpolate(frame, [31, 34], [0, 1], clamp);
	return (
		<FullScreen at={4}>
			<div style={{position: 'absolute', left: 40, top: 250, fontFamily, fontWeight: 900, fontSize: 50, color: INK}}>PHOTOSYNTHESIS · NOTES</div>
			{NOTE_LINES.map((l, i) => {
				const keptAbove = NOTE_LINES.slice(0, i).filter((x) => x.keep).length;
				return (
					<div
						key={i}
						style={{
							position: 'absolute', left: 40, top: 350 + (i + (keptAbove - i) * close) * 60, display: 'flex', alignItems: 'center', gap: 20,
							opacity: interpolate(frame, [9 + i, 11 + i], [0, 1], clamp) * (l.keep ? 1 : 1 - gone),
							scale: l.keep ? undefined : `${1 + gone * 0.15} ${1 - gone}`,
							filter: l.keep ? undefined : `blur(${gone * 10}px)`,
						}}
					>
						<div style={{width: 22, height: 22, borderRadius: 11, boxSizing: 'border-box', backgroundColor: l.keep ? ORANGE : 'transparent', border: `5px solid ${l.keep ? ORANGE : '#B3ADA2'}`}} />
						<div style={{width: l.w * 0.98, height: 26, borderRadius: 13, backgroundColor: !l.keep && flag > 0.5 ? '#f3b9a0' : '#B9B3A8'}} />
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 40, width: 900, top: 1170, textAlign: 'center', whiteSpace: 'nowrap', rotate: '-3deg', ...stamp(frame, 62)}}>
				<span style={{fontFamily, fontWeight: 900, fontSize: 70, color: '#ffffff', backgroundColor: INK, borderRadius: 16, padding: '4px 28px 10px'}}>JUST WHAT COUNTS</span>
			</div>
			<div style={{position: 'absolute', left: 40, width: 900, top: 1330, textAlign: 'center', fontFamily, fontWeight: 800, fontSize: 32, color: MUTED, opacity: interpolate(frame, [66, 70], [0, 1], clamp)}}>
				Hidden notes come back with one tap
			</div>
			<Sfx at={31} src="tick" volume={0.4} />
			<Sfx at={43} src="window-close" volume={0.45} />
			<Sfx at={62} src="stamp" volume={0.35} />
		</FullScreen>
	);
};

export const FullNotes = Interactive.create({Component: FullNotesInner, layout: 'absolute-fill', schema: {}});

// ── "It's free until next Friday at barebones.ie." (81 frames) ────────────────────────────────
// free +12, Friday +34, barebones.ie +50.
const FullFreeInner: React.FC = () => {
	const frame = useCurrentFrame();
	const price = Math.round(interpolate(frame, [5, 12], [50, 0], {...clamp, easing: Easing.in(Easing.quad)}));
	return (
		<FullScreen at={2}>
			<div
				style={{
					position: 'absolute', left: 150, top: 380, width: 780, height: 440, backgroundColor: INK, borderRadius: 40,
					rotate: interpolate(frame, [2, 9, 12, 15, 20], ['-16deg', '-6deg', '-6deg', '-2deg', '-6deg'], {...clamp, easing: out}),
				}}
			>
				<div style={{position: 'absolute', left: 50, top: 190, width: 64, height: 64, borderRadius: 32, backgroundColor: '#EDEBE6'}} />
				<div style={{position: 'absolute', left: 170, top: 50, fontFamily, fontWeight: 800, fontSize: 48, letterSpacing: '0.08em', color: '#CFCAC0'}}>PRICE</div>
				<div
					style={{
						position: 'absolute', left: 164, top: 110, fontFamily, fontWeight: 900, fontSize: 280, lineHeight: 1, fontVariantNumeric: 'tabular-nums',
						color: price === 0 ? ORANGE : '#EDEBE6', scale: interpolate(frame, [12, 15, 19], [1, 1.25, 1], {...clamp, easing: out}),
					}}
				>
					€{price}
				</div>
			</div>
			<div
				style={{
					position: 'absolute', left: 190, width: 600, top: 1150, borderRadius: 26, overflow: 'hidden', border: `8px solid ${INK}`, backgroundColor: '#F7F6F2',
					opacity: interpolate(frame, [34, 35], [0, 1], clamp),
					translate: interpolate(frame, [34, 39, 42, 44], ['0px -500px', '0px 14px', '0px -6px', '0px 0px'], {...clamp, easing: out}),
				}}
			>
				<div style={{backgroundColor: ORANGE, color: '#EDEBE6', fontFamily, fontWeight: 900, fontSize: 40, textAlign: 'center', padding: '10px 0'}}>SIGN UP BEFORE</div>
				<div style={{fontFamily, fontWeight: 900, fontSize: 120, lineHeight: 1, textAlign: 'center', color: INK, padding: '20px 0 26px'}}>FRIDAY</div>
			</div>
			<div
				style={{
					position: 'absolute', left: 40, width: 900, top: 1455, display: 'flex', justifyContent: 'center',
					opacity: interpolate(frame, [50, 51], [0, 1], clamp),
					scale: interpolate(frame, [50, 56], [0.6, 1], {...clamp, easing: snap, output: 'perceptual-scale'}),
				}}
			>
				<div style={{fontFamily, fontWeight: 900, fontSize: 92, lineHeight: 1, color: '#ffffff', backgroundColor: ORANGE, borderRadius: 20, padding: '10px 36px 16px'}}>barebones.ie</div>
			</div>
			{[6, 8, 9, 10, 11].map((f) => (
				<Sfx key={f} at={f} src="tick" volume={0.3} />
			))}
			<Sfx at={12} src="stamp" volume={0.45} />
			<Sfx at={38} src="drop" volume={0.5} />
			<Sfx at={50} src="window-open" volume={0.35} />
		</FullScreen>
	);
};

export const FullFree = Interactive.create({Component: FullFreeInner, layout: 'absolute-fill', schema: {}});
