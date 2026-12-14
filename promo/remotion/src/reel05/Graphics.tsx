// Reel 05 graphics. One card on the centre line (x 140–940, y 1112–1582), below the captions (y 1000–1090).
// Keyframes are frames from the card's start; the comments name the word each one lands on (global frame in brackets).
import {Audio} from '@remotion/media';
import React from 'react';
import {Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {CrunchWord} from '../CrunchWord';
import {clamp, fontFamily, out, snap} from '../Graphics';

const INK = '#1A1916';
const ORANGE = '#fa4c06';
const BONE = '#EDEBE6';
const GREY = '#CFCAC0';
const MUTED = '#8d877c';
const HIGHLIGHT = '#ffe94d';

// The real user count (2026-12-10). Shown as-is: rule 12, claims must be true.
export const USERS = 400;

// A sound at a frame. Our own synthesised set (sfx-reel05, make_sfx.py) or the Mixkit set.
export const Sfx: React.FC<{readonly at: number; readonly src: string; readonly volume: number}> = ({at, src, volume}) => (
	<Sequence from={at} durationInFrames={24} layout="none">
		<Audio src={staticFile(src.includes('/') ? `${src}.wav` : `sfx-mixkit/${src}.wav`)} volume={volume} />
	</Sequence>
);

// Pop-up card: snaps up in 6 frames, drops in 4. enter=false shows it fully on frame 0 (the hook), exit=false holds it to the end.
export const Card: React.FC<{readonly length: number; readonly enter?: boolean; readonly exit?: boolean; readonly children: React.ReactNode}> = ({length, enter = true, exit = true, children}) => {
	const f = useCurrentFrame();
	const a = enter ? 0 : -6;
	const b = exit ? length : 1e6;
	return (
		<>
			<div
				style={{
					position: 'absolute', left: 140, top: 1112, width: 800, height: 470, overflow: 'hidden',
					backgroundColor: BONE, border: `6px solid ${INK}`, borderRadius: 32, boxShadow: '0 30px 80px rgba(0,0,0,0.45)',
					opacity: interpolate(f, [a, a + 2, b - 4, b], [0, 1, 1, 0], clamp),
					scale: interpolate(f, [a, a + 6, b - 4, b], [0.7, 1, 1, 0.85], {...clamp, easing: snap, output: 'perceptual-scale'}),
					translate: interpolate(f, [a, a + 6, b - 4, b], ['0px 160px', '0px 0px', '0px 0px', '0px 120px'], {...clamp, easing: snap}),
				}}
			>
				{children}
			</div>
			{enter ? <Sfx at={0} src="window-open" volume={0.16} /> : null}
			{exit ? <Sfx at={length - 5} src="window-close" volume={0.2} /> : null}
		</>
	);
};

export const slam = (frame: number, at: number) => ({
	opacity: interpolate(frame, [at, at + 1], [0, 1], clamp),
	scale: interpolate(frame, [at, at + 4, at + 7], [1.35, 0.95, 1], {...clamp, easing: out, output: 'perceptual-scale' as const}),
	translate: interpolate(frame, [at + 3, at + 5, at + 7, at + 9], ['0px 0px', '-8px 4px', '6px -3px', '0px 0px'], clamp),
});

const txt = {position: 'absolute', fontFamily, fontWeight: 900, textTransform: 'uppercase', color: INK, lineHeight: 1} as const;

// ── "The Leaving Cert is in 24 weeks." (77) ─ 24 +38, weeks +58. Clock ticks the whole line.
export const Countdown: React.FC = () => {
	const f = useCurrentFrame();
	const ticks = Array.from({length: 13}, (_, i) => i * 6);
	const step = ticks.filter((t) => t <= f).length;
	return (
		<Card length={77} enter={false}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 34, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28}}>
				<div style={{position: 'relative', width: 150, height: 150, borderRadius: 75, border: `11px solid ${INK}`, backgroundColor: '#F7F6F2'}}>
					<div style={{position: 'absolute', left: 61, top: 61, width: 6, height: 6, borderRadius: 3, backgroundColor: INK}} />
					<div style={{position: 'absolute', left: 60, top: 12, width: 8, height: 53, borderRadius: 4, backgroundColor: ORANGE, transformOrigin: '4px 52px', rotate: `${step * 30}deg`}} />
				</div>
				<div style={{display: 'flex', alignItems: 'baseline', gap: 16, scale: interpolate(f, [38, 41, 46], [1, 1.1, 1], {...clamp, easing: out})}}>
					<div style={{fontFamily, fontWeight: 900, fontSize: 190, lineHeight: 0.85, color: ORANGE, letterSpacing: '-0.04em'}}>24</div>
					<div style={{fontFamily, fontWeight: 900, fontSize: 70, lineHeight: 1, color: INK}}>WEEKS</div>
				</div>
			</div>
			{/* 24 weeks as squares; from "24" they burn out from the end, one per tick */}
			<div style={{position: 'absolute', left: 45, top: 250, display: 'grid', gridTemplateColumns: 'repeat(12, 50px)', gap: 10}}>
				{Array.from({length: 24}, (_, i) => {
										const gone = 24 - i <= ticks.filter((t) => t >= 42 && t <= f).length;
					return <div key={i} style={{width: 50, height: 50, borderRadius: 10, backgroundColor: gone ? GREY : i < 4 ? INK : ORANGE}} />;
				})}
			</div>
			{ticks.map((t, i) => (
				<Sfx key={t} at={t} src={`sfx-reel05/${i % 2 ? 'tock' : 'tick'}`} volume={0.32} />
			))}
			<Sfx at={38} src="stamp" volume={0.28} />
		</Card>
	);
};

