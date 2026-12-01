// Motion graphics for Reel 02 (IMG_0920). Same pop-up window, type and sounds as Reel 01 (Graphics.tsx).
// Keyframes are frames from each graphic's start, set on the word they illustrate (src/take02.words.json was
// re-timed per speech chunk; the times are in the comments).
import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import React from 'react';
import {CrunchBanner, FreeOfferInner, Sfx, Window, clamp, fontFamily, out, snap, stamp, title} from './Graphics';

const INK = '#1A1916';
const ORANGE = '#fa4c06';
const GREY = '#CFCAC0';

// ── "Don't waste your money on grinds until you've tried this." (80 frames) ───────────────────
// money +20, grinds +34, tried this +64. €50 × 1 hour a week × 30 weeks = €1,500.
const GrindsBillInner: React.FC = () => {
	const frame = useCurrentFrame();
	const euros = Math.round(interpolate(frame, [20, 44], [0, 1500], {...clamp, easing: out}) / 10) * 10;
	return (
		<Window length={80}>
			{/* The bill clears as the CRUNCH banner lands on "this". */}
			<div style={{position: 'absolute', inset: 0, opacity: interpolate(frame, [64, 67], [1, 0], clamp), scale: interpolate(frame, [64, 68], [1, 0.9], clamp)}}>
			<div style={{...title, top: 40, fontSize: 150, lineHeight: 1, fontVariantNumeric: 'tabular-nums', opacity: interpolate(frame, [3, 5], [0, 1], clamp)}}>
				€{euros.toLocaleString('en-IE')}
			</div>
			<div style={{position: 'absolute', top: 210, left: 0, right: 0, display: 'flex', justifyContent: 'center', rotate: '-4deg', ...stamp(frame, 34)}}>
				<div style={{fontFamily, fontWeight: 900, fontSize: 56, color: '#ffffff', backgroundColor: ORANGE, borderRadius: 12, padding: '4px 22px 8px'}}>A YEAR OF GRINDS</div>
			</div>
			<div style={{...title, top: 318, fontSize: 26, fontWeight: 800, color: '#6b6760', letterSpacing: '0.02em', opacity: interpolate(frame, [40, 44], [0, 1], clamp)}}>
				€50 an hour · once a week · 30 weeks
			</div>
			</div>
			<CrunchBanner
				style={{
					left: 20, right: 20, top: 140, height: 140,
					opacity: interpolate(frame, [64, 65], [0, 1], clamp),
					translate: interpolate(frame, [64, 70], ['0px -560px', '0px 0px'], {...clamp, easing: snap}),
				}}
			/>
			{[22, 26, 30, 34, 38, 42].map((f) => (
				<Sfx key={f} at={f} src="tick" volume={0.3} />
			))}
			<Sfx at={34} src="stamp" volume={0.45} />
			<Sfx at={64} src="success" volume={0.4} />
		</Window>
	);
};

export const GrindsBill = Interactive.create({Component: GrindsBillInner, layout: 'absolute-fill', schema: {}});

// Biology chapters in Crunch Mode's real order: median written-paper level at which a chapter's note
// points get hidden (biology-crunch.js; lower = needed for more grades). Top four are #1–#4 of 35,
// the last two #33 and #34.
export const RANKED = ['Photosynthesis', 'Respiration', 'Plant Reproduction', 'Enzymes', 'Transport in Plants', 'Immunity'];
export const VALUE = [1, 0.95, 0.9, 0.86, 0.22, 0.16];
export const SHUFFLED = [4, 1, 5, 0, 3, 2]; // starting slot of each ranked row
const ROW = 44;
const TOP = 140;

const ChapterRow: React.FC<{readonly i: number; readonly y: number; readonly style?: React.CSSProperties}> = ({i, y, style}) => (
	<div style={{position: 'absolute', left: 30, width: 600, top: y, height: ROW - 8, display: 'flex', alignItems: 'center', gap: 14, ...style}}>
		<div style={{width: 270, fontFamily, fontWeight: 800, fontSize: 26, color: INK, whiteSpace: 'nowrap'}}>{RANKED[i]}</div>
		<div style={{flex: 1, height: 18, borderRadius: 9, backgroundColor: '#DDD9D0', overflow: 'hidden'}}>
			<div style={{width: `${VALUE[i] * 100}%`, height: '100%', borderRadius: 9, backgroundColor: i < 4 ? ORANGE : GREY}} />
		</div>
	</div>
);

