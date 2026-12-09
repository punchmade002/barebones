// V2 "Graphics-first explainer". One global clock (30 fps, 482 frames). The speaker is a footage layer that starts full-frame for the
// hook, then morphs into a circle at the bottom (y 1240-1570) while a bone-coloured full-screen graphic stage takes over above the
// captions. The caption pill never moves (bottom 720, as in Reel 02). Graphics swap in place under one persistent CRUNCH header.
import {Video} from '@remotion/media';
import type {Caption} from '@remotion/captions';
import React from 'react';
import {AbsoluteFill, Easing, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {BrandCaptions} from '../BrandCaptions';
import {CrunchWord} from '../CrunchWord';
import {Sfx, clamp, fontFamily, out, snap} from '../Graphics';
import {RANKED, SHUFFLED, VALUE} from '../Graphics02';
import {Wordmark} from '../Wordmark';

const INK = '#1A1916';
const BONE = '#EDEBE6';
const ORANGE = '#fa4c06';
const GREY = '#CFCAC0';
const MUTED = '#8d877c';
const TAN = 'sepia(0.22) saturate(1.35) brightness(0.92) contrast(1.04)';

export const V2_FRAMES = 482;

// Six shots from take02.mp4: output start, source trim, length (frames). Same cuts as Reel 02.
const SHOTS = [
	{start: 0, trim: 72, dur: 80},
	{start: 80, trim: 198, dur: 123},
	{start: 203, trim: 476, dur: 50},
	{start: 253, trim: 613, dur: 66},
	{start: 319, trim: 751, dur: 82},
	{start: 401, trim: 907, dur: 81},
] as const;

const c = (text: string, startMs: number, endMs: number, pageBreakAfter = false): Caption => ({text: ' ' + text, startMs, endMs, timestampMs: null, confidence: null, ...(pageBreakAfter ? {pageBreakAfter: true} : {})}) as Caption;
const CAPTIONS: Caption[][] = [
	[c('Don’t', 2470, 2580), c('waste', 2580, 2860), c('your', 2860, 3080), c('money', 3080, 3380, true), c('on', 3380, 3520), c('grinds', 3520, 4040, true), c('until', 4040, 4260), c('you’ve', 4260, 4520), c('tried', 4520, 4740), c('this.', 4740, 4940, true)],
	[c('Crunch', 6680, 6890), c('Mode', 6890, 7120), c('ranks', 7120, 7400, true), c('everything', 7400, 7990), c('on', 7990, 8100), c('the', 8100, 8250), c('Leaving', 8250, 8660), c('Cert', 8660, 9020, true), c('from', 9020, 9170), c('most', 9170, 9450), c('to', 9450, 9620), c('least', 9620, 10020), c('valuable.', 10020, 10710, true)],
	[c('then', 15910, 16090), c('cut', 16090, 16310, true), c('what', 16310, 16600), c('you', 16600, 16820), c('don’t', 16820, 17180), c('need.', 17180, 17500, true)],
	[c('You', 20530, 20710), c('just', 20710, 20910), c('choose', 20910, 21350, true), c('how', 21350, 21570), c('much', 21570, 21860), c('time', 21860, 22170), c('to', 22170, 22290), c('save.', 22290, 22640, true)],
	[c('then', 25130, 25220), c('the', 25220, 25380), c('notes', 25380, 25640, true), c('worth', 25640, 25920), c('the', 25920, 26080), c('least', 26080, 26490, true), c('completely', 26490, 27130), c('disappear.', 27130, 27800, true)],
	[c('It’s', 30310, 30650), c('free', 30650, 30690, true), c('until', 30690, 31010), c('next', 31010, 31390), c('Friday', 31390, 31680, true), c('at', 31680, 31910), c('barebones.ie', 31910, 32700, true)],
];
// Captions sit inside a Sequence, so their clock starts at the shot's first frame: shift source ms to shot-local ms.
const shift = (caps: Caption[], trim: number): Caption[] => caps.map((k) => ({...k, startMs: k.startMs - (trim / 30) * 1000, endMs: k.endMs - (trim / 30) * 1000}));

const lerp = (f: number, a: number, b: number, x: number, y: number, e: (t: number) => number = out) => interpolate(f, [a, b], [x, y], {...clamp, easing: e});
const pop = (f: number, at: number, dur = 6) => ({
	opacity: lerp(f, at, at + 1, 0, 1),
	scale: interpolate(f, [at, at + dur], [0.6, 1], {...clamp, easing: snap, output: 'perceptual-scale' as const}),
});

// ── The speaker: full-frame for the hook, then a circle at the bottom centre (x 540, y 1240-1570) ─────────────
const SIZE = 330;
const Speaker: React.FC = () => {
	const f = useCurrentFrame();
	const p = lerp(f, 34, 45, 0, 1);
	const w = interpolate(p, [0, 1], [1080, SIZE]);
	const h = interpolate(p, [0, 1], [1920, SIZE]);
	const cy = interpolate(p, [0, 1], [960, 1405]);
	const s = interpolate(p, [0, 1], [1, 0.55]);
	const fx = interpolate(p, [0, 1], [540, 545]);
	const fy = interpolate(p, [0, 1], [960, 650]);
	return (
		<div
			style={{
				position: 'absolute', left: 540 - w / 2, top: cy - h / 2, width: w, height: h, overflow: 'hidden', borderRadius: p * (SIZE / 2),
				boxShadow: `0 0 0 ${8 * p}px ${INK}, 0 ${16 * p}px ${40 * p}px rgba(26,25,22,0.35)`,
			}}
		>
			<div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '0 0', transform: `translate(${w / 2 - fx * s}px, ${h / 2 - fy * s}px) scale(${s})`}}>
				{SHOTS.map((sh, i) => (
					<Sequence key={i} from={sh.start} durationInFrames={sh.dur} layout="none" name={`Shot ${i + 1}`}>
						<Video src={staticFile('take02.mp4')} trimBefore={sh.trim} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover', filter: TAN}} />
					</Sequence>
				))}
			</div>
		</div>
	);
};