// ── "Put that highlighter down and get serious." (62) ─ highlighter +11, down +30, serious +46.
// Every line gets highlighted (the joke), the pen drops on "down", the highlights wash out on "serious".
const NOTE_W = [640, 560, 610, 480, 590];
export const Highlighter: React.FC = () => {
	const f = useCurrentFrame();
	const fall = interpolate(f, [30, 42], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
	const wash = interpolate(f, [46, 52], [1, 0], clamp);
	const line = Math.min(4, Math.floor(Math.max(0, f - 2) / 5.5));
	const head = interpolate(f, [2 + line * 5.5, 7 + line * 5.5], [0, 1], clamp);
	return (
		<Card length={62}>
			{NOTE_W.map((w, i) => {
				const hl = interpolate(f, [2 + i * 5.5, 7 + i * 5.5], [0, 1], clamp);
				return (
					<div key={i} style={{position: 'absolute', left: 80, top: 56 + i * 68, width: w, height: 40}}>
						<div style={{position: 'absolute', left: -14, top: 0, height: 40, borderRadius: 6, width: (w + 28) * hl, backgroundColor: HIGHLIGHT, opacity: 0.9 * wash}} />
						<div style={{position: 'absolute', left: 0, top: 12, width: w, height: 16, borderRadius: 8, backgroundColor: '#9d978c'}} />
					</div>
				);
			})}
			{/* the pen: a shape with no text, so it may tilt */}
			<div
				style={{
					position: 'absolute', width: 190, height: 52, left: 66 + NOTE_W[line] * head, top: 30 + line * 68,
					rotate: `${-35 + fall * 70}deg`, translate: `0px ${fall * 560}px`, opacity: 1 - fall, transformOrigin: '0% 50%',
				}}
			>
				<div style={{position: 'absolute', left: 0, top: 12, width: 34, height: 28, borderRadius: 4, backgroundColor: '#e8c800'}} />
				<div style={{position: 'absolute', left: 30, top: 0, width: 160, height: 52, borderRadius: 14, backgroundColor: HIGHLIGHT, border: `5px solid ${INK}`}} />
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', ...slam(f, 46)}}>
				<div style={{fontFamily, fontWeight: 900, fontSize: 86, lineHeight: 1, color: BONE, backgroundColor: INK, borderRadius: 18, padding: '18px 30px 22px'}}>GET SERIOUS</div>
			</div>
			<Sfx at={2} src="sfx-reel05/whoosh" volume={0.18} />
			<Sfx at={14} src="sfx-reel05/whoosh" volume={0.14} />
			<Sfx at={31} src="drop" volume={0.4} />
			<Sfx at={46} src="stamp" volume={0.45} />
		</Card>
	);
};

// ── "Learn the questions that actually come up first with Crunch Mode." (100)
// actually +31 (underline draws), come up +51 (IMPORTANT), Crunch +72 (CRUNCH slams in).
const POINTS = ['Light stage splits water, frees O₂', 'Dark stage turns CO₂ into glucose', 'Limited by light, CO₂, temperature'];
export const Important: React.FC = () => {
	const f = useCurrentFrame();
	const away = interpolate(f, [70, 75], [0, 1], clamp);
	const dim = interpolate(f, [44, 50], [1, 0.4], clamp);
	return (
		<Card length={100}>
			<div style={{position: 'absolute', inset: 0, opacity: 1 - away, scale: String(1 - away * 0.12)}}>
				<div style={{...txt, left: 56, top: 40, fontSize: 30, fontWeight: 800, letterSpacing: '0.06em', color: MUTED}}>Photosynthesis · notes</div>
				{POINTS.map((p, i) => (
					<div key={i} style={{position: 'absolute', left: 56, top: 168 + i * 96, fontFamily, fontWeight: 800, fontSize: 40, lineHeight: 1, color: INK, whiteSpace: 'nowrap', opacity: i ? dim : 1}}>
						{p}
					</div>
				))}
				<div style={{position: 'absolute', left: 50, top: 218, height: 10, borderRadius: 5, backgroundColor: ORANGE, width: interpolate(f, [31, 40], [0, 660], {...clamp, easing: out})}} />
				<div style={{...txt, left: 56, top: 96, fontSize: 56, color: ORANGE, letterSpacing: '0.02em', ...slam(f, 47), transformOrigin: '0% 50%'}}>Important</div>
			</div>
			<div style={{position: 'absolute', left: 50, top: 115, ...slam(f, 72)}}>
				<CrunchWord style={{width: 700, height: 230}} />
			</div>
			<Sfx at={31} src="sfx-reel05/whoosh" volume={0.22} />
			<Sfx at={47} src="drop" volume={0.42} />
			<Sfx at={72} src="stamp" volume={0.55} />
		</Card>
	);
};

// ── "It grades everything on the course by how likely it is to come up. / then hides the rest so you stay focused." (165)
// grades +8 (meters fill row by row), likely +63 (top rows flagged), [cut +101] hides +109 (Crunch switch on),
// the rest +112–124 (low rows vanish), +124 the kept rows close up, focused +151 (focus brackets snap on).
const ROWS = [
	{w: 520, v: 4}, {w: 430, v: 1}, {w: 480, v: 2}, {w: 540, v: 4}, {w: 390, v: 1},
	{w: 500, v: 1}, {w: 450, v: 2}, {w: 510, v: 3}, {w: 420, v: 1}, {w: 470, v: 1},
];
const KEEP = ROWS.map((r) => r.v >= 3);
export const CrunchNotes: React.FC = () => {
	const f = useCurrentFrame();
	const on = interpolate(f, [109, 114], [0, 1], {...clamp, easing: snap});
	const close = interpolate(f, [124, 132], [0, 1], {...clamp, easing: snap});
	const flag = interpolate(f, [63, 66], [0, 1], clamp);
	return (
		<Card length={165}>
			<div style={{...txt, left: 44, top: 36, fontSize: 38}}>Biology notes</div>
			<div style={{position: 'absolute', right: 40, top: 26, display: 'flex', alignItems: 'center', gap: 16}}>
				<CrunchWord style={{width: 150, height: 44}} color={on > 0.5 ? ORANGE : MUTED} />
				<div style={{position: 'relative', width: 96, height: 54, borderRadius: 27, backgroundColor: on > 0.5 ? ORANGE : GREY}}>
					<div style={{position: 'absolute', top: 6, left: 6 + on * 42, width: 42, height: 42, borderRadius: 21, backgroundColor: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,0.3)'}} />
				</div>
			</div>
			{ROWS.map((r, i) => {
				const slot = KEEP.slice(0, i).filter(Boolean).length; // kept rows close up into slots 0, 1, 2
				const y = KEEP[i] ? interpolate(close, [0, 1], [108 + i * 34, 120 + slot * 70]) : 108 + i * 34;
				const gone = KEEP[i] ? 0 : interpolate(f, [112 + i * 0.8, 120 + i * 0.8], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
				const meter = interpolate(f, [8 + i * 4.5, 12 + i * 4.5], [0, 1], {...clamp, easing: snap});
				const big = KEEP[i] ? 1 + close * 0.35 : 1;
				return (
					<div
						key={i}
						style={{
							position: 'absolute', left: 44, top: y, width: 712, height: 24, display: 'flex', alignItems: 'center', gap: 20,
							opacity: interpolate(f, [2 + i, 4 + i], [0, 1], clamp) * (1 - gone),
							scale: KEEP[i] ? `${big}` : `${1 + gone * 0.15} ${1 - gone}`, transformOrigin: '0% 50%',
							filter: gone ? `blur(${gone * 8}px)` : undefined,
						}}
					>
						<div style={{width: 14, height: 14, borderRadius: 7, backgroundColor: KEEP[i] && flag > 0.5 ? ORANGE : '#B3ADA2'}} />
						<div style={{width: r.w * (KEEP[i] ? 1 / big : 1), height: 14, borderRadius: 7, backgroundColor: KEEP[i] && flag > 0.5 ? INK : '#B9B3A8'}} />
						<div style={{marginLeft: 'auto', display: 'flex', gap: 5, scale: String(meter)}}>
							{[1, 2, 3, 4].map((s) => (
								<div key={s} style={{width: 22 / big, height: 18 / big, borderRadius: 4, backgroundColor: s <= r.v ? (r.v >= 3 ? ORANGE : MUTED) : '#DDD9D0'}} />
							))}
						</div>
					</div>
				);
			})}
			{/* focus brackets round the kept rows */}
			<div
				style={{
					position: 'absolute', left: 24, top: 92, width: 752, height: 216,
					opacity: interpolate(f, [151, 152], [0, 1], clamp),
					scale: interpolate(f, [151, 157], [1.25, 1], {...clamp, easing: snap, output: 'perceptual-scale'}),
				}}
			>
				{[[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y]) => (
					<div
						key={`${x}${y}`}
						style={{
							position: 'absolute', width: 60, height: 60, [x ? 'right' : 'left']: 0, [y ? 'bottom' : 'top']: 0,
							[`border${y ? 'Bottom' : 'Top'}`]: `10px solid ${ORANGE}`, [`border${x ? 'Right' : 'Left'}`]: `10px solid ${ORANGE}`,
							[`border${y ? 'Bottom' : 'Top'}${x ? 'Right' : 'Left'}Radius`]: 18,
						}}
					/>
				))}
			</div>
			{ROWS.map((_, i) => (
				<Sfx key={i} at={Math.round(8 + i * 4.5)} src="tick" volume={0.14} />
			))}
			<Sfx at={63} src="drop" volume={0.3} />
			<Sfx at={109} src="sfx-reel05/toggle" volume={0.55} />
			<Sfx at={112} src="sfx-reel05/whoosh" volume={0.3} />
			<Sfx at={151} src="stamp" volume={0.32} />
		</Card>
	);
};

// ── "Free now until a thousand users." (51, held to the last frame) ─ Free +1, until +15, thousand +27, users +40.
export const UsersCounter: React.FC<{readonly users?: number}> = ({users = USERS}) => {
	const f = useCurrentFrame();
	const n = Math.round(interpolate(f, [12, 40], [0, users], {...clamp, easing: out}));
	return (
		<Card length={51} exit={false}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 24, display: 'flex', justifyContent: 'center', ...slam(f, 1)}}>
				<div style={{fontFamily, fontWeight: 900, fontSize: 200, lineHeight: 0.9, color: ORANGE, letterSpacing: '-0.02em'}}>FREE</div>
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 238, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 14, opacity: interpolate(f, [10, 12], [0, 1], clamp)}}>
				<div style={{fontFamily, fontWeight: 900, fontSize: 110, lineHeight: 1, color: INK, fontVariantNumeric: 'tabular-nums', minWidth: 200, textAlign: 'right'}}>{n}</div>
				<div style={{fontFamily, fontWeight: 900, fontSize: 52, lineHeight: 1, color: MUTED}}>/ 1,000 USERS</div>
			</div>
			<div style={{position: 'absolute', left: 50, width: 700, top: 378, height: 36, borderRadius: 18, backgroundColor: '#DDD9D0', overflow: 'hidden', opacity: interpolate(f, [10, 12], [0, 1], clamp)}}>
				<div style={{height: '100%', borderRadius: 18, backgroundColor: ORANGE, width: `${(n / 1000) * 100}%`}} />
			</div>
			<Sfx at={1} src="stamp" volume={0.5} />
			{[12, 14, 16, 18, 21, 24, 28, 33, 39].map((t) => (
				<Sfx key={t} at={t} src="sfx-reel05/tick" volume={0.16} />
			))}
		</Card>
	);
};