// ── "Crunch Mode ranks everything on the Leaving Cert from most to least valuable." (123 frames) ─
// ranks +16, most +77, least +91.
const RankingInner: React.FC = () => {
	const frame = useCurrentFrame();
	const sort = interpolate(frame, [16, 28], [0, 1], {...clamp, easing: snap});
	return (
		<Window length={123}>
			<CrunchBanner style={{left: 20, right: 20, top: 16, height: 104, translate: interpolate(frame, [0, 6], ['-900px 0px', '0px 0px'], {...clamp, easing: snap})}} />
			{RANKED.map((_, i) => (
				<ChapterRow
					key={i}
					i={i}
					y={TOP + (SHUFFLED[i] + (i - SHUFFLED[i]) * sort) * ROW}
					style={{
						opacity: interpolate(frame, [3 + i * 2, 5 + i * 2], [0, 1], clamp),
						scale: interpolate(frame, [3 + i * 2, 8 + i * 2], [0.6, 1], {...clamp, easing: snap, output: 'perceptual-scale'}),
					}}
				/>
			))}
			<div style={{position: 'absolute', left: 650, width: 180, top: TOP - 4, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: 30, lineHeight: 1, color: ORANGE, ...stamp(frame, 77)}}>
				▲ MOST<br />VALUABLE
			</div>
			<div style={{position: 'absolute', left: 650, width: 180, top: TOP + 4 * ROW + 4, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: 30, lineHeight: 1, color: '#8d877c', ...stamp(frame, 91)}}>
				LEAST<br />▼
			</div>
			<div style={{position: 'absolute', left: 30, top: TOP + 6 * ROW + 2, fontFamily, fontWeight: 800, fontSize: 18, letterSpacing: '0.06em', color: '#8d877c', opacity: interpolate(frame, [30, 34], [0, 1], clamp)}}>
				BIOLOGY · RANKED BY CRUNCH MODE
			</div>
			<Sfx at={16} src="window-close" volume={0.35} />
			<Sfx at={77} src="stamp" volume={0.4} />
			<Sfx at={91} src="drop" volume={0.4} />
		</Window>
	);
};

export const Ranking = Interactive.create({Component: RankingInner, layout: 'absolute-fill', schema: {}});