// ── Stage helpers ──────────────────────────────────────────────────────────────────────────────────────────
// A scene that snaps in at `a` and eases away at `b` (scale + fade in place, no sliding).
const Scene: React.FC<{readonly a: number; readonly b: number; readonly children: React.ReactNode}> = ({a, b, children}) => {
	const f = useCurrentFrame();
	if (f < a - 1 || f > b + 1) return null;
	const opacity = lerp(f, a, a + 3, 0, 1) * lerp(f, b - 5, b, 1, 0);
	const scale = interpolate(f, [a, a + 7], [0.93, 1], {...clamp, easing: snap}) * lerp(f, b - 5, b, 1, 0.95);
	return <div style={{position: 'absolute', inset: 0, opacity, scale, transformOrigin: '540px 640px'}}>{children}</div>;
};

const Pill: React.FC<{readonly style?: React.CSSProperties; readonly bg?: string; readonly color?: string; readonly size: number; readonly children: React.ReactNode}> = ({style, bg = ORANGE, color = '#fff', size, children}) => (
	<div style={{position: 'absolute', left: 0, right: 0, display: 'flex', justifyContent: 'center', ...style}}>
		<div style={{fontFamily, fontWeight: 900, fontSize: size, lineHeight: 1, color, backgroundColor: bg, borderRadius: size * 0.22, padding: `${size * 0.13}px ${size * 0.38}px ${size * 0.2}px`, whiteSpace: 'nowrap', textTransform: 'uppercase'}}>{children}</div>
	</div>
);

const centred: React.CSSProperties = {position: 'absolute', left: 0, right: 0, textAlign: 'center', fontFamily, fontWeight: 900, textTransform: 'uppercase', color: INK, letterSpacing: '-0.015em'};

// ── 1. Grinds bill: "Don't waste your money on grinds until you've tried this." (g 34-72) ───────────────────
const Bill: React.FC = () => {
	const f = useCurrentFrame();
	const euros = Math.round(lerp(f, 40, 62, 0, 1500) / 10) * 10;
	return (
		<Scene a={38} b={70}>
			<div style={{...centred, top: 330, fontSize: 270, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>€{euros.toLocaleString('en-IE')}</div>
			<Pill style={{top: 650, ...pop(f, 46) as object}} size={76}>A year of grinds</Pill>
			<div style={{...centred, top: 790, fontSize: 32, fontWeight: 800, color: '#6b6760', letterSpacing: '0.03em', opacity: lerp(f, 52, 56, 0, 1)}}>
				Estimate · €50/hr · weekly · 30 weeks
			</div>
			{[41, 44, 47, 50, 53, 56, 59].map((t) => <Sfx key={t} at={t} src="tick" volume={0.25} />)}
			<Sfx at={46} src="stamp" volume={0.4} />
		</Scene>
	);
};

// ── 2. CRUNCH word: lands big on "this", then shrinks into the header it keeps until the offer ──────────────
const Crunch: React.FC = () => {
	const f = useCurrentFrame();
	if (f < 69 || f > 407) return null;
	const m = lerp(f, 82, 94, 0, 1);
	const w = interpolate(m, [0, 1], [880, 560]);
	const h = interpolate(m, [0, 1], [240, 118]);
	const cy = interpolate(m, [0, 1], [560, 330]);
	const gone = lerp(f, 399, 406, 1, 0);
	return (
		<div style={{position: 'absolute', left: 540 - w / 2, top: cy - h / 2, ...pop(f, 70, 7), opacity: lerp(f, 70, 71, 0, 1) * gone}}>
			<CrunchWord style={{width: w, height: h}} />
		</div>
	);
};

// ── 3. Ranking + cut: "ranks everything … from most to least valuable" then "cut what you don't need" (g 82-255) ─
const Y0 = 424;
const ROWH = 84;
const rowTop = (i: number) => Y0 + i * ROWH + (i >= 4 ? 22 : 0);
const RANKNUM = ['1', '2', '3', '4', '33', '34'];
const RankCut: React.FC = () => {
	const f = useCurrentFrame();
	const sort = lerp(f, 98, 112, 0, 1, snap);
	const cutW = lerp(f, 210, 219, 0, 940);
	const fall = lerp(f, 232, 244, 0, 1, Easing.in(Easing.cubic));
	const kept = lerp(f, 244, 248, 0, 1);
	return (
		<Scene a={84} b={254}>
			{RANKED.map((name, i) => {
				const slot = SHUFFLED[i];
				const y = Y0 + (slot + (i - slot) * sort) * ROWH + (sort > 0.5 && i >= 4 ? 22 : 0);
				const dropped = i >= 4;
				return (
					<div
						key={name}
						style={{
							position: 'absolute', left: 70, width: 940, top: y, height: 72,
							opacity: lerp(f, 84 + slot * 2, 86 + slot * 2, 0, 1) * (dropped ? 1 - fall : 1),
							scale: interpolate(f, [84 + slot * 2, 90 + slot * 2], [0.6, 1], {...clamp, easing: snap, output: 'perceptual-scale'}),
							translate: dropped ? `0px ${fall * 280}px` : undefined, filter: dropped ? `blur(${fall * 6}px)` : undefined,
						}}
					>
						<div style={{position: 'absolute', left: 0, top: 4, width: 68, height: 62, borderRadius: 14, backgroundColor: INK, color: BONE, fontFamily, fontWeight: 900, fontSize: RANKNUM[i].length > 1 ? 34 : 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{RANKNUM[i]}</div>
						<div style={{position: 'absolute', left: 90, top: 0, fontFamily, fontWeight: 900, fontSize: 40, lineHeight: 1.1, color: INK, textTransform: 'uppercase', letterSpacing: '-0.01em', whiteSpace: 'nowrap'}}>{name}</div>
						<div style={{position: 'absolute', left: 90, right: 0, top: 48, height: 20, borderRadius: 10, backgroundColor: '#DDD9D0', overflow: 'hidden'}}>
							<div style={{width: `${VALUE[i] * lerp(f, 100 + i * 3, 128 + i * 3, 0, 1) * 100}%`, height: '100%', borderRadius: 10, backgroundColor: i < 4 ? ORANGE : GREY}} />
						</div>
						{i === 0 ? (
							<div style={{position: 'absolute', right: 0, top: 0, ...pop(f, 157, 7), transformOrigin: 'right center'}}>
								<div style={{fontFamily, fontWeight: 900, fontSize: 28, lineHeight: 1, color: '#fff', backgroundColor: ORANGE, borderRadius: 9, padding: '6px 14px 9px', whiteSpace: 'nowrap'}}>▲ MOST VALUABLE</div>
							</div>
						) : null}
						{i === 5 ? (
							<div style={{position: 'absolute', right: 0, top: 0, ...pop(f, 171, 7), transformOrigin: 'right center'}}>
								<div style={{fontFamily, fontWeight: 900, fontSize: 28, lineHeight: 1, color: INK, backgroundColor: GREY, borderRadius: 9, padding: '6px 14px 9px', whiteSpace: 'nowrap'}}>LEAST ▼</div>
							</div>
						) : null}
						{i === 3 ? (
							<div style={{position: 'absolute', right: 0, top: 0, opacity: kept, scale: lerp(f, 244, 250, 0.6, 1, snap), transformOrigin: 'right center'}}>
								<div style={{fontFamily, fontWeight: 900, fontSize: 28, lineHeight: 1, color: '#fff', backgroundColor: INK, borderRadius: 9, padding: '6px 14px 9px', whiteSpace: 'nowrap'}}>KEEP ▲</div>
							</div>
						) : null}
					</div>
				);
			})}
			{/* the cut line sweeps across the gap between #4 and #33 */}
			<div style={{position: 'absolute', left: 70, top: rowTop(4) - 14, width: cutW, height: 0, borderTop: `6px dashed ${ORANGE}`, opacity: lerp(f, 247, 252, 1, 0)}} />
			<div style={{...centred, top: 968, fontSize: 24, fontWeight: 800, color: MUTED, letterSpacing: '0.07em', opacity: lerp(f, 100, 104, 0, 1) * lerp(f, 228, 232, 1, 0)}}>Biology · 6 of 35 chapters shown</div>
			{[84, 86, 88, 90, 92, 94].map((t) => <Sfx key={t} at={t} src="tick" volume={0.3} />)}
			<Sfx at={98} src="window-close" volume={0.35} />
			<Sfx at={157} src="stamp" volume={0.35} />
			<Sfx at={171} src="drop" volume={0.4} />
			<Sfx at={210} src="window-open" volume={0.22} />
			<Sfx at={232} src="drop" volume={0.45} />
		</Scene>
	);
};

// ── 4. Target slider: "You just choose how much time to save." (g 253-321) ─────────────────────────────────
const GRADES = [['H4', 60], ['H3', 70], ['H2', 80], ['H1', 90]] as const;
const Slider: React.FC = () => {
	const f = useCurrentFrame();
	const target = lerp(f, 267, 295, 100, 70, Easing.inOut(Easing.cubic));
	const x = (g: number) => 130 + ((g - 55) / 45) * 820;
	return (
		<Scene a={253} b={320}>
			<div style={{...centred, top: 436, fontSize: 64, lineHeight: 1}}>Your target grade</div>
			<div style={{position: 'absolute', left: x(55), width: x(100) - x(55), top: 560, height: 22, borderRadius: 11, backgroundColor: '#DDD9D0'}} />
			<div style={{position: 'absolute', left: x(55), width: x(target) - x(55), top: 560, height: 22, borderRadius: 11, backgroundColor: ORANGE}} />
			{GRADES.map(([g, v]) => (
				<div key={v} style={{position: 'absolute', left: x(v) - 60, width: 120, top: 620, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: 40, color: MUTED}}>{g}</div>
			))}
			<div style={{position: 'absolute', left: x(target) - 38, top: 533, width: 76, height: 76, borderRadius: 38, backgroundColor: INK, border: `9px solid ${ORANGE}`, boxSizing: 'border-box', scale: interpolate(f, [265, 268, 295, 298], [1, 1.2, 1.2, 1], clamp)}} />
			<div style={{...centred, top: 706, fontSize: 38, lineHeight: 1, color: '#6b6760', letterSpacing: '0.03em'}}>Study time</div>
			<div style={{position: 'absolute', left: 130, width: 820, top: 758, height: 80, borderRadius: 16, backgroundColor: '#DDD9D0', overflow: 'hidden'}}>
				<div style={{height: '100%', borderRadius: 16, backgroundColor: INK, width: `${lerp(f, 267, 297, 100, 42, Easing.inOut(Easing.cubic))}%`}} />
			</div>
			<Pill style={{top: 876, ...pop(f, 308) as object}} size={64}>Time saved</Pill>
			{[270, 275, 280, 285, 290].map((t) => <Sfx key={t} at={t} src="tick" volume={0.3} />)}
			<Sfx at={253} src="success" volume={0.3} />
			<Sfx at={308} src="stamp" volume={0.45} />
		</Scene>
	);
};

// ── 5. Notes vanish: "then the notes worth the least completely disappear." (g 319-403) ─────────────────────
const LINES = [
	{w: 640, keep: true}, {w: 520, keep: false}, {w: 700, keep: true},
	{w: 450, keep: false}, {w: 600, keep: true}, {w: 560, keep: false},
];
const Notes: React.FC = () => {
	const f = useCurrentFrame();
	const gone = lerp(f, 362, 377, 0, 1, Easing.in(Easing.cubic));
	const close = lerp(f, 374, 384, 0, 1, snap);
	const flag = lerp(f, 350, 353, 0, 1);
	return (
		<Scene a={319} b={402}>
			<div style={{position: 'absolute', left: 100, width: 880, top: 428, height: 540, boxSizing: 'border-box', backgroundColor: '#F7F6F2', border: `6px solid ${INK}`, borderRadius: 28}} />
			<div style={{...centred, top: 452, fontSize: 40, lineHeight: 1}}>Photosynthesis · notes</div>
			{LINES.map((l, i) => {
				const keptAbove = LINES.slice(0, i).filter((x) => x.keep).length;
				const y = 536 + (i + (keptAbove - i) * close) * 66;
				return (
					<div
						key={i}
						style={{
							position: 'absolute', left: 150, top: y, display: 'flex', alignItems: 'center', gap: 20,
							opacity: lerp(f, 326 + i * 2, 328 + i * 2, 0, 1) * (l.keep ? 1 : 1 - gone),
							scale: l.keep ? undefined : `${1 + gone * 0.1} ${1 - gone}`, filter: l.keep ? undefined : `blur(${gone * 8}px)`,
						}}
					>
						<div style={{width: 24, height: 24, borderRadius: 12, boxSizing: 'border-box', backgroundColor: l.keep ? ORANGE : 'transparent', border: `5px solid ${l.keep ? ORANGE : '#B3ADA2'}`}} />
						<div style={{width: l.w, height: 26, borderRadius: 13, backgroundColor: !l.keep && flag > 0.5 ? '#f3b9a0' : '#B9B3A8'}} />
					</div>
				);
			})}
			<Pill style={{top: 740, ...pop(f, 384, 7) as object}} bg={INK} size={54}>Just what counts</Pill>
			<div style={{...centred, top: 835, fontSize: 30, fontWeight: 800, color: '#6b6760', letterSpacing: '0.03em', opacity: lerp(f, 392, 396, 0, 1)}}>One tap brings them back</div>
			<Sfx at={319} src="success" volume={0.25} />
			<Sfx at={350} src="tick" volume={0.4} />
			<Sfx at={362} src="window-close" volume={0.45} />
			<Sfx at={384} src="stamp" volume={0.35} />
		</Scene>
	);
};

// ── 6. Offer: "It's free until next Friday at barebones.ie." (g 401-482) ────────────────────────────────────
const Free: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Scene a={403} b={999}>
			<div style={{position: 'absolute', left: 140, width: 800, top: 272, height: 270, borderRadius: 28, backgroundColor: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', ...pop(f, 405, 7)}}>
				<div style={{fontFamily, fontWeight: 900, fontSize: 230, lineHeight: 1, color: ORANGE, paddingBottom: 18, opacity: lerp(f, 413, 414, 0, 1), scale: lerp(f, 413, 420, 1.5, 1)}}>FREE</div>
			</div>
			<div style={{position: 'absolute', left: 140, width: 800, top: 574, height: 250, borderRadius: 24, overflow: 'hidden', backgroundColor: '#F7F6F2', border: `6px solid ${INK}`, boxSizing: 'border-box', ...pop(f, 430, 7)}}>
				<div style={{backgroundColor: ORANGE, color: '#fff', fontFamily, fontWeight: 900, fontSize: 40, textAlign: 'center', padding: '10px 0 12px', textTransform: 'uppercase'}}>Free until</div>
				<div style={{fontFamily, fontWeight: 900, fontSize: 100, lineHeight: 1, textAlign: 'center', color: INK, padding: '30px 0 0', textTransform: 'uppercase', letterSpacing: '-0.02em'}}>Next Friday</div>
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 866, display: 'flex', justifyContent: 'center', ...pop(f, 451, 7) as object}}><Wordmark width={620} /></div>
			<Sfx at={405} src="drop" volume={0.45} />
			<Sfx at={413} src="stamp" volume={0.5} />
			<Sfx at={430} src="drop" volume={0.5} />
			<Sfx at={451} src="window-open" volume={0.35} />
		</Scene>
	);
};

export const V2 = () => (
	<AbsoluteFill style={{backgroundColor: BONE, backgroundImage: 'radial-gradient(rgba(26,25,22,0.09) 3px, transparent 3.5px)', backgroundSize: '44px 44px'}}>
		<Bill />
		<Crunch />
		<RankCut />
		<Slider />
		<Notes />
		<Free />
		<Sfx at={34} src="window-close" volume={0.3} />
		<Sfx at={70} src="stamp" volume={0.5} />
		<Sfx at={82} src="window-open" volume={0.2} />
		<Speaker />
		{SHOTS.map((sh, i) => (
			<Sequence key={i} from={sh.start} durationInFrames={sh.dur} layout="none" name={`Captions ${i + 1}`}>
				<BrandCaptions captions={shift(CAPTIONS[i], sh.trim)} style={{position: 'absolute', left: 0, right: 0, bottom: 720}} />
			</Sequence>
		))}
	</AbsoluteFill>
);