// ── "then cut what you don't need." (50 frames) ──────────────────────────────────────────────
// cut +7, don't need +29.
const CutLineInner: React.FC = () => {
	const frame = useCurrentFrame();
	const cutY = 60 + 4 * ROW - 6;
	const fall = interpolate(frame, [29, 40], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
	return (
		<Window length={50}>
			{RANKED.map((_, i) => (
				<ChapterRow
					key={i}
					i={i}
					y={60 + i * ROW + (i >= 4 ? 14 : 0)}
					style={i >= 4 ? {opacity: 1 - fall, translate: `0px ${fall * 260}px`, rotate: `${fall * (i === 4 ? -6 : 5)}deg`} : undefined}
				/>
			))}
			<div
				style={{
					position: 'absolute', left: 20, height: 0, top: cutY, borderTop: `5px dashed ${ORANGE}`,
					width: interpolate(frame, [7, 15], [0, 800], {...clamp, easing: out}),
				}}
			/>
			<div style={{position: 'absolute', top: cutY - 30, fontSize: 52, lineHeight: 1, left: interpolate(frame, [7, 15], [0, 790], {...clamp, easing: out}), opacity: interpolate(frame, [7, 8, 20, 24], [0, 1, 1, 0], clamp)}}>✂️</div>
			<div style={{position: 'absolute', left: 650, width: 180, top: 70, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: 30, lineHeight: 1.05, color: ORANGE, ...stamp(frame, 30)}}>
				KEEP
			</div>
			<Sfx at={7} src="window-open" volume={0.22} />
			<Sfx at={29} src="drop" volume={0.45} />
		</Window>
	);
};

export const CutLine = Interactive.create({Component: CutLineInner, layout: 'absolute-fill', schema: {}});

// ── "You just choose how much time to save." (66 frames) ──────────────────────────────────────
// choose +14, save +55. The slider is Crunch Mode's real control (target grade); the bar has no
// number because time saved depends on the subject and target.
const GRADES = [['H4', 60], ['H3', 70], ['H2', 80], ['H1', 90], ['', 100]] as const;
const TargetSliderInner: React.FC = () => {
	const frame = useCurrentFrame();
	const target = interpolate(frame, [14, 40], [100, 70], {...clamp, easing: Easing.inOut(Easing.cubic)});
	const x = (g: number) => 70 + ((g - 55) / 45) * 700;
	return (
		<Window length={66}>
			<div style={{...title, top: 30, fontSize: 40}}>Your target grade</div>
			<div style={{position: 'absolute', left: x(55), width: x(100) - x(55), top: 128, height: 14, borderRadius: 7, backgroundColor: '#DDD9D0'}} />
			<div style={{position: 'absolute', left: x(55), width: x(target) - x(55), top: 128, height: 14, borderRadius: 7, backgroundColor: ORANGE}} />
			{GRADES.map(([g, v]) => (
				<div key={v} style={{position: 'absolute', left: x(v) - 40, width: 80, top: 158, textAlign: 'center', fontFamily, fontWeight: 800, fontSize: 24, color: '#8d877c'}}>{g}</div>
			))}
			<div style={{position: 'absolute', left: x(target) - 26, top: 109, width: 52, height: 52, borderRadius: 26, backgroundColor: INK, border: `6px solid ${ORANGE}`, scale: interpolate(frame, [12, 15, 40, 43], [1, 1.2, 1.2, 1], clamp)}} />
			<div style={{position: 'absolute', left: 70, top: 232, fontFamily, fontWeight: 900, fontSize: 30, color: INK}}>⏱ STUDY TIME</div>
			<div style={{position: 'absolute', left: 70, top: 280, width: 700, height: 56, borderRadius: 12, backgroundColor: '#E6E2DA', overflow: 'hidden'}}>
				<div style={{height: '100%', borderRadius: 12, backgroundColor: INK, width: `${interpolate(frame, [14, 44], [100, 42], {...clamp, easing: Easing.inOut(Easing.cubic)})}%`}} />
			</div>
			<div style={{position: 'absolute', left: 400, width: 360, top: 285, textAlign: 'center', rotate: '-3deg', ...stamp(frame, 55)}}>
				<span style={{fontFamily, fontWeight: 900, fontSize: 40, color: '#ffffff', backgroundColor: ORANGE, borderRadius: 10, padding: '2px 16px 6px'}}>TIME SAVED</span>
			</div>
			{[18, 24, 30, 36].map((f) => (
				<Sfx key={f} at={f} src="tick" volume={0.35} />
			))}
			<Sfx at={55} src="stamp" volume={0.45} />
		</Window>
	);
};

export const TargetSlider = Interactive.create({Component: TargetSliderInner, layout: 'absolute-fill', schema: {}});

// ── "then the notes worth the least completely disappear." (82 frames) ───────────────────────
// notes +10, least +31, completely disappear +43…62.
const LINES = [
	{w: 640, keep: true},
	{w: 520, keep: false},
	{w: 700, keep: true},
	{w: 450, keep: false},
	{w: 600, keep: true},
	{w: 560, keep: false},
];
const NotesVanishInner: React.FC = () => {
	const frame = useCurrentFrame();
	const gone = interpolate(frame, [43, 58], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
	const close = interpolate(frame, [56, 64], [0, 1], {...clamp, easing: snap});
	const flag = interpolate(frame, [31, 34], [0, 1], clamp);
	return (
		<Window length={82}>
			<div style={{position: 'absolute', left: 40, top: 28, fontFamily, fontWeight: 900, fontSize: 34, color: INK}}>PHOTOSYNTHESIS · NOTES</div>
			{LINES.map((l, i) => {
				const keptAbove = LINES.slice(0, i).filter((x) => x.keep).length;
				const y = 100 + (i + (keptAbove - i) * close) * 46;
				return (
					<div
						key={i}
						style={{
							position: 'absolute', left: 40, top: y, display: 'flex', alignItems: 'center', gap: 16,
							opacity: interpolate(frame, [6 + i * 2, 8 + i * 2], [0, 1], clamp) * (l.keep ? 1 : 1 - gone),
							scale: l.keep ? undefined : `${1 + gone * 0.15} ${1 - gone}`,
							filter: l.keep ? undefined : `blur(${gone * 8}px)`,
						}}
					>
						<div style={{width: 16, height: 16, borderRadius: 8, backgroundColor: l.keep ? ORANGE : 'transparent', border: `4px solid ${l.keep ? ORANGE : '#B3ADA2'}`}} />
						<div style={{width: l.w, height: 18, borderRadius: 9, backgroundColor: !l.keep && flag > 0.5 ? '#f3b9a0' : '#B9B3A8'}} />
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 340, width: 460, top: 300, textAlign: 'center', whiteSpace: 'nowrap', rotate: '-4deg', ...stamp(frame, 64)}}>
				<span style={{fontFamily, fontWeight: 900, fontSize: 36, color: '#ffffff', backgroundColor: INK, borderRadius: 10, padding: '2px 14px 6px'}}>JUST WHAT COUNTS</span>
			</div>
			<Sfx at={31} src="tick" volume={0.4} />
			<Sfx at={43} src="window-close" volume={0.45} />
			<Sfx at={64} src="stamp" volume={0.35} />
		</Window>
	);
};

export const NotesVanish = Interactive.create({Component: NotesVanishInner, layout: 'absolute-fill', schema: {}});

// ── "It's free until next Friday at barebones.ie." (81 frames) ─────────────────────────────────
// free +12, Friday +34, barebones.ie +50.
const FreeUntilFridayInner: React.FC = () => <FreeOfferInner freeAt={12} fridayAt={34} urlAt={50} length={81} ticks={[4, 6, 8, 9, 10, 11]} />;

export const FreeUntilFriday = Interactive.create({Component: FreeUntilFridayInner, layout: 'absolute-fill', schema: {}});
